using DrivingSchool.Application.Common.Exceptions;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Common.Models;
using DrivingSchool.Domain.Entities;
using DrivingSchool.Domain.Enums;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace DrivingSchool.Application.Features.Auth;

/// <summary>
/// Auth rules:
/// - Login failures always return the same generic 401 (no "user exists" oracle); a dummy hash
///   is verified when the email is unknown so timing is similar.
/// - Refresh tokens are single-use: each refresh revokes the old token and issues a new one.
///   Presenting an already-revoked token is treated as theft and revokes ALL of the user's sessions.
/// - Password reset: one-time token (hash stored, 1 h expiry); success revokes all sessions.
///   Forgot-password never reveals whether the email exists.
/// </summary>
public sealed class AuthService(
    IRepository<User> users,
    IRepository<RefreshToken> refreshTokens,
    IUnitOfWork unitOfWork,
    IPasswordHasher hasher,
    IJwtTokenService tokens,
    IEmailService email,
    IAppSettings app,
    IDateTimeProvider clock,
    IValidator<RegisterRequest> registerValidator,
    IValidator<LoginRequest> loginValidator,
    IValidator<ResetPasswordRequest> resetValidator,
    ILogger<AuthService> logger) : IAuthService
{
    private static readonly TimeSpan ResetTokenLifetime = TimeSpan.FromHours(1);
    private static string? _dummyHash;

    public async Task<AuthResult> RegisterAsync(RegisterRequest request, string? ipAddress, CancellationToken ct = default)
    {
        await registerValidator.ValidateAndThrowAsync(request, ct);
        var normalizedEmail = Normalize(request.Email);
        if (await users.Query().AnyAsync(u => u.Email == normalizedEmail, ct))
            throw new ConflictException("An account with this email already exists.");

        var user = new User
        {
            Email = normalizedEmail,
            PasswordHash = hasher.Hash(request.Password),
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            PhoneNumber = string.IsNullOrWhiteSpace(request.PhoneNumber) ? null : request.PhoneNumber.Trim(),
            Role = UserRole.Student,
            PreferredLanguage = Locale.Normalize(request.Locale),
            LastLoginAt = clock.UtcNow,
            Student = new Student(),
        };
        await users.AddAsync(user, ct);
        var result = await IssueAsync(user, ipAddress, ct);
        logger.LogInformation("Registered student {UserId}", user.Id);
        return result;
    }

    public async Task<AuthResult> LoginAsync(LoginRequest request, string? ipAddress, CancellationToken ct = default)
    {
        await loginValidator.ValidateAndThrowAsync(request, ct);
        var normalizedEmail = Normalize(request.Email);
        var user = await users.Query().FirstOrDefaultAsync(u => u.Email == normalizedEmail, ct);

        if (user is null)
        {
            hasher.Verify(request.Password, _dummyHash ??= hasher.Hash(Guid.NewGuid().ToString()));
            throw new UnauthorizedException();
        }
        if (!hasher.Verify(request.Password, user.PasswordHash) || !user.IsActive)
            throw new UnauthorizedException();

        user.LastLoginAt = clock.UtcNow;
        return await IssueAsync(user, ipAddress, ct);
    }

    public async Task<AuthResult> RefreshAsync(string refreshToken, string? ipAddress, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(refreshToken)) throw new UnauthorizedException("Missing refresh token.");
        var hash = tokens.HashToken(refreshToken);
        var stored = await refreshTokens.Query().Include(t => t.User).FirstOrDefaultAsync(t => t.TokenHash == hash, ct)
                     ?? throw new UnauthorizedException("Invalid refresh token.");

        if (stored.RevokedAt is not null)
        {
            // Reuse of a rotated token → assume it was stolen: kill every session of this user.
            await RevokeAllAsync(stored.UserId, ct);
            await unitOfWork.SaveChangesAsync(ct);
            logger.LogWarning("Refresh token reuse detected for user {UserId}; all sessions revoked", stored.UserId);
            throw new UnauthorizedException("Invalid refresh token.");
        }
        if (stored.ExpiresAt <= clock.UtcNow || !stored.User.IsActive)
            throw new UnauthorizedException("Invalid refresh token.");

        var result = await IssueAsync(stored.User, ipAddress, ct, replacing: stored);
        return result;
    }

    public async Task LogoutAsync(string? refreshToken, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(refreshToken)) return;
        var hash = tokens.HashToken(refreshToken);
        var stored = await refreshTokens.Query().FirstOrDefaultAsync(t => t.TokenHash == hash, ct);
        if (stored is null || stored.RevokedAt is not null) return;
        stored.RevokedAt = clock.UtcNow;
        await unitOfWork.SaveChangesAsync(ct);
    }

    public async Task<AuthUserDto> GetUserAsync(Guid userId, CancellationToken ct = default)
    {
        var user = await users.Query().AsNoTracking().FirstOrDefaultAsync(u => u.Id == userId && u.IsActive, ct)
                   ?? throw new UnauthorizedException("Account not available.");
        return ToDto(user);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordRequest request, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(request.Email)) return;
        var normalizedEmail = Normalize(request.Email);
        var user = await users.Query().FirstOrDefaultAsync(u => u.Email == normalizedEmail && u.IsActive, ct);
        if (user is null) return; // same response either way

        var raw = tokens.CreateOpaqueToken();
        user.PasswordResetTokenHash = tokens.HashToken(raw);
        user.PasswordResetExpiresAt = clock.UtcNow.Add(ResetTokenLifetime);
        await unitOfWork.SaveChangesAsync(ct);

        var english = Locale.Normalize(request.Locale ?? user.PreferredLanguage) == Locale.English;
        var path = english ? "/en/reset-password" : "/reset-password";
        var link = $"{app.FrontendUrl}{path}?email={Uri.EscapeDataString(user.Email)}&token={Uri.EscapeDataString(raw)}";
        var (subject, html) = AuthEmails.PasswordReset(user.FirstName, link, english);
        try
        {
            await email.SendAsync(user.Email, subject, html, ct);
        }
        catch (Exception ex)
        {
            // Don't leak delivery problems to the caller (would reveal the account exists).
            logger.LogError(ex, "Password reset email failed for user {UserId}", user.Id);
        }
    }

    public async Task ResetPasswordAsync(ResetPasswordRequest request, CancellationToken ct = default)
    {
        await resetValidator.ValidateAndThrowAsync(request, ct);
        var normalizedEmail = Normalize(request.Email);
        var user = await users.Query().FirstOrDefaultAsync(u => u.Email == normalizedEmail, ct);
        var hash = tokens.HashToken(request.Token);

        if (user is null || user.PasswordResetTokenHash != hash || user.PasswordResetExpiresAt is null || user.PasswordResetExpiresAt <= clock.UtcNow)
            throw new UnauthorizedException("Invalid or expired reset link.");

        user.PasswordHash = hasher.Hash(request.NewPassword);
        user.PasswordResetTokenHash = null;
        user.PasswordResetExpiresAt = null;
        await RevokeAllAsync(user.Id, ct);
        await unitOfWork.SaveChangesAsync(ct);
        logger.LogInformation("Password reset for user {UserId}; sessions revoked", user.Id);
    }

    // ---- helpers ----

    private async Task<AuthResult> IssueAsync(User user, string? ip, CancellationToken ct, RefreshToken? replacing = null)
    {
        var (access, accessExpires) = tokens.CreateAccessToken(user);
        var raw = tokens.CreateOpaqueToken();
        var now = clock.UtcNow;
        var refresh = new RefreshToken
        {
            UserId = user.Id,
            TokenHash = tokens.HashToken(raw),
            ExpiresAt = now.Add(tokens.RefreshTokenLifetime),
            CreatedByIp = ip,
        };
        if (replacing is not null)
        {
            replacing.RevokedAt = now;
            replacing.ReplacedByTokenHash = refresh.TokenHash;
        }
        await refreshTokens.AddAsync(refresh, ct);
        await unitOfWork.SaveChangesAsync(ct);
        return new AuthResult(ToDto(user), access, accessExpires, raw, refresh.ExpiresAt);
    }

    private async Task RevokeAllAsync(Guid userId, CancellationToken ct)
    {
        var now = clock.UtcNow;
        var active = await refreshTokens.Query().Where(t => t.UserId == userId && t.RevokedAt == null).ToListAsync(ct);
        foreach (var t in active) t.RevokedAt = now;
    }

    private static string Normalize(string email) => email.Trim().ToLowerInvariant();

    private static AuthUserDto ToDto(User u) => new(u.Id, u.Email, u.FirstName, u.LastName, u.Role.ToString());
}

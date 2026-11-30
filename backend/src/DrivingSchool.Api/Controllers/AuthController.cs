using DrivingSchool.Api.Authorization;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Features.Auth;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace DrivingSchool.Api.Controllers;

/// <summary>
/// Cookie-based auth. Tokens never appear in response bodies: login/register/refresh set httpOnly cookies
/// and return only the user. The frontend reaches these endpoints same-origin via the Next.js /api proxy.
/// </summary>
[ApiController]
[Route("api/auth")]
public sealed class AuthController(IAuthService auth, ICurrentUserService currentUser, IWebHostEnvironment env, IConfiguration config) : ControllerBase
{
    /// <summary>Secure cookies everywhere except when explicitly disabled (local http dev).</summary>
    private bool SecureCookies => config.GetValue("Auth:SecureCookies", !env.IsDevelopment());
    private string? Ip => HttpContext.Connection.RemoteIpAddress?.ToString();

    [HttpPost("register")]
    [EnableRateLimiting(RateLimitPolicies.Auth)]
    public async Task<ActionResult<AuthUserDto>> Register(RegisterRequest request, CancellationToken ct)
    {
        var result = await auth.RegisterAsync(request, Ip, ct);
        AuthCookies.Write(Response, result, SecureCookies);
        return Ok(result.User);
    }

    [HttpPost("login")]
    [EnableRateLimiting(RateLimitPolicies.Auth)]
    public async Task<ActionResult<AuthUserDto>> Login(LoginRequest request, CancellationToken ct)
    {
        var result = await auth.LoginAsync(request, Ip, ct);
        AuthCookies.Write(Response, result, SecureCookies);
        return Ok(result.User);
    }

    [HttpPost("refresh")]
    public async Task<ActionResult<AuthUserDto>> Refresh(CancellationToken ct)
    {
        try
        {
            var result = await auth.RefreshAsync(Request.Cookies[AuthCookies.Refresh] ?? string.Empty, Ip, ct);
            AuthCookies.Write(Response, result, SecureCookies);
            return Ok(result.User);
        }
        catch
        {
            AuthCookies.Clear(Response, SecureCookies); // stale cookies are useless; drop them
            throw;
        }
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout(CancellationToken ct)
    {
        await auth.LogoutAsync(Request.Cookies[AuthCookies.Refresh], ct);
        AuthCookies.Clear(Response, SecureCookies);
        return NoContent();
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<ActionResult<AuthUserDto>> Me(CancellationToken ct) =>
        Ok(await auth.GetUserAsync(currentUser.UserId!.Value, ct));

    [HttpPost("forgot-password")]
    [EnableRateLimiting(RateLimitPolicies.Auth)]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request, CancellationToken ct)
    {
        await auth.ForgotPasswordAsync(request, ct);
        return Accepted(); // identical response whether or not the account exists
    }

    [HttpPost("reset-password")]
    [EnableRateLimiting(RateLimitPolicies.Auth)]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest request, CancellationToken ct)
    {
        await auth.ResetPasswordAsync(request, ct);
        AuthCookies.Clear(Response, SecureCookies);
        return NoContent();
    }
}

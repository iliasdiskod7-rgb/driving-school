using DrivingSchool.Domain.Entities;

namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Issues signed JWT access tokens and opaque random tokens (refresh / password reset).</summary>
public interface IJwtTokenService
{
    (string Token, DateTime ExpiresAt) CreateAccessToken(User user);

    /// <summary>Cryptographically random, URL-safe token. Store only its hash.</summary>
    string CreateOpaqueToken();

    /// <summary>SHA-256 (hex) of a token, for storage and lookup.</summary>
    string HashToken(string token);

    TimeSpan RefreshTokenLifetime { get; }
}

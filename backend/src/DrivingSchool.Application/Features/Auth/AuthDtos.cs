namespace DrivingSchool.Application.Features.Auth;

/// <summary>Who is signed in. Safe to send to the browser (no tokens).</summary>
public sealed record AuthUserDto(Guid Id, string Email, string FirstName, string LastName, string Role);

/// <summary>Result of login/register/refresh. Tokens are turned into httpOnly cookies by the API layer, never returned in JSON.</summary>
public sealed record AuthResult(
    AuthUserDto User,
    string AccessToken,
    DateTime AccessTokenExpiresAt,
    string RefreshToken,
    DateTime RefreshTokenExpiresAt);

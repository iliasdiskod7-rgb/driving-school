namespace DrivingSchool.Application.Features.Auth;

/// <summary>Starts password reset by email. Locale picks the email language.</summary>
public sealed record ForgotPasswordRequest(string Email, string? Locale = null);

/// <summary>Completes password reset with the emailed token.</summary>
public sealed record ResetPasswordRequest(string Email, string Token, string NewPassword);

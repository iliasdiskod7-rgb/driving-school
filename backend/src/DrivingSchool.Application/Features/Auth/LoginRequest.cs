namespace DrivingSchool.Application.Features.Auth;

/// <summary>Email + password.</summary>
public sealed record LoginRequest(string Email, string Password);

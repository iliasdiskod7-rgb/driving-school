namespace DrivingSchool.Application.Features.Auth;

/// <summary>Student self-registration. Instructors/admins are created by an admin.</summary>
public sealed record RegisterRequest(
    string FirstName,
    string LastName,
    string Email,
    string? PhoneNumber,
    string Password,
    bool AcceptTerms,
    string? Locale = null);

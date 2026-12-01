namespace DrivingSchool.Application.Features.Students;

/// <summary>Editable profile fields (email is the login and is not editable here).</summary>
public sealed record UpdateProfileRequest(
    string FirstName,
    string LastName,
    string? PhoneNumber,
    DateOnly? DateOfBirth,
    string? Street,
    string? City,
    string? PostalCode);

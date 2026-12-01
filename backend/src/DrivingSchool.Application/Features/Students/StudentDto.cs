namespace DrivingSchool.Application.Features.Students;

/// <summary>Student profile as the student sees/edits it.</summary>
public sealed record StudentProfileDto(
    string FirstName,
    string LastName,
    string Email,
    string? PhoneNumber,
    DateOnly? DateOfBirth,
    string? Street,
    string? City,
    string? PostalCode);

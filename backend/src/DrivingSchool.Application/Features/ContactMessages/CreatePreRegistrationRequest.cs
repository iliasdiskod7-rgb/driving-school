namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Public pre-registration (expression of interest) form. Website is a honeypot.</summary>
public sealed record CreatePreRegistrationRequest(
    string FullName,
    string Email,
    string PhoneNumber,
    string LicenseCategorySlug,
    string? PreferredContactTime,
    string? Message,
    bool ConsentGiven,
    string? Website = null);

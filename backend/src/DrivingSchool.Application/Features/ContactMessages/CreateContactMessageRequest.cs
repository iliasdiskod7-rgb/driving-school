namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Public contact form. Website is a honeypot: humans never fill it, bots usually do.</summary>
public sealed record CreateContactMessageRequest(
    string FullName,
    string Email,
    string? PhoneNumber,
    string? Subject,
    string Message,
    bool ConsentGiven,
    string? Website = null);

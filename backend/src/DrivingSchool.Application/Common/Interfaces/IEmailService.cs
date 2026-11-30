namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Sends transactional emails (contact replies, booking confirmations, password reset).</summary>
public interface IEmailService
{
    Task SendAsync(string to, string subject, string htmlBody, CancellationToken ct = default);
}

using System.Net;
using System.Net.Mail;
using DrivingSchool.Application.Common.Interfaces;
using Microsoft.Extensions.Options;

namespace DrivingSchool.Infrastructure.Email;

/// <summary>SMTP email sender (dev: Mailpit on port 1025, UI at :8025). Credentials only from secrets/env.</summary>
public sealed class SmtpEmailService(IOptions<SmtpSettings> options) : IEmailService
{
    private readonly SmtpSettings _s = options.Value;

    public async Task SendAsync(string to, string subject, string htmlBody, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(_s.Host))
            throw new InvalidOperationException("Smtp:Host is not configured.");

        using var message = new MailMessage
        {
            From = new MailAddress(_s.FromAddress, _s.FromName),
            Subject = subject,
            Body = htmlBody,
            IsBodyHtml = true,
        };
        message.To.Add(to);

        using var client = new SmtpClient(_s.Host, _s.Port) { EnableSsl = _s.UseSsl };
        if (!string.IsNullOrEmpty(_s.Username))
            client.Credentials = new NetworkCredential(_s.Username, _s.Password);
        await client.SendMailAsync(message, ct);
    }
}

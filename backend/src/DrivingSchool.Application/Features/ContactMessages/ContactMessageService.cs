using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Entities;
using DrivingSchool.Domain.Enums;
using FluentValidation;
using FluentValidation.Results;
using Microsoft.EntityFrameworkCore;

namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Validates and saves contact / pre-registration messages.
/// Honeypot hits are accepted silently (bot gets a normal response, nothing is stored).
/// TODO: notify the school by email once SmtpEmailService is implemented.</summary>
public sealed class ContactMessageService(
    IRepository<ContactMessage> messages,
    IRepository<LicenseCategory> categories,
    IUnitOfWork unitOfWork,
    IValidator<CreateContactMessageRequest> contactValidator,
    IValidator<CreatePreRegistrationRequest> preRegistrationValidator) : IContactMessageService
{
    public async Task SubmitContactAsync(CreateContactMessageRequest request, CancellationToken ct = default)
    {
        if (!string.IsNullOrWhiteSpace(request.Website)) return;
        await contactValidator.ValidateAndThrowAsync(request, ct);

        await messages.AddAsync(new ContactMessage
        {
            Type = ContactMessageType.General,
            FullName = request.FullName.Trim(),
            Email = request.Email.Trim(),
            PhoneNumber = request.PhoneNumber?.Trim(),
            Subject = request.Subject?.Trim(),
            Message = request.Message.Trim(),
            ConsentGiven = request.ConsentGiven,
        }, ct);
        await unitOfWork.SaveChangesAsync(ct);
    }

    public async Task SubmitPreRegistrationAsync(CreatePreRegistrationRequest request, CancellationToken ct = default)
    {
        if (!string.IsNullOrWhiteSpace(request.Website)) return;
        await preRegistrationValidator.ValidateAndThrowAsync(request, ct);

        var slug = request.LicenseCategorySlug.Trim().ToLowerInvariant();
        var category = await categories.Query().FirstOrDefaultAsync(c => c.Slug == slug, ct)
            ?? throw new ValidationException([new ValidationFailure(nameof(request.LicenseCategorySlug), "Unknown licence category.")]);

        var body = string.IsNullOrWhiteSpace(request.PreferredContactTime)
            ? request.Message?.Trim() ?? string.Empty
            : $"[{request.PreferredContactTime.Trim()}] {request.Message?.Trim()}".Trim();

        await messages.AddAsync(new ContactMessage
        {
            Type = ContactMessageType.PreRegistration,
            FullName = request.FullName.Trim(),
            Email = request.Email.Trim(),
            PhoneNumber = request.PhoneNumber.Trim(),
            Subject = $"Pre-registration {category.Code}",
            Message = body,
            LicenseCategoryId = category.Id,
            ConsentGiven = request.ConsentGiven,
        }, ct);
        await unitOfWork.SaveChangesAsync(ct);
    }
}

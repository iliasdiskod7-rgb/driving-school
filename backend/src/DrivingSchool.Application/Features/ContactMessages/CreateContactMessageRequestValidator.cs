using FluentValidation;

namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Required name/email/message, phone format, consent. Limits match the DB column lengths.</summary>
public sealed class CreateContactMessageRequestValidator : AbstractValidator<CreateContactMessageRequest>
{
    public CreateContactMessageRequestValidator()
    {
        RuleFor(x => x.FullName).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.PhoneNumber).MaximumLength(30).Matches(@"^[0-9+()\-\s]{7,30}$")
            .When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));
        RuleFor(x => x.Subject).MaximumLength(200);
        RuleFor(x => x.Message).NotEmpty().MinimumLength(10).MaximumLength(4000);
        RuleFor(x => x.ConsentGiven).Equal(true).WithMessage("Consent is required.");
    }
}

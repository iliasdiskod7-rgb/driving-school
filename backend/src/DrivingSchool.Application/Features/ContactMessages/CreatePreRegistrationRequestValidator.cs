using FluentValidation;

namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Validates pre-registration: phone is required here (the school calls back).</summary>
public sealed class CreatePreRegistrationRequestValidator : AbstractValidator<CreatePreRegistrationRequest>
{
    public CreatePreRegistrationRequestValidator()
    {
        RuleFor(x => x.FullName).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.PhoneNumber).NotEmpty().MaximumLength(30).Matches(@"^[0-9+()\-\s]{7,30}$");
        RuleFor(x => x.LicenseCategorySlug).NotEmpty().MaximumLength(20);
        RuleFor(x => x.PreferredContactTime).MaximumLength(50);
        RuleFor(x => x.Message).MaximumLength(2000);
        RuleFor(x => x.ConsentGiven).Equal(true).WithMessage("Consent is required.");
    }
}

using FluentValidation;

namespace DrivingSchool.Application.Features.Auth;

/// <summary>Email format, password strength, required names, accepted terms.</summary>
public sealed class RegisterRequestValidator : AbstractValidator<RegisterRequest>
{
    public RegisterRequestValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.PhoneNumber).MaximumLength(30).Matches(@"^[0-9+()\-\s]{7,30}$")
            .When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));
        RuleFor(x => x.Password).StrongPassword();
        RuleFor(x => x.AcceptTerms).Equal(true).WithMessage("Terms must be accepted.");
    }
}

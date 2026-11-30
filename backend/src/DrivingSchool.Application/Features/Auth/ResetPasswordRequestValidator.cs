using FluentValidation;

namespace DrivingSchool.Application.Features.Auth;

/// <summary>Validates reset input; the new password follows the normal policy.</summary>
public sealed class ResetPasswordRequestValidator : AbstractValidator<ResetPasswordRequest>
{
    public ResetPasswordRequestValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.Token).NotEmpty().MaximumLength(200);
        RuleFor(x => x.NewPassword).StrongPassword();
    }
}

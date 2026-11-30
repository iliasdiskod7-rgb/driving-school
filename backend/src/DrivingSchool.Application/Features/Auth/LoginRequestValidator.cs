using FluentValidation;

namespace DrivingSchool.Application.Features.Auth;

/// <summary>Only shape checks; credential checks happen in AuthService.</summary>
public sealed class LoginRequestValidator : AbstractValidator<LoginRequest>
{
    public LoginRequestValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(256);
        RuleFor(x => x.Password).NotEmpty().MaximumLength(128);
    }
}

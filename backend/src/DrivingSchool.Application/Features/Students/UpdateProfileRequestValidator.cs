using FluentValidation;

namespace DrivingSchool.Application.Features.Students;

/// <summary>Validates profile updates.</summary>
public sealed class UpdateProfileRequestValidator : AbstractValidator<UpdateProfileRequest>
{
    public UpdateProfileRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

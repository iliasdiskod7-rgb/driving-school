using FluentValidation;

namespace DrivingSchool.Application.Features.Instructors;

/// <summary>Validates instructor creation.</summary>
public sealed class CreateInstructorRequestValidator : AbstractValidator<CreateInstructorRequest>
{
    public CreateInstructorRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

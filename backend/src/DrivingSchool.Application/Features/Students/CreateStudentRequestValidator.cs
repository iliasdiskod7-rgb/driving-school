using FluentValidation;

namespace DrivingSchool.Application.Features.Students;

/// <summary>Validates admin student creation.</summary>
public sealed class CreateStudentRequestValidator : AbstractValidator<CreateStudentRequest>
{
    public CreateStudentRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

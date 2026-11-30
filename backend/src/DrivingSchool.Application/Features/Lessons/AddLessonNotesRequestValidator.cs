using FluentValidation;

namespace DrivingSchool.Application.Features.Lessons;

/// <summary>Max length on notes.</summary>
public sealed class AddLessonNotesRequestValidator : AbstractValidator<AddLessonNotesRequest>
{
    public AddLessonNotesRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

using FluentValidation;

namespace DrivingSchool.Application.Features.CoursePackages;

/// <summary>Price > 0, lesson counts >= 0.</summary>
public sealed class UpsertCoursePackageRequestValidator : AbstractValidator<UpsertCoursePackageRequest>
{
    public UpsertCoursePackageRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

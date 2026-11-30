using FluentValidation;

namespace DrivingSchool.Application.Features.LicenseCategories;

/// <summary>Validates category fields.</summary>
public sealed class UpsertLicenseCategoryRequestValidator : AbstractValidator<UpsertLicenseCategoryRequest>
{
    public UpsertLicenseCategoryRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

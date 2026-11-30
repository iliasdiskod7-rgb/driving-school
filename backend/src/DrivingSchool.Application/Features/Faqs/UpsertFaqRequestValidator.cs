using FluentValidation;

namespace DrivingSchool.Application.Features.Faqs;

/// <summary>Required fields.</summary>
public sealed class UpsertFaqRequestValidator : AbstractValidator<UpsertFaqRequest>
{
    public UpsertFaqRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

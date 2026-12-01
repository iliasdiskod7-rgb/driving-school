using FluentValidation;

namespace DrivingSchool.Application.Features.Students;

/// <summary>Names required; phone format; plausible birth date (14–100 years old); address lengths match the DB.</summary>
public sealed class UpdateProfileRequestValidator : AbstractValidator<UpdateProfileRequest>
{
    public UpdateProfileRequestValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.PhoneNumber).MaximumLength(30).Matches(@"^[0-9+()\-\s]{7,30}$").When(x => !string.IsNullOrWhiteSpace(x.PhoneNumber));
        RuleFor(x => x.DateOfBirth)
            .Must(d => d is null || (d.Value <= DateOnly.FromDateTime(DateTime.UtcNow.AddYears(-14)) && d.Value >= DateOnly.FromDateTime(DateTime.UtcNow.AddYears(-100))))
            .WithMessage("Invalid date of birth.");
        RuleFor(x => x.Street).MaximumLength(200);
        RuleFor(x => x.City).MaximumLength(100);
        RuleFor(x => x.PostalCode).MaximumLength(10);
    }
}

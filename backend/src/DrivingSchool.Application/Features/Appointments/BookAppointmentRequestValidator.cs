using FluentValidation;

namespace DrivingSchool.Application.Features.Appointments;

/// <summary>Shape checks; availability/business rules are enforced in StudentPortalService.</summary>
public sealed class BookAppointmentRequestValidator : AbstractValidator<BookAppointmentRequest>
{
    public BookAppointmentRequestValidator()
    {
        RuleFor(x => x.StartsAt).NotEmpty();
        RuleFor(x => x.InstructorId).NotEmpty();
    }
}

using FluentValidation;

namespace DrivingSchool.Application.Features.Appointments;

/// <summary>Future date, slot length, cancellation window.</summary>
public sealed class BookAppointmentRequestValidator : AbstractValidator<BookAppointmentRequest>
{
    public BookAppointmentRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

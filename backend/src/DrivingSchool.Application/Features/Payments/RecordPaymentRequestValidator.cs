using FluentValidation;

namespace DrivingSchool.Application.Features.Payments;

/// <summary>Amount > 0.</summary>
public sealed class RecordPaymentRequestValidator : AbstractValidator<RecordPaymentRequest>
{
    public RecordPaymentRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

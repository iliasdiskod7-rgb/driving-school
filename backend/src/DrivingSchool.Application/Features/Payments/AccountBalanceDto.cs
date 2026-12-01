namespace DrivingSchool.Application.Features.Payments;

/// <summary>Total agreed price vs completed payments.</summary>
public sealed record AccountBalanceDto(decimal Total, decimal Paid, decimal Outstanding);

/// <summary>Balance plus the full payment history.</summary>
public sealed record StudentPaymentsDto(AccountBalanceDto Balance, IReadOnlyList<PaymentDto> Payments);

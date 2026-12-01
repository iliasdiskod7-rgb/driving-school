namespace DrivingSchool.Application.Features.Payments;

/// <summary>A payment in the student's history.</summary>
public sealed record PaymentDto(Guid Id, decimal Amount, DateTime PaidAt, string Method, string Status, string? Reference);

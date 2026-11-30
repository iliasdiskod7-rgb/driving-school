namespace DrivingSchool.Domain.Enums;

/// <summary>State of a payment transaction.</summary>
public enum PaymentStatus
{
    Pending,
    Completed,
    Failed,
    Refunded,
}

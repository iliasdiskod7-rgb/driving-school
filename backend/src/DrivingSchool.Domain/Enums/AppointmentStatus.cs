namespace DrivingSchool.Domain.Enums;

/// <summary>Lifecycle of a practical-lesson booking.</summary>
public enum AppointmentStatus
{
    Pending,
    Confirmed,
    Completed,
    Cancelled,
    NoShow,
}

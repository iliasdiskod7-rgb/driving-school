namespace DrivingSchool.Application.Features.Appointments;

/// <summary>A practical-lesson booking as the student sees it. CanCancel = still ≥ 24 h away and not cancelled/completed.</summary>
public sealed record AppointmentDto(
    Guid Id,
    DateTime StartsAt,
    DateTime EndsAt,
    string Status,
    string InstructorName,
    string? VehicleName,
    string? MeetingPoint,
    bool CanCancel,
    string? CancellationReason);

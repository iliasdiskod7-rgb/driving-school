namespace DrivingSchool.Application.Features.Appointments;

/// <summary>Student books one of the slots returned by the slots endpoint.</summary>
public sealed record BookAppointmentRequest(DateTime StartsAt, Guid InstructorId);

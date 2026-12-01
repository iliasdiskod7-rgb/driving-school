namespace DrivingSchool.Application.Features.Appointments;

/// <summary>A free 45-minute slot (UTC) with the instructor who would teach it.</summary>
public sealed record AvailableSlotDto(DateTime StartsAt, DateTime EndsAt, Guid InstructorId, string InstructorName);

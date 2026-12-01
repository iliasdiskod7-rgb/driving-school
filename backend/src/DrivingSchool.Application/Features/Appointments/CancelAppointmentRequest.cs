namespace DrivingSchool.Application.Features.Appointments;

/// <summary>Optional reason for cancelling a booking.</summary>
public sealed record CancelAppointmentRequest(string? Reason);

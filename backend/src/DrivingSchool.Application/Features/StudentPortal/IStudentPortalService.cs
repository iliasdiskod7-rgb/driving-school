using DrivingSchool.Application.Features.Appointments;
using DrivingSchool.Application.Features.Students;
using DrivingSchool.Application.Features.Payments;

namespace DrivingSchool.Application.Features.StudentPortal;

/// <summary>Use cases for the signed-in student (identified by user id from the JWT).</summary>
public interface IStudentPortalService
{
    Task<StudentOverviewDto> GetOverviewAsync(Guid userId, string locale, CancellationToken ct = default);
    Task<StudentProfileDto> GetProfileAsync(Guid userId, CancellationToken ct = default);
    Task<StudentProfileDto> UpdateProfileAsync(Guid userId, UpdateProfileRequest request, CancellationToken ct = default);
    Task<StudentProgressDto> GetProgressAsync(Guid userId, string locale, CancellationToken ct = default);
    Task<IReadOnlyList<AppointmentDto>> GetAppointmentsAsync(Guid userId, CancellationToken ct = default);
    Task<IReadOnlyList<AvailableSlotDto>> GetAvailableSlotsAsync(Guid userId, DateOnly date, CancellationToken ct = default);
    Task<AppointmentDto> BookAsync(Guid userId, BookAppointmentRequest request, CancellationToken ct = default);
    Task CancelAsync(Guid userId, Guid appointmentId, CancelAppointmentRequest request, CancellationToken ct = default);
    Task<StudentPaymentsDto> GetPaymentsAsync(Guid userId, CancellationToken ct = default);
}

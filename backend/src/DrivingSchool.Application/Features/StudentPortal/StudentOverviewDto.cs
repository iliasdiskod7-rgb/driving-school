using DrivingSchool.Application.Features.Appointments;
using DrivingSchool.Application.Features.Lessons;
using DrivingSchool.Application.Features.Payments;
using DrivingSchool.Application.Features.Students;

namespace DrivingSchool.Application.Features.StudentPortal;

/// <summary>Everything the student dashboard home needs in one call.</summary>
public sealed record StudentOverviewDto(
    string FirstName,
    EnrollmentSummaryDto? Enrollment,
    AppointmentDto? NextAppointment,
    int UpcomingCount,
    AccountBalanceDto Balance,
    IReadOnlyList<LessonDto> RecentLessons);

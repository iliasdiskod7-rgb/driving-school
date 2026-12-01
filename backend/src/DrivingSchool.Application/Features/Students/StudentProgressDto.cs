using DrivingSchool.Application.Features.Lessons;

namespace DrivingSchool.Application.Features.Students;

/// <summary>Active enrollment summary: what's done vs required, and how many practical lessons are already booked.</summary>
public sealed record EnrollmentSummaryDto(
    Guid Id,
    string CategoryCode,
    string CategorySlug,
    string CategoryName,
    string PackageName,
    int TheoryDone,
    int TheoryTotal,
    int PracticalDone,
    int PracticalTotal,
    int PracticalBooked,
    DateTime EnrolledAt);

/// <summary>Progress page: the enrollment summary + full lesson history (newest first).</summary>
public sealed record StudentProgressDto(EnrollmentSummaryDto? Enrollment, IReadOnlyList<LessonDto> Lessons);

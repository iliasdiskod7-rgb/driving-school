namespace DrivingSchool.Application.Features.Lessons;

/// <summary>A theory or practical lesson in the student's history.</summary>
public sealed record LessonDto(
    Guid Id,
    string Type,
    DateTime StartsAt,
    int DurationMinutes,
    bool IsCompleted,
    string? InstructorName,
    string? Topic,
    string? InstructorNotes);

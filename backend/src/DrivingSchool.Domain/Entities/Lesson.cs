using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>A delivered (or scheduled) lesson, theory or practical. Practical lessons originate from an Appointment.</summary>
public class Lesson : BaseEntity
{
    public Guid EnrollmentId { get; set; }
    public Enrollment Enrollment { get; set; } = null!;
    public Guid? InstructorId { get; set; }
    public Instructor? Instructor { get; set; }
    public Guid? AppointmentId { get; set; }
    public Appointment? Appointment { get; set; }
    public LessonType Type { get; set; }
    public DateTime StartsAt { get; set; }
    public int DurationMinutes { get; set; } = 45;
    public bool IsCompleted { get; set; }
    public string? InstructorNotes { get; set; }
    public string? Topic { get; set; }
}

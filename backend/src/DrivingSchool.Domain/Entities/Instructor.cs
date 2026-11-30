using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Instructor profile (1:1 with a User in role Instructor).</summary>
public class Instructor : BaseEntity
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public string InstructorLicenseNumber { get; set; } = string.Empty;
    public DateOnly HireDate { get; set; }
    public string? Bio { get; set; }
    public bool IsActive { get; set; } = true;

    public ICollection<LicenseCategory> QualifiedCategories { get; set; } = new List<LicenseCategory>();
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public ICollection<Lesson> Lessons { get; set; } = new List<Lesson>();
}

using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Student profile (1:1 with a User in role Student).</summary>
public class Student : BaseEntity
{
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public DateOnly DateOfBirth { get; set; }
    public string? IdentityNumber { get; set; }
    public Address? Address { get; set; }
    public string? Notes { get; set; }

    public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public ICollection<Payment> Payments { get; set; } = new List<Payment>();
    public ICollection<TestAttempt> TestAttempts { get; set; } = new List<TestAttempt>();
}

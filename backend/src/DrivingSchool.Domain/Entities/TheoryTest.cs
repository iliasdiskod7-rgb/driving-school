using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Practice theory exam for a licence category.</summary>
public class TheoryTest : BaseEntity
{
    public Guid LicenseCategoryId { get; set; }
    public LicenseCategory LicenseCategory { get; set; } = null!;
    public string Title { get; set; } = string.Empty;
    public string Language { get; set; } = "el";
    public int TimeLimitMinutes { get; set; } = 35;
    public int PassingScore { get; set; }
    public bool IsPublished { get; set; }

    public ICollection<TestQuestion> Questions { get; set; } = new List<TestQuestion>();
    public ICollection<TestAttempt> Attempts { get; set; } = new List<TestAttempt>();
}

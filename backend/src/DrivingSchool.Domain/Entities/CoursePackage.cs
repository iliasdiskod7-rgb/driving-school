using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Priced bundle of lessons for a category (shown on the pricing page).</summary>
public class CoursePackage : BaseEntity
{
    public Guid LicenseCategoryId { get; set; }
    public LicenseCategory LicenseCategory { get; set; } = null!;
    public string NameEl { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string? DescriptionEl { get; set; }
    public string? DescriptionEn { get; set; }
    public int TheoryLessons { get; set; }
    public int PracticalLessons { get; set; }
    public decimal Price { get; set; }
    public bool IsActive { get; set; } = true;
    public int DisplayOrder { get; set; }

    public ICollection<Enrollment> Enrollments { get; set; } = new List<Enrollment>();
}

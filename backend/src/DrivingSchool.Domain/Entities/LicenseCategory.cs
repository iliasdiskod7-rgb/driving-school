using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Licence category (AM, A1, ..., D) with public-facing details. Slug drives /licenses/[category].</summary>
public class LicenseCategory : BaseEntity
{
    public LicenseCategoryCode Code { get; set; }
    public string Slug { get; set; } = string.Empty;
    public string NameEl { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string DescriptionEl { get; set; } = string.Empty;
    public string DescriptionEn { get; set; } = string.Empty;
    public int MinimumAge { get; set; }
    public int RequiredTheoryLessons { get; set; }
    public int RequiredPracticalLessons { get; set; }
    public string? ImageUrl { get; set; }
    public int DisplayOrder { get; set; }

    public ICollection<CoursePackage> CoursePackages { get; set; } = new List<CoursePackage>();
    public ICollection<Vehicle> Vehicles { get; set; } = new List<Vehicle>();
    public ICollection<Instructor> Instructors { get; set; } = new List<Instructor>();
}

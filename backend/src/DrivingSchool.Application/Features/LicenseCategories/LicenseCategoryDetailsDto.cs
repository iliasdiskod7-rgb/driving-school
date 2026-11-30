using DrivingSchool.Application.Features.CoursePackages;

namespace DrivingSchool.Application.Features.LicenseCategories;

/// <summary>Category details page: the category plus its active packages.</summary>
public sealed record LicenseCategoryDetailsDto(LicenseCategoryDto Category, IReadOnlyList<CoursePackageDto> Packages);

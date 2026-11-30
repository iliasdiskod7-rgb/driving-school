using DrivingSchool.Application.Common.Models;
using DrivingSchool.Domain.Entities;

namespace DrivingSchool.Application.Features.CoursePackages;

/// <summary>Shared projection of active packages, ordered by category then package order.
/// Filters must be applied BEFORE the DTO projection (EF cannot translate filters on projected records).</summary>
internal static class CoursePackageQueries
{
    public static IQueryable<CoursePackageDto> Active(IQueryable<CoursePackage> source, string locale, Guid? categoryId = null)
    {
        var en = Locale.Normalize(locale) == Locale.English;
        if (categoryId is { } id) source = source.Where(p => p.LicenseCategoryId == id);
        return source
            .Where(p => p.IsActive)
            .OrderBy(p => p.LicenseCategory.DisplayOrder).ThenBy(p => p.DisplayOrder)
            .Select(p => new CoursePackageDto(
                p.Id, p.LicenseCategoryId, p.LicenseCategory.Code.ToString(), p.LicenseCategory.Slug,
                en ? p.NameEn : p.NameEl,
                en ? p.DescriptionEn : p.DescriptionEl,
                p.TheoryLessons, p.PracticalLessons, p.Price, p.DisplayOrder));
    }
}

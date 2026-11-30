using DrivingSchool.Application.Common.Exceptions;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Common.Models;
using DrivingSchool.Application.Features.CoursePackages;
using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace DrivingSchool.Application.Features.LicenseCategories;

/// <summary>Reads licence categories (ordered by DisplayOrder) with localised names.</summary>
public sealed class LicenseCategoryService(IRepository<LicenseCategory> categories, IRepository<CoursePackage> packages)
    : ILicenseCategoryService
{
    public async Task<IReadOnlyList<LicenseCategoryDto>> GetAllAsync(string locale, CancellationToken ct = default)
    {
        var en = Locale.Normalize(locale) == Locale.English;
        return await categories.Query()
            .AsNoTracking()
            .OrderBy(c => c.DisplayOrder)
            .Select(c => new LicenseCategoryDto(
                c.Id, c.Code.ToString(), c.Slug,
                en ? c.NameEn : c.NameEl,
                en ? c.DescriptionEn : c.DescriptionEl,
                c.MinimumAge, c.RequiredTheoryLessons, c.RequiredPracticalLessons, c.ImageUrl,
                c.CoursePackages.Where(p => p.IsActive).Min(p => (decimal?)p.Price)))
            .ToListAsync(ct);
    }

    public async Task<LicenseCategoryDetailsDto> GetBySlugAsync(string slug, string locale, CancellationToken ct = default)
    {
        var normalized = slug.Trim().ToLowerInvariant();
        var all = await GetAllAsync(locale, ct);
        var category = all.FirstOrDefault(c => c.Slug == normalized)
                       ?? throw new NotFoundException("LicenseCategory", slug);

        var list = await CoursePackageQueries.Active(packages.Query().AsNoTracking(), locale, category.Id).ToListAsync(ct);
        return new LicenseCategoryDetailsDto(category, list);
    }
}

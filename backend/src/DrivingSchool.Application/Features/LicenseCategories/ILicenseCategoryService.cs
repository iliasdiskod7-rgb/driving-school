namespace DrivingSchool.Application.Features.LicenseCategories;

/// <summary>Public read use cases for licence categories. Admin CRUD comes later.</summary>
public interface ILicenseCategoryService
{
    Task<IReadOnlyList<LicenseCategoryDto>> GetAllAsync(string locale, CancellationToken ct = default);
    Task<LicenseCategoryDetailsDto> GetBySlugAsync(string slug, string locale, CancellationToken ct = default);
}

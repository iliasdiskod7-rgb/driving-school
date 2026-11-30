namespace DrivingSchool.Application.Features.LicenseCategories;

/// <summary>Category summary for listings, localised. StartingPrice = cheapest active package (null if none).</summary>
public sealed record LicenseCategoryDto(
    Guid Id,
    string Code,
    string Slug,
    string Name,
    string Description,
    int MinimumAge,
    int RequiredTheoryLessons,
    int RequiredPracticalLessons,
    string? ImageUrl,
    decimal? StartingPrice);

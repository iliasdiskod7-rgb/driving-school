namespace DrivingSchool.Application.Features.CoursePackages;

/// <summary>Package shown on the pricing page and category details, localised.</summary>
public sealed record CoursePackageDto(
    Guid Id,
    Guid LicenseCategoryId,
    string CategoryCode,
    string CategorySlug,
    string Name,
    string? Description,
    int TheoryLessons,
    int PracticalLessons,
    decimal Price,
    int DisplayOrder);

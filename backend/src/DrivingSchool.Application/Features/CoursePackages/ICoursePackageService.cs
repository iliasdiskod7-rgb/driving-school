namespace DrivingSchool.Application.Features.CoursePackages;

/// <summary>Public read use cases for course packages (pricing page).</summary>
public interface ICoursePackageService
{
    Task<IReadOnlyList<CoursePackageDto>> GetActiveAsync(string locale, CancellationToken ct = default);
}

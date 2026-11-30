using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace DrivingSchool.Application.Features.CoursePackages;

/// <summary>Lists active packages for the pricing page.</summary>
public sealed class CoursePackageService(IRepository<CoursePackage> packages) : ICoursePackageService
{
    public async Task<IReadOnlyList<CoursePackageDto>> GetActiveAsync(string locale, CancellationToken ct = default) =>
        await CoursePackageQueries.Active(packages.Query().AsNoTracking(), locale).ToListAsync(ct);
}

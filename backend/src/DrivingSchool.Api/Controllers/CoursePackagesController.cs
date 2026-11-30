using DrivingSchool.Application.Features.CoursePackages;
using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Controllers;

/// <summary>Public: active packages for the pricing page (?locale=el|en). Admin CRUD comes later.</summary>
[ApiController]
[Route("api/course-packages")]
public sealed class CoursePackagesController(ICoursePackageService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<CoursePackageDto>>> GetActive([FromQuery] string? locale, CancellationToken ct) =>
        Ok(await service.GetActiveAsync(locale ?? "el", ct));
}

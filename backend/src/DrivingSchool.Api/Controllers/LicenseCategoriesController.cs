using DrivingSchool.Application.Features.LicenseCategories;
using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Controllers;

/// <summary>Public: list + details by slug (?locale=el|en). Admin CRUD (AdminOnly) comes later.</summary>
[ApiController]
[Route("api/license-categories")]
public sealed class LicenseCategoriesController(ILicenseCategoryService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<LicenseCategoryDto>>> GetAll([FromQuery] string? locale, CancellationToken ct) =>
        Ok(await service.GetAllAsync(locale ?? "el", ct));

    [HttpGet("{slug}")]
    public async Task<ActionResult<LicenseCategoryDetailsDto>> GetBySlug(string slug, [FromQuery] string? locale, CancellationToken ct) =>
        Ok(await service.GetBySlugAsync(slug, locale ?? "el", ct));
}

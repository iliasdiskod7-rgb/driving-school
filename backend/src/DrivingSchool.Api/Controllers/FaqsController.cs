using DrivingSchool.Application.Features.Faqs;
using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Controllers;

/// <summary>Public: published FAQs per language (?locale=el|en). Admin CRUD comes later.</summary>
[ApiController]
[Route("api/faqs")]
public sealed class FaqsController(IFaqService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<FaqDto>>> Get([FromQuery] string? locale, CancellationToken ct) =>
        Ok(await service.GetPublishedAsync(locale ?? "el", ct));
}

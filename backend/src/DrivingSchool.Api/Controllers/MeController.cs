using DrivingSchool.Api.Authorization;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Features.Appointments;
using DrivingSchool.Application.Features.Payments;
using DrivingSchool.Application.Features.StudentPortal;
using DrivingSchool.Application.Features.Students;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Controllers;

/// <summary>The signed-in student's own data (StudentOnly). The student is always taken from the JWT, never from the URL.</summary>
[ApiController]
[Route("api/me")]
[Authorize(Policy = Policies.StudentOnly)]
public sealed class MeController(IStudentPortalService portal, ICurrentUserService currentUser) : ControllerBase
{
    private Guid UserId => currentUser.UserId!.Value;

    [HttpGet("overview")]
    public async Task<ActionResult<StudentOverviewDto>> Overview([FromQuery] string? locale, CancellationToken ct) =>
        Ok(await portal.GetOverviewAsync(UserId, locale ?? "el", ct));

    [HttpGet("profile")]
    public async Task<ActionResult<StudentProfileDto>> Profile(CancellationToken ct) => Ok(await portal.GetProfileAsync(UserId, ct));

    [HttpPut("profile")]
    public async Task<ActionResult<StudentProfileDto>> UpdateProfile(UpdateProfileRequest request, CancellationToken ct) =>
        Ok(await portal.UpdateProfileAsync(UserId, request, ct));

    [HttpGet("progress")]
    public async Task<ActionResult<StudentProgressDto>> Progress([FromQuery] string? locale, CancellationToken ct) =>
        Ok(await portal.GetProgressAsync(UserId, locale ?? "el", ct));

    [HttpGet("appointments")]
    public async Task<ActionResult<IReadOnlyList<AppointmentDto>>> Appointments(CancellationToken ct) =>
        Ok(await portal.GetAppointmentsAsync(UserId, ct));

    /// <summary>Free slots for a local (Europe/Athens) date, e.g. ?date=2026-12-07.</summary>
    [HttpGet("appointments/slots")]
    public async Task<ActionResult<IReadOnlyList<AvailableSlotDto>>> Slots([FromQuery] DateOnly date, CancellationToken ct) =>
        Ok(await portal.GetAvailableSlotsAsync(UserId, date, ct));

    [HttpPost("appointments")]
    public async Task<ActionResult<AppointmentDto>> Book(BookAppointmentRequest request, CancellationToken ct) =>
        Ok(await portal.BookAsync(UserId, request, ct));

    [HttpPost("appointments/{id:guid}/cancel")]
    public async Task<IActionResult> Cancel(Guid id, CancelAppointmentRequest request, CancellationToken ct)
    {
        await portal.CancelAsync(UserId, id, request, ct);
        return NoContent();
    }

    [HttpGet("payments")]
    public async Task<ActionResult<StudentPaymentsDto>> Payments(CancellationToken ct) => Ok(await portal.GetPaymentsAsync(UserId, ct));
}

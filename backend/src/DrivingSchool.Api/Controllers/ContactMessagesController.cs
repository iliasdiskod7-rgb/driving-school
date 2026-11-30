using DrivingSchool.Api.Authorization;
using DrivingSchool.Application.Features.ContactMessages;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace DrivingSchool.Api.Controllers;

/// <summary>Public form submissions (rate-limited). Admin inbox endpoints (AdminOnly) come later.</summary>
[ApiController]
[Route("api/contact-messages")]
public sealed class ContactMessagesController(IContactMessageService service) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting(RateLimitPolicies.PublicForms)]
    [ProducesResponseType(StatusCodes.Status202Accepted)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> SubmitContact(CreateContactMessageRequest request, CancellationToken ct)
    {
        await service.SubmitContactAsync(request, ct);
        return Accepted();
    }

    [HttpPost("pre-registration")]
    [EnableRateLimiting(RateLimitPolicies.PublicForms)]
    [ProducesResponseType(StatusCodes.Status202Accepted)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> SubmitPreRegistration(CreatePreRegistrationRequest request, CancellationToken ct)
    {
        await service.SubmitPreRegistrationAsync(request, ct);
        return Accepted();
    }
}

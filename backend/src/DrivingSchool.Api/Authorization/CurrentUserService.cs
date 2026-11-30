using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Infrastructure.Identity;

namespace DrivingSchool.Api.Authorization;

/// <summary>Reads user id / role from the validated JWT of the current request.</summary>
public sealed class CurrentUserService(IHttpContextAccessor accessor) : ICurrentUserService
{
    public Guid? UserId =>
        Guid.TryParse(accessor.HttpContext?.User.FindFirst(AuthClaims.Subject)?.Value, out var id) ? id : null;

    public UserRole? Role =>
        Enum.TryParse<UserRole>(accessor.HttpContext?.User.FindFirst(AuthClaims.Role)?.Value, out var role) ? role : null;
}

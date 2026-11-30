namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Exposes the authenticated user (id, role) from the HTTP context.</summary>
public interface ICurrentUserService
{
    Guid? UserId { get; }
    DrivingSchool.Domain.Enums.UserRole? Role { get; }
}

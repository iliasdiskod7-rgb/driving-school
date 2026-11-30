using DrivingSchool.Domain.Enums;
using Microsoft.AspNetCore.Authorization;

namespace DrivingSchool.Api.Authorization;

/// <summary>Named authorization policies mapped to roles. Use as [Authorize(Policy = Policies.AdminOnly)].</summary>
public static class Policies
{
    public const string AdminOnly = nameof(AdminOnly);
    public const string InstructorOrAdmin = nameof(InstructorOrAdmin);
    public const string StudentOnly = nameof(StudentOnly);

    public static void Register(AuthorizationOptions o)
    {
        o.AddPolicy(AdminOnly, p => p.RequireRole(nameof(UserRole.Admin)));
        o.AddPolicy(InstructorOrAdmin, p => p.RequireRole(nameof(UserRole.Instructor), nameof(UserRole.Admin)));
        o.AddPolicy(StudentOnly, p => p.RequireRole(nameof(UserRole.Student)));
    }
}

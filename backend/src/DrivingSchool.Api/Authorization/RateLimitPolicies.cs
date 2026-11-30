using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

namespace DrivingSchool.Api.Authorization;

/// <summary>Rate-limit policies (per client IP):
/// PublicForms: 5/min (contact, pre-registration). Auth: 10/min (login, register, password reset) against brute force.</summary>
public static class RateLimitPolicies
{
    public const string PublicForms = nameof(PublicForms);
    public const string Auth = nameof(Auth);

    public static void Register(RateLimiterOptions o)
    {
        o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
        o.AddPolicy(PublicForms, ctx => RateLimitPartition.GetFixedWindowLimiter(
            ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = 5, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
        o.AddPolicy(Auth, ctx => RateLimitPartition.GetFixedWindowLimiter(
            ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = 10, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
    }
}

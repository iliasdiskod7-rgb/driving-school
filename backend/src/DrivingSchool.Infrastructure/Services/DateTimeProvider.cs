using DrivingSchool.Application.Common.Interfaces;

namespace DrivingSchool.Infrastructure.Services;

/// <summary>System clock implementation.</summary>
public sealed class DateTimeProvider : IDateTimeProvider
{
    public DateTime UtcNow => DateTime.UtcNow;
}

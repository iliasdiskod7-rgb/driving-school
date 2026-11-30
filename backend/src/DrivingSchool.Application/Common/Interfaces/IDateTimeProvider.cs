namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Abstraction over the clock, so booking rules are testable.</summary>
public interface IDateTimeProvider
{
    DateTime UtcNow { get; }
}

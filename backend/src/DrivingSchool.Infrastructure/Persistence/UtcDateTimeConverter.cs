using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DrivingSchool.Infrastructure.Persistence;

/// <summary>All DateTime values are stored as UTC. SQL Server's datetime2 has no kind, so values read back are marked
/// DateTimeKind.Utc; this makes JSON serialise them with a trailing "Z" and browsers convert them to local time correctly.</summary>
public sealed class UtcDateTimeConverter() : ValueConverter<DateTime, DateTime>(
    v => v.Kind == DateTimeKind.Utc ? v : v.ToUniversalTime(),
    v => DateTime.SpecifyKind(v, DateTimeKind.Utc));

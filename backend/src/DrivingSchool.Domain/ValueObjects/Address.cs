namespace DrivingSchool.Domain.ValueObjects;

/// <summary>Postal address. Mapped as an EF Core owned type (no own table/identity).</summary>
public sealed record Address(string Street, string City, string PostalCode, string? Region = null);

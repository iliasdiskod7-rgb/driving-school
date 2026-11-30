namespace DrivingSchool.Domain.ValueObjects;

/// <summary>Placeholder: amount + currency value object, if multi-currency is ever needed. Prices use decimal (EUR) for now.</summary>
public sealed record Money(decimal Amount, string Currency = "EUR");

namespace DrivingSchool.Application.Common.Exceptions;

/// <summary>Thrown on business-rule conflicts, e.g. a double-booked slot (mapped to HTTP 409).</summary>
public sealed class ConflictException(string message) : Exception(message);

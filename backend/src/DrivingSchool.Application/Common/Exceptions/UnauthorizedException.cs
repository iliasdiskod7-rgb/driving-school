namespace DrivingSchool.Application.Common.Exceptions;

/// <summary>Authentication failed (bad credentials, invalid/expired token). Mapped to HTTP 401 with a generic message.</summary>
public sealed class UnauthorizedException(string message = "Invalid credentials.") : Exception(message);

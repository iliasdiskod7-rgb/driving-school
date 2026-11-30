namespace DrivingSchool.Application.Common.Exceptions;

/// <summary>Thrown when a requested entity does not exist (mapped to HTTP 404 by the API middleware).</summary>
public sealed class NotFoundException(string entity, object key) : Exception($"{entity} '{key}' was not found.");

namespace DrivingSchool.Application.Common.Models;

/// <summary>Success/failure wrapper returned by use cases; the API maps errors to ProblemDetails.</summary>
public sealed record Result<T>(bool IsSuccess, T? Value, string? Error)
{
    public static Result<T> Success(T value) => new(true, value, null);
    public static Result<T> Failure(string error) => new(false, default, error);
}

using DrivingSchool.Application.Common.Exceptions;
using FluentValidation;
using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Middleware;

/// <summary>Maps exceptions to RFC 7807 ProblemDetails:
/// ValidationException → 400 (errors keyed by camelCase field), NotFoundException → 404,
/// UnauthorizedException → 401, ConflictException → 409, anything else → 500 (logged, no internals leaked).</summary>
public sealed class ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (ValidationException ex)
        {
            var errors = ex.Errors
                .GroupBy(e => JsonName(e.PropertyName))
                .ToDictionary(g => g.Key, g => g.Select(e => e.ErrorMessage).ToArray());
            await Write(context, new ValidationProblemDetails(errors) { Status = StatusCodes.Status400BadRequest, Title = "Validation failed" });
        }
        catch (UnauthorizedException ex)
        {
            await Write(context, new ProblemDetails { Status = StatusCodes.Status401Unauthorized, Title = "Unauthorized", Detail = ex.Message });
        }
        catch (NotFoundException ex)
        {
            await Write(context, new ProblemDetails { Status = StatusCodes.Status404NotFound, Title = "Not found", Detail = ex.Message });
        }
        catch (ConflictException ex)
        {
            await Write(context, new ProblemDetails { Status = StatusCodes.Status409Conflict, Title = "Conflict", Detail = ex.Message });
        }
        catch (Exception ex) when (!context.RequestAborted.IsCancellationRequested)
        {
            logger.LogError(ex, "Unhandled exception for {Method} {Path}", context.Request.Method, context.Request.Path);
            await Write(context, new ProblemDetails { Status = StatusCodes.Status500InternalServerError, Title = "Unexpected error" });
        }
    }

    private static string JsonName(string property) =>
        string.IsNullOrEmpty(property) ? property : char.ToLowerInvariant(property[0]) + property[1..];

    private static Task Write(HttpContext context, ProblemDetails problem)
    {
        context.Response.StatusCode = problem.Status ?? 500;
        problem.Instance = context.Request.Path;
        return context.Response.WriteAsJsonAsync(problem, problem.GetType(), options: null, contentType: "application/problem+json");
    }
}

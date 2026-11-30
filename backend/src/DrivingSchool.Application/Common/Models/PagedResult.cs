namespace DrivingSchool.Application.Common.Models;

/// <summary>Paged list response used by admin tables and the blog listing.</summary>
public sealed record PagedResult<T>(IReadOnlyList<T> Items, int Page, int PageSize, int TotalCount);

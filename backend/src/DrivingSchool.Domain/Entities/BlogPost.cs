using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>News/blog article. One row per language; TranslationGroupId links el/en versions of the same post.</summary>
public class BlogPost : BaseEntity
{
    public Guid TranslationGroupId { get; set; } = Guid.NewGuid();
    public string Language { get; set; } = "el";
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Excerpt { get; set; }
    public string Content { get; set; } = string.Empty;
    public string? CoverImageUrl { get; set; }
    public bool IsPublished { get; set; }
    public DateTime? PublishedAt { get; set; }
    public Guid AuthorId { get; set; }
    public User Author { get; set; } = null!;
}

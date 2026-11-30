using FluentValidation;

namespace DrivingSchool.Application.Features.Blog;

/// <summary>Slug format, required title/content.</summary>
public sealed class UpsertBlogPostRequestValidator : AbstractValidator<UpsertBlogPostRequest>
{
    public UpsertBlogPostRequestValidator()
    {
        // TODO: RuleFor(...)
    }
}

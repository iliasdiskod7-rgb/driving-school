using Microsoft.AspNetCore.Mvc;

namespace DrivingSchool.Api.Controllers;

/// <summary>GET paged list + GET {slug} per locale (public); CRUD (AdminOnly).</summary>
[ApiController]
[Route("api/blog-posts")]
public sealed class BlogPostsController : ControllerBase
{
    // TODO: endpoints
}

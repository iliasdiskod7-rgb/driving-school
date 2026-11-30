using Microsoft.AspNetCore.Mvc.Testing;

namespace DrivingSchool.IntegrationTests;

/// <summary>Boots the API against a throwaway SQL Server container (Testcontainers) with test JWT settings.</summary>
public sealed class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
    // TODO: start MsSqlContainer, override ConnectionStrings:Default and Jwt:SigningKey, apply migrations.
}

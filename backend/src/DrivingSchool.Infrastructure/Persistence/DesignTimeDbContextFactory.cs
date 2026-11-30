using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace DrivingSchool.Infrastructure.Persistence;

/// <summary>Used only by `dotnet ef` so migrations can be created without booting the API
/// (which requires JWT secrets). Connection string comes from env var DS_MIGRATIONS_CONNECTION
/// when a live DB is needed (e.g. `database update`); `migrations add` never connects.</summary>
public sealed class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
{
    public AppDbContext CreateDbContext(string[] args)
    {
        var cs = Environment.GetEnvironmentVariable("DS_MIGRATIONS_CONNECTION")
                 ?? "Server=localhost,1433;Database=DrivingSchool;Integrated Security=false;TrustServerCertificate=True";
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseSqlServer(cs, DependencyInjection.ConfigureSqlServer)
            .Options;
        return new AppDbContext(options);
    }
}

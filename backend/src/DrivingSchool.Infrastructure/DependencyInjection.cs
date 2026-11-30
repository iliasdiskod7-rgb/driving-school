using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Infrastructure.Email;
using DrivingSchool.Infrastructure.Identity;
using DrivingSchool.Infrastructure.Persistence;
using DrivingSchool.Infrastructure.Persistence.Seed;
using DrivingSchool.Infrastructure.Repositories;
using DrivingSchool.Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace DrivingSchool.Infrastructure;

/// <summary>Registers DbContext (SQL Server), repositories, identity and email services.</summary>
public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
        services.AddDbContext<AppDbContext>(o =>
            o.UseSqlServer(config.GetConnectionString("Default"), ConfigureSqlServer));

        services.Configure<JwtSettings>(config.GetSection(JwtSettings.SectionName));
        services.Configure<SeedSettings>(config.GetSection(SeedSettings.SectionName));
        services.Configure<SmtpSettings>(config.GetSection(SmtpSettings.SectionName));

        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
        services.AddScoped<IUnitOfWork, UnitOfWork>();
        services.AddScoped<IJwtTokenService, JwtTokenService>();
        services.AddScoped<IPasswordHasher, PasswordHasher>();
        services.AddScoped<IEmailService, SmtpEmailService>();
        services.AddSingleton<IDateTimeProvider, DateTimeProvider>();
        services.AddSingleton<IAppSettings, AppSettings>();
        return services;
    }

    /// <summary>Shared SQL Server options (runtime + design time). Compatibility level 160 = SQL Server 2022,
    /// so EF stores JSON/primitive collections as nvarchar(max) instead of the 2025-only json type.</summary>
    public static void ConfigureSqlServer(SqlServerDbContextOptionsBuilder sql) => sql
        .MigrationsAssembly(typeof(AppDbContext).Assembly.FullName)
        .UseCompatibilityLevel(160)
        .EnableRetryOnFailure(maxRetryCount: 5);
}

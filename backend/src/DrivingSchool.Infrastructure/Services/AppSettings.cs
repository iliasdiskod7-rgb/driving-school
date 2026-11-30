using DrivingSchool.Application.Common.Interfaces;
using Microsoft.Extensions.Configuration;

namespace DrivingSchool.Infrastructure.Services;

/// <summary>Reads App:FrontendUrl (used for links in emails).</summary>
public sealed class AppSettings(IConfiguration config) : IAppSettings
{
    public string FrontendUrl { get; } = (config["App:FrontendUrl"] ?? "http://localhost:3000").TrimEnd('/');
}

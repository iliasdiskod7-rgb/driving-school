namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>App-level settings the use cases need (e.g. to build links in emails).</summary>
public interface IAppSettings
{
    /// <summary>Public URL of the Next.js site, e.g. https://www.example.gr (no trailing slash).</summary>
    string FrontendUrl { get; }
}

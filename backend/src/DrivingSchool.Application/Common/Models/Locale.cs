namespace DrivingSchool.Application.Common.Models;

/// <summary>Supported content languages. Anything unknown falls back to Greek (default).</summary>
public static class Locale
{
    public const string Greek = "el";
    public const string English = "en";

    public static string Normalize(string? locale) =>
        string.Equals(locale?.Trim(), English, StringComparison.OrdinalIgnoreCase) ? English : Greek;
}

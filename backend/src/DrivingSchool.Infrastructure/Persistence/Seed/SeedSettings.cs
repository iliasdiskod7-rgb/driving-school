namespace DrivingSchool.Infrastructure.Persistence.Seed;

/// <summary>Bound from "Seed". AdminPassword comes ONLY from user secrets / env (Seed__AdminPassword).</summary>
public sealed class SeedSettings
{
    public const string SectionName = "Seed";
    public string AdminEmail { get; set; } = "admin@drivingschool.local";
    public string? AdminPassword { get; set; }

    /// <summary>If set (dev only), creates demo accounts student@ / instructor@drivingschool.local with this password.</summary>
    public string? DemoPassword { get; set; }
}

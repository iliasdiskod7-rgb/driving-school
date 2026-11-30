using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Licence categories: unique code and slug (used in /licenses/[category]).</summary>
public sealed class LicenseCategoryConfiguration : IEntityTypeConfiguration<LicenseCategory>
{
    public void Configure(EntityTypeBuilder<LicenseCategory> b)
    {
        b.Property(x => x.Code).HasConversion<string>().HasMaxLength(5);
        b.HasIndex(x => x.Code).IsUnique();
        b.Property(x => x.Slug).HasMaxLength(20).IsRequired();
        b.HasIndex(x => x.Slug).IsUnique();
        b.Property(x => x.NameEl).HasMaxLength(100).IsRequired();
        b.Property(x => x.NameEn).HasMaxLength(100).IsRequired();
        b.Property(x => x.DescriptionEl).HasMaxLength(4000);
        b.Property(x => x.DescriptionEn).HasMaxLength(4000);
        b.Property(x => x.ImageUrl).HasMaxLength(500);
    }
}

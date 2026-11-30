using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Vehicles: unique plate. A category with vehicles cannot be deleted (Restrict).</summary>
public sealed class VehicleConfiguration : IEntityTypeConfiguration<Vehicle>
{
    public void Configure(EntityTypeBuilder<Vehicle> b)
    {
        b.Property(x => x.PlateNumber).HasMaxLength(15).IsRequired();
        b.HasIndex(x => x.PlateNumber).IsUnique();
        b.Property(x => x.Make).HasMaxLength(50).IsRequired();
        b.Property(x => x.Model).HasMaxLength(50).IsRequired();
        b.Property(x => x.Transmission).HasConversion<string>().HasMaxLength(20);
        b.HasOne(x => x.LicenseCategory).WithMany(c => c.Vehicles).HasForeignKey(x => x.LicenseCategoryId).OnDelete(DeleteBehavior.Restrict);
    }
}

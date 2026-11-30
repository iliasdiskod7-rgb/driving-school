using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Course packages. A package with enrollments cannot be deleted (deactivate it instead).</summary>
public sealed class CoursePackageConfiguration : IEntityTypeConfiguration<CoursePackage>
{
    public void Configure(EntityTypeBuilder<CoursePackage> b)
    {
        b.Property(x => x.NameEl).HasMaxLength(150).IsRequired();
        b.Property(x => x.NameEn).HasMaxLength(150).IsRequired();
        b.Property(x => x.DescriptionEl).HasMaxLength(2000);
        b.Property(x => x.DescriptionEn).HasMaxLength(2000);
        b.HasOne(x => x.LicenseCategory).WithMany(c => c.CoursePackages).HasForeignKey(x => x.LicenseCategoryId).OnDelete(DeleteBehavior.Restrict);
    }
}

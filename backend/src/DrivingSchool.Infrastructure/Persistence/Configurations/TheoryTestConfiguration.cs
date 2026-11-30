using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Theory tests per category (Restrict); questions/attempts cascade from the test.</summary>
public sealed class TheoryTestConfiguration : IEntityTypeConfiguration<TheoryTest>
{
    public void Configure(EntityTypeBuilder<TheoryTest> b)
    {
        b.Property(x => x.Title).HasMaxLength(200).IsRequired();
        b.Property(x => x.Language).HasMaxLength(5);
        b.HasOne(x => x.LicenseCategory).WithMany().HasForeignKey(x => x.LicenseCategoryId).OnDelete(DeleteBehavior.Restrict);
    }
}

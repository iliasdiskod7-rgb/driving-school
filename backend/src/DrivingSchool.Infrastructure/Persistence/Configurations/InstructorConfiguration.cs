using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Instructor profile: 1:1 with User (cascade); many-to-many with the categories they may teach.</summary>
public sealed class InstructorConfiguration : IEntityTypeConfiguration<Instructor>
{
    public void Configure(EntityTypeBuilder<Instructor> b)
    {
        b.HasOne(x => x.User).WithOne(u => u.Instructor).HasForeignKey<Instructor>(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        b.HasIndex(x => x.UserId).IsUnique();
        b.Property(x => x.InstructorLicenseNumber).HasMaxLength(50).IsRequired();
        b.Property(x => x.Bio).HasMaxLength(2000);
        b.HasMany(x => x.QualifiedCategories).WithMany(c => c.Instructors)
            .UsingEntity(j => j.ToTable("InstructorLicenseCategories"));
    }
}

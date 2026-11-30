using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Student profile: 1:1 with User (cascade), Address as owned columns.</summary>
public sealed class StudentConfiguration : IEntityTypeConfiguration<Student>
{
    public void Configure(EntityTypeBuilder<Student> b)
    {
        b.HasOne(x => x.User).WithOne(u => u.Student).HasForeignKey<Student>(x => x.UserId).OnDelete(DeleteBehavior.Cascade);
        b.HasIndex(x => x.UserId).IsUnique();
        b.Property(x => x.IdentityNumber).HasMaxLength(20);
        b.Property(x => x.Notes).HasMaxLength(2000);
        // Address is a value object: stored as columns on the Students table (Address_Street, ...).
        b.OwnsOne(x => x.Address, a =>
        {
            a.Property(p => p.Street).HasMaxLength(200);
            a.Property(p => p.City).HasMaxLength(100);
            a.Property(p => p.PostalCode).HasMaxLength(10);
            a.Property(p => p.Region).HasMaxLength(100);
        });
    }
}

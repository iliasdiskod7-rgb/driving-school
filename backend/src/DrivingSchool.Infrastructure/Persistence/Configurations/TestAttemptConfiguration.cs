using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Attempts: cascade from both TheoryTest and Student (independent roots, no shared path).</summary>
public sealed class TestAttemptConfiguration : IEntityTypeConfiguration<TestAttempt>
{
    public void Configure(EntityTypeBuilder<TestAttempt> b)
    {
        b.HasOne(x => x.TheoryTest).WithMany(t => t.Attempts).HasForeignKey(x => x.TheoryTestId).OnDelete(DeleteBehavior.Cascade);
        b.HasOne(x => x.Student).WithMany(s => s.TestAttempts).HasForeignKey(x => x.StudentId).OnDelete(DeleteBehavior.Cascade);
    }
}

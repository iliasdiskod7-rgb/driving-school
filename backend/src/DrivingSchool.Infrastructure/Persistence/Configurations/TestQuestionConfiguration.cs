using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Questions: Options stored as a JSON array column (nvarchar(max) on SQL Server 2022).</summary>
public sealed class TestQuestionConfiguration : IEntityTypeConfiguration<TestQuestion>
{
    public void Configure(EntityTypeBuilder<TestQuestion> b)
    {
        b.Property(x => x.Text).HasMaxLength(1000).IsRequired();
        b.Property(x => x.ImageUrl).HasMaxLength(500);
        b.Property(x => x.Explanation).HasMaxLength(2000);
        b.PrimitiveCollection(x => x.Options).IsRequired();
        b.HasOne(x => x.TheoryTest).WithMany(t => t.Questions).HasForeignKey(x => x.TheoryTestId).OnDelete(DeleteBehavior.Cascade);
    }
}

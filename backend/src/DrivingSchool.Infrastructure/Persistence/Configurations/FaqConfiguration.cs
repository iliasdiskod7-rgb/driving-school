using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>FAQs per language.</summary>
public sealed class FaqConfiguration : IEntityTypeConfiguration<Faq>
{
    public void Configure(EntityTypeBuilder<Faq> b)
    {
        b.Property(x => x.Language).HasMaxLength(5).IsRequired();
        b.Property(x => x.Question).HasMaxLength(500).IsRequired();
        b.Property(x => x.Answer).HasMaxLength(4000).IsRequired();
        b.Property(x => x.Category).HasMaxLength(100);
        b.HasIndex(x => new { x.Language, x.DisplayOrder });
    }
}

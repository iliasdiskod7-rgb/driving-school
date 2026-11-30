using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Lessons: cascade from Enrollment only; Instructor/Appointment are Restrict to avoid multiple cascade paths.</summary>
public sealed class LessonConfiguration : IEntityTypeConfiguration<Lesson>
{
    public void Configure(EntityTypeBuilder<Lesson> b)
    {
        b.Property(x => x.Type).HasConversion<string>().HasMaxLength(20);
        b.Property(x => x.InstructorNotes).HasMaxLength(4000);
        b.Property(x => x.Topic).HasMaxLength(200);
        b.HasOne(x => x.Enrollment).WithMany(e => e.Lessons).HasForeignKey(x => x.EnrollmentId).OnDelete(DeleteBehavior.Cascade);
        b.HasOne(x => x.Instructor).WithMany(i => i.Lessons).HasForeignKey(x => x.InstructorId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.Appointment).WithOne(a => a.Lesson).HasForeignKey<Lesson>(x => x.AppointmentId).OnDelete(DeleteBehavior.Restrict);
        b.HasIndex(x => x.AppointmentId).IsUnique().HasFilter("[AppointmentId] IS NOT NULL");
    }
}

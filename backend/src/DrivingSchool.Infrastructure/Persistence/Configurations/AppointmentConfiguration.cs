using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DrivingSchool.Infrastructure.Persistence.Configurations;

/// <summary>Appointments: Restrict from Student and Instructor (history must survive); SetNull from Vehicle. Index for instructor schedule / slot-conflict queries.</summary>
public sealed class AppointmentConfiguration : IEntityTypeConfiguration<Appointment>
{
    public void Configure(EntityTypeBuilder<Appointment> b)
    {
        b.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
        b.Property(x => x.MeetingPoint).HasMaxLength(200);
        b.Property(x => x.CancellationReason).HasMaxLength(500);
        b.HasOne(x => x.Student).WithMany(s => s.Appointments).HasForeignKey(x => x.StudentId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.Instructor).WithMany(i => i.Appointments).HasForeignKey(x => x.InstructorId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.Vehicle).WithMany(v => v.Appointments).HasForeignKey(x => x.VehicleId).OnDelete(DeleteBehavior.SetNull);
        // At most one active (non-cancelled) booking per instructor / per student at a given start time.
        // This is the database-level guard against double booking when two requests race.
        b.HasIndex(x => new { x.InstructorId, x.StartsAt }).IsUnique().HasFilter("[Status] <> 'Cancelled'");
        b.HasIndex(x => new { x.StudentId, x.StartsAt }).IsUnique().HasFilter("[Status] <> 'Cancelled'");
    }
}

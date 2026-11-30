using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Training vehicle, tied to the licence category it is used for.</summary>
public class Vehicle : BaseEntity
{
    public string PlateNumber { get; set; } = string.Empty;
    public string Make { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public TransmissionType Transmission { get; set; }
    public Guid LicenseCategoryId { get; set; }
    public LicenseCategory LicenseCategory { get; set; } = null!;
    public bool IsActive { get; set; } = true;
    public DateOnly? NextServiceDate { get; set; }

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}

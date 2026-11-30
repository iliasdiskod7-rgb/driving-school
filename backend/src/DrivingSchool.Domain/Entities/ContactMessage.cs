using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Contact-form submission or pre-registration (Type = PreRegistration, with LicenseCategoryId of interest).</summary>
public class ContactMessage : BaseEntity
{
    public ContactMessageType Type { get; set; } = ContactMessageType.General;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Subject { get; set; }
    public string Message { get; set; } = string.Empty;
    public Guid? LicenseCategoryId { get; set; }
    public LicenseCategory? LicenseCategory { get; set; }
    public ContactMessageStatus Status { get; set; } = ContactMessageStatus.New;
    public DateTime? ReadAt { get; set; }
    public bool ConsentGiven { get; set; }
}

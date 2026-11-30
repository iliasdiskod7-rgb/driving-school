using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>Multiple-choice question. Options stored as a JSON column; CorrectOptionIndex is never sent to students before submission.</summary>
public class TestQuestion : BaseEntity
{
    public Guid TheoryTestId { get; set; }
    public TheoryTest TheoryTest { get; set; } = null!;
    public string Text { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public List<string> Options { get; set; } = new();
    public int CorrectOptionIndex { get; set; }
    public string? Explanation { get; set; }
    public int DisplayOrder { get; set; }
}

using DrivingSchool.Domain.Common;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;

namespace DrivingSchool.Domain.Entities;

/// <summary>A student's attempt at a theory test. AnswersJson maps questionId -> chosen option index.</summary>
public class TestAttempt : BaseEntity
{
    public Guid TheoryTestId { get; set; }
    public TheoryTest TheoryTest { get; set; } = null!;
    public Guid StudentId { get; set; }
    public Student Student { get; set; } = null!;
    public DateTime StartedAt { get; set; } = DateTime.UtcNow;
    public DateTime? SubmittedAt { get; set; }
    public int Score { get; set; }
    public int TotalQuestions { get; set; }
    public bool Passed { get; set; }
    public string AnswersJson { get; set; } = "{}";
}

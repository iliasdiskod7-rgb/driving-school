namespace DrivingSchool.Application.Features.Faqs;

/// <summary>Published question/answer pair.</summary>
public sealed record FaqDto(Guid Id, string Question, string Answer, string? Category, int DisplayOrder);

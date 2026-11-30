namespace DrivingSchool.Application.Features.Faqs;

/// <summary>Public FAQ listing per language.</summary>
public interface IFaqService
{
    Task<IReadOnlyList<FaqDto>> GetPublishedAsync(string locale, CancellationToken ct = default);
}

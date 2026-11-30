using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Common.Models;
using DrivingSchool.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace DrivingSchool.Application.Features.Faqs;

/// <summary>Reads published FAQs for one language, ordered for display.</summary>
public sealed class FaqService(IRepository<Faq> faqs) : IFaqService
{
    public async Task<IReadOnlyList<FaqDto>> GetPublishedAsync(string locale, CancellationToken ct = default)
    {
        var lang = Locale.Normalize(locale);
        return await faqs.Query().AsNoTracking()
            .Where(f => f.IsPublished && f.Language == lang)
            .OrderBy(f => f.DisplayOrder)
            .Select(f => new FaqDto(f.Id, f.Question, f.Answer, f.Category, f.DisplayOrder))
            .ToListAsync(ct);
    }
}

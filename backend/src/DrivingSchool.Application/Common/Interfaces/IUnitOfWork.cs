namespace DrivingSchool.Application.Common.Interfaces;

/// <summary>Commits all pending repository changes in one transaction.</summary>
public interface IUnitOfWork
{
    Task<int> SaveChangesAsync(CancellationToken ct = default);
}

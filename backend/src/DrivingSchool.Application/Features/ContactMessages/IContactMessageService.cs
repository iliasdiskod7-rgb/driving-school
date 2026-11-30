namespace DrivingSchool.Application.Features.ContactMessages;

/// <summary>Stores public form submissions for the admin inbox.</summary>
public interface IContactMessageService
{
    Task SubmitContactAsync(CreateContactMessageRequest request, CancellationToken ct = default);
    Task SubmitPreRegistrationAsync(CreatePreRegistrationRequest request, CancellationToken ct = default);
}

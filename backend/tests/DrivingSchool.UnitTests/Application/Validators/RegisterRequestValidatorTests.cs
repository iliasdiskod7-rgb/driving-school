using DrivingSchool.Application.Features.Auth;

namespace DrivingSchool.UnitTests.Application.Validators;

public class RegisterRequestValidatorTests
{
    private readonly RegisterRequestValidator _validator = new();

    private static RegisterRequest Valid(string password = "Secret123") =>
        new("Μαρία", "Παπά", "maria@example.com", "6900000000", password, AcceptTerms: true);

    [Fact]
    public void Valid_request_passes() => Assert.True(_validator.Validate(Valid()).IsValid);

    [Theory]
    [InlineData("short1A")]      // too short
    [InlineData("alllower123")]  // no upper
    [InlineData("ALLUPPER123")]  // no lower
    [InlineData("NoDigitsHere")] // no digit
    public void Weak_passwords_fail(string password) =>
        Assert.Contains(_validator.Validate(Valid(password)).Errors, e => e.PropertyName == nameof(RegisterRequest.Password));

    [Fact]
    public void Terms_must_be_accepted() =>
        Assert.False(_validator.Validate(Valid() with { AcceptTerms = false }).IsValid);

    [Fact]
    public void Invalid_email_fails() =>
        Assert.False(_validator.Validate(Valid() with { Email = "not-an-email" }).IsValid);
}

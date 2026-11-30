using DrivingSchool.Infrastructure.Identity;

namespace DrivingSchool.UnitTests.Infrastructure;

public class PasswordHasherTests
{
    private readonly PasswordHasher _hasher = new();

    [Fact]
    public void Verify_accepts_correct_password() =>
        Assert.True(_hasher.Verify("Secret123", _hasher.Hash("Secret123")));

    [Fact]
    public void Verify_rejects_wrong_password() =>
        Assert.False(_hasher.Verify("secret123", _hasher.Hash("Secret123")));

    [Fact]
    public void Same_password_gets_a_different_salt_each_time() =>
        Assert.NotEqual(_hasher.Hash("Secret123"), _hasher.Hash("Secret123"));

    [Theory]
    [InlineData("")]
    [InlineData("not-a-hash")]
    [InlineData("v2.1.AAAA.BBBB")]
    public void Verify_rejects_malformed_hashes(string hash) =>
        Assert.False(_hasher.Verify("Secret123", hash));
}

using System.IdentityModel.Tokens.Jwt;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Entities;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Infrastructure.Identity;
using Microsoft.Extensions.Options;
using NSubstitute;

namespace DrivingSchool.UnitTests.Infrastructure;

public class JwtTokenServiceTests
{
    private static readonly DateTime Now = new(2026, 1, 1, 12, 0, 0, DateTimeKind.Utc);

    private static JwtTokenService Create()
    {
        var clock = Substitute.For<IDateTimeProvider>();
        clock.UtcNow.Returns(Now);
        var settings = new JwtSettings
        {
            Issuer = "test-issuer", Audience = "test-audience",
            SigningKey = new string('k', 64), AccessTokenMinutes = 15, RefreshTokenDays = 7,
        };
        return new JwtTokenService(Options.Create(settings), clock);
    }

    [Fact]
    public void Access_token_carries_subject_role_and_expiry()
    {
        var user = new User { Email = "a@b.gr", FirstName = "Άννα", Role = UserRole.Instructor };
        var (token, expires) = Create().CreateAccessToken(user);

        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(token);
        Assert.Equal(user.Id.ToString(), jwt.Subject);
        Assert.Equal("Instructor", jwt.Claims.Single(c => c.Type == AuthClaims.Role).Value);
        Assert.Equal("test-issuer", jwt.Issuer);
        Assert.Equal(Now.AddMinutes(15), expires);
    }

    [Fact]
    public void Opaque_tokens_are_random_and_url_safe()
    {
        var svc = Create();
        var a = svc.CreateOpaqueToken();
        var b = svc.CreateOpaqueToken();
        Assert.NotEqual(a, b);
        Assert.DoesNotContain('+', a);
        Assert.DoesNotContain('/', a);
        Assert.True(a.Length >= 40);
    }

    [Fact]
    public void Hash_is_deterministic_and_not_the_token()
    {
        var svc = Create();
        Assert.Equal(svc.HashToken("abc"), svc.HashToken("abc"));
        Assert.NotEqual("abc", svc.HashToken("abc"));
    }

    [Fact]
    public void Refresh_lifetime_comes_from_settings() =>
        Assert.Equal(TimeSpan.FromDays(7), Create().RefreshTokenLifetime);
}

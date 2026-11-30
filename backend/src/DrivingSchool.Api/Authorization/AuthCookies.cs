using DrivingSchool.Application.Features.Auth;

namespace DrivingSchool.Api.Authorization;

/// <summary>
/// Writes/clears the auth cookies. Both are httpOnly (unreachable from JavaScript) and SameSite=Lax
/// (not sent on cross-site POSTs → CSRF protection). Secure everywhere except Development over http.
/// - ds_access : JWT, path "/", lifetime = access token.
/// - ds_refresh: opaque refresh token, path "/" so the Next.js proxy can renew sessions on page navigation.
/// </summary>
public static class AuthCookies
{
    public const string Access = "ds_access";
    public const string Refresh = "ds_refresh";
    public const string RefreshPath = "/";

    public static void Write(HttpResponse response, AuthResult result, bool secure)
    {
        response.Cookies.Append(Access, result.AccessToken, Options(secure, "/", result.AccessTokenExpiresAt));
        response.Cookies.Append(Refresh, result.RefreshToken, Options(secure, RefreshPath, result.RefreshTokenExpiresAt));
    }

    public static void Clear(HttpResponse response, bool secure)
    {
        response.Cookies.Delete(Access, Options(secure, "/", null));
        response.Cookies.Delete(Refresh, Options(secure, RefreshPath, null));
    }

    private static CookieOptions Options(bool secure, string path, DateTime? expires) => new()
    {
        HttpOnly = true,
        Secure = secure,
        SameSite = SameSiteMode.Lax,
        Path = path,
        Expires = expires is null ? null : new DateTimeOffset(DateTime.SpecifyKind(expires.Value, DateTimeKind.Utc)),
        IsEssential = true,
    };
}

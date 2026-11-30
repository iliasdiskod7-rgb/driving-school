using System.Net;

namespace DrivingSchool.Application.Features.Auth;

/// <summary>Transactional email content for auth flows (el default, en).</summary>
internal static class AuthEmails
{
    public static (string Subject, string Html) PasswordReset(string firstName, string link, bool english)
    {
        var name = WebUtility.HtmlEncode(firstName);
        var href = WebUtility.HtmlEncode(link);
        return english
            ? ("Reset your password",
               $"<p>Hi {name},</p><p>We received a request to reset your password. The link is valid for 1 hour.</p>" +
               $"<p><a href=\"{href}\">Set a new password</a></p><p>If you didn't ask for this, you can ignore this email.</p>")
            : ("Επαναφορά κωδικού",
               $"<p>Γεια σου {name},</p><p>Λάβαμε αίτημα επαναφοράς του κωδικού σου. Ο σύνδεσμος ισχύει για 1 ώρα.</p>" +
               $"<p><a href=\"{href}\">Όρισε νέο κωδικό</a></p><p>Αν δεν το ζήτησες εσύ, αγνόησε αυτό το email.</p>");
    }
}

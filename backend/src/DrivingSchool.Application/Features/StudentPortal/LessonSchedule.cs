namespace DrivingSchool.Application.Features.StudentPortal;

/// <summary>
/// School timetable for practical lessons, in Greek local time (Europe/Athens):
/// 45-minute lessons starting on the hour, Mon–Fri 09:00–20:00 starts, Sat 09:00–13:00 starts, closed Sunday.
/// Bookings need ≥ 2 h notice, up to 21 days ahead; cancellations need ≥ 24 h notice.
/// </summary>
public static class LessonSchedule
{
    public const int LessonMinutes = 45;
    public static readonly TimeSpan MinBookingNotice = TimeSpan.FromHours(2);
    public static readonly TimeSpan CancellationWindow = TimeSpan.FromHours(24);
    public const int BookingHorizonDays = 21;

    public static readonly TimeZoneInfo Zone = FindZone();

    private static TimeZoneInfo FindZone()
    {
        foreach (var id in new[] { "Europe/Athens", "GTB Standard Time" })
        {
            try { return TimeZoneInfo.FindSystemTimeZoneById(id); }
            catch (TimeZoneNotFoundException) { }
            catch (InvalidTimeZoneException) { }
        }
        return TimeZoneInfo.CreateCustomTimeZone("Athens-fallback", TimeSpan.FromHours(2), "Athens", "Athens");
    }

    /// <summary>Lesson start hours for a local date (empty on Sunday).</summary>
    public static IEnumerable<int> StartHours(DateOnly date) => date.DayOfWeek switch
    {
        DayOfWeek.Sunday => [],
        DayOfWeek.Saturday => Enumerable.Range(9, 5),   // 09..13
        _ => Enumerable.Range(9, 12),                   // 09..20
    };

    public static DateTime ToUtc(DateOnly date, int hour) =>
        TimeZoneInfo.ConvertTimeToUtc(date.ToDateTime(new TimeOnly(hour, 0)), Zone);

    public static DateOnly LocalDate(DateTime utc) => DateOnly.FromDateTime(TimeZoneInfo.ConvertTimeFromUtc(utc, Zone));
}

using DrivingSchool.Application.Common.Exceptions;
using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Application.Common.Models;
using DrivingSchool.Application.Features.Appointments;
using DrivingSchool.Application.Features.Lessons;
using DrivingSchool.Application.Features.Payments;
using DrivingSchool.Application.Features.Students;
using DrivingSchool.Domain.Entities;
using DrivingSchool.Domain.Enums;
using DrivingSchool.Domain.ValueObjects;
using FluentValidation;
using Microsoft.EntityFrameworkCore;

namespace DrivingSchool.Application.Features.StudentPortal;

/// <summary>
/// Student self-service. Rules:
/// - Progress = completed lessons of the active enrollment vs the package's lesson counts.
/// - Booking: only slots returned by GetAvailableSlotsAsync (timetable, ≥2 h notice, ≤21 days ahead, instructor qualified
///   for the category and free, student free); not more practical lessons than the package has left.
///   A filtered unique index (instructor/student + start, non-cancelled) also blocks races at the database level.
/// - Cancellation: own bookings only, Pending/Confirmed, ≥24 h before the start.
/// </summary>
public sealed class StudentPortalService(
    IRepository<Student> students,
    IRepository<Enrollment> enrollments,
    IRepository<Lesson> lessons,
    IRepository<Appointment> appointments,
    IRepository<Instructor> instructors,
    IRepository<Vehicle> vehicles,
    IRepository<Payment> payments,
    IUnitOfWork unitOfWork,
    IDateTimeProvider clock,
    IValidator<UpdateProfileRequest> profileValidator,
    IValidator<BookAppointmentRequest> bookValidator) : IStudentPortalService
{
    private static readonly AppointmentStatus[] Active = [AppointmentStatus.Pending, AppointmentStatus.Confirmed];

    // ---------- overview / profile / progress ----------

    public async Task<StudentOverviewDto> GetOverviewAsync(Guid userId, string locale, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        var enrollment = await ActiveEnrollmentAsync(student.Id, ct);
        var summary = enrollment is null ? null : await SummaryAsync(student.Id, enrollment, locale, ct);
        var upcoming = (await AppointmentsQuery(student.Id)
                .Where(a => Active.Contains(a.Status) && a.StartsAt > clock.UtcNow)
                .OrderBy(a => a.StartsAt)
                .ToListAsync(ct))
            .Select(ToDto).ToList();
        var recent = (await LessonsQuery(student.Id).Where(l => l.IsCompleted).OrderByDescending(l => l.StartsAt).Take(4).ToListAsync(ct))
            .Select(ToDto).ToList();

        return new StudentOverviewDto(student.User.FirstName, summary, upcoming.FirstOrDefault(), upcoming.Count, await BalanceAsync(student.Id, ct), recent);
    }

    public async Task<StudentProfileDto> GetProfileAsync(Guid userId, CancellationToken ct = default) =>
        ToDto(await StudentAsync(userId, ct));

    public async Task<StudentProfileDto> UpdateProfileAsync(Guid userId, UpdateProfileRequest request, CancellationToken ct = default)
    {
        await profileValidator.ValidateAndThrowAsync(request, ct);
        var student = await StudentAsync(userId, ct);
        student.User.FirstName = request.FirstName.Trim();
        student.User.LastName = request.LastName.Trim();
        student.User.PhoneNumber = Clean(request.PhoneNumber);
        if (request.DateOfBirth is { } dob) student.DateOfBirth = dob;

        var street = Clean(request.Street);
        var city = Clean(request.City);
        var postal = Clean(request.PostalCode);
        student.Address = street is null && city is null && postal is null ? null : new Address(street ?? "", city ?? "", postal ?? "");

        await unitOfWork.SaveChangesAsync(ct);
        return ToDto(student);
    }

    public async Task<StudentProgressDto> GetProgressAsync(Guid userId, string locale, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        var enrollment = await ActiveEnrollmentAsync(student.Id, ct);
        var summary = enrollment is null ? null : await SummaryAsync(student.Id, enrollment, locale, ct);
        var history = (await LessonsQuery(student.Id).OrderByDescending(l => l.StartsAt).ToListAsync(ct)).Select(ToDto).ToList();
        return new StudentProgressDto(summary, history);
    }

    // ---------- appointments ----------

    public async Task<IReadOnlyList<AppointmentDto>> GetAppointmentsAsync(Guid userId, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        return (await AppointmentsQuery(student.Id).OrderByDescending(a => a.StartsAt).ToListAsync(ct)).Select(ToDto).ToList();
    }

    public async Task<IReadOnlyList<AvailableSlotDto>> GetAvailableSlotsAsync(Guid userId, DateOnly date, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        var enrollment = await ActiveEnrollmentAsync(student.Id, ct)
                         ?? throw new ConflictException("You have no active enrollment.");

        var now = clock.UtcNow;
        var today = LessonSchedule.LocalDate(now);
        if (date < today || date > today.AddDays(LessonSchedule.BookingHorizonDays)) return [];

        var categoryId = enrollment.CoursePackage.LicenseCategoryId;
        var teachers = await instructors.Query().AsNoTracking().Include(i => i.User)
            .Where(i => i.IsActive && i.QualifiedCategories.Any(c => c.Id == categoryId))
            .OrderBy(i => i.User.LastName).ToListAsync(ct);
        if (teachers.Count == 0)
            teachers = await instructors.Query().AsNoTracking().Include(i => i.User).Where(i => i.IsActive).OrderBy(i => i.User.LastName).ToListAsync(ct);
        var teacherIds = teachers.Select(i => i.Id).ToList();

        var dayStart = LessonSchedule.ToUtc(date, 0);
        var dayEnd = LessonSchedule.ToUtc(date.AddDays(1), 0);
        var busy = await appointments.Query().AsNoTracking()
            .Where(a => a.Status != AppointmentStatus.Cancelled && a.StartsAt < dayEnd && a.EndsAt > dayStart
                        && (teacherIds.Contains(a.InstructorId) || a.StudentId == student.Id))
            .Select(a => new { a.InstructorId, a.StudentId, a.StartsAt, a.EndsAt })
            .ToListAsync(ct);

        var slots = new List<AvailableSlotDto>();
        foreach (var hour in LessonSchedule.StartHours(date))
        {
            var start = LessonSchedule.ToUtc(date, hour);
            var end = start.AddMinutes(LessonSchedule.LessonMinutes);
            if (start < now + LessonSchedule.MinBookingNotice) continue;
            if (busy.Any(b => b.StudentId == student.Id && b.StartsAt < end && b.EndsAt > start)) continue;
            var free = teachers.FirstOrDefault(i => !busy.Any(b => b.InstructorId == i.Id && b.StartsAt < end && b.EndsAt > start));
            if (free is not null) slots.Add(new AvailableSlotDto(start, end, free.Id, $"{free.User.FirstName} {free.User.LastName}"));
        }
        return slots;
    }

    public async Task<AppointmentDto> BookAsync(Guid userId, BookAppointmentRequest request, CancellationToken ct = default)
    {
        await bookValidator.ValidateAndThrowAsync(request, ct);
        var student = await StudentAsync(userId, ct);
        var enrollment = await ActiveEnrollmentAsync(student.Id, ct)
                         ?? throw new ConflictException("You have no active enrollment.");

        var summary = await SummaryAsync(student.Id, enrollment, Locale.Greek, ct);
        if (summary.PracticalTotal - summary.PracticalDone - summary.PracticalBooked <= 0)
            throw new ConflictException("No practical lessons left in your package.");

        var startsAt = request.StartsAt.Kind == DateTimeKind.Unspecified ? DateTime.SpecifyKind(request.StartsAt, DateTimeKind.Utc) : request.StartsAt.ToUniversalTime();
        var slots = await GetAvailableSlotsAsync(userId, LessonSchedule.LocalDate(startsAt), ct);
        var slot = slots.FirstOrDefault(s => s.StartsAt == startsAt && s.InstructorId == request.InstructorId)
                   ?? throw new ConflictException("This slot is no longer available.");

        var categoryId = enrollment.CoursePackage.LicenseCategoryId;
        var vehicle = await vehicles.Query()
            .Where(v => v.IsActive && v.LicenseCategoryId == categoryId
                        && !v.Appointments.Any(a => a.Status != AppointmentStatus.Cancelled && a.StartsAt < slot.EndsAt && a.EndsAt > slot.StartsAt))
            .OrderBy(v => v.PlateNumber).FirstOrDefaultAsync(ct);

        var appointment = new Appointment
        {
            StudentId = student.Id,
            InstructorId = slot.InstructorId,
            VehicleId = vehicle?.Id,
            StartsAt = slot.StartsAt,
            EndsAt = slot.EndsAt,
            Status = AppointmentStatus.Confirmed,
        };
        await appointments.AddAsync(appointment, ct);
        try
        {
            await unitOfWork.SaveChangesAsync(ct);
        }
        catch (DbUpdateException)
        {
            throw new ConflictException("This slot is no longer available.");
        }

        var saved = await AppointmentsQuery(student.Id).FirstAsync(a => a.Id == appointment.Id, ct);
        return ToDto(saved);
    }

    public async Task CancelAsync(Guid userId, Guid appointmentId, CancelAppointmentRequest request, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        var appointment = await appointments.Query().FirstOrDefaultAsync(a => a.Id == appointmentId && a.StudentId == student.Id, ct)
                          ?? throw new NotFoundException("Appointment", appointmentId);
        if (!Active.Contains(appointment.Status))
            throw new ConflictException("This appointment can no longer be cancelled.");
        if (appointment.StartsAt - clock.UtcNow < LessonSchedule.CancellationWindow)
            throw new ConflictException("Cancellations are only possible up to 24 hours before the lesson.");

        appointment.Status = AppointmentStatus.Cancelled;
        appointment.CancelledAt = clock.UtcNow;
        var reason = Clean(request.Reason);
        appointment.CancellationReason = reason is { Length: > 500 } ? reason[..500] : reason;
        await unitOfWork.SaveChangesAsync(ct);
    }

    // ---------- payments ----------

    public async Task<StudentPaymentsDto> GetPaymentsAsync(Guid userId, CancellationToken ct = default)
    {
        var student = await StudentAsync(userId, ct);
        var list = await payments.Query().AsNoTracking()
            .Where(p => p.StudentId == student.Id)
            .OrderByDescending(p => p.PaidAt)
            .Select(p => new PaymentDto(p.Id, p.Amount, p.PaidAt, p.Method.ToString(), p.Status.ToString(), p.Reference))
            .ToListAsync(ct);
        return new StudentPaymentsDto(await BalanceAsync(student.Id, ct), list);
    }

    // ---------- helpers ----------

    private async Task<Student> StudentAsync(Guid userId, CancellationToken ct) =>
        await students.Query().Include(s => s.User).FirstOrDefaultAsync(s => s.UserId == userId, ct)
        ?? throw new NotFoundException("Student", userId);

    private Task<Enrollment?> ActiveEnrollmentAsync(Guid studentId, CancellationToken ct) =>
        enrollments.Query().AsNoTracking()
            .Include(e => e.CoursePackage).ThenInclude(p => p.LicenseCategory)
            .Where(e => e.StudentId == studentId && e.Status == EnrollmentStatus.Active)
            .OrderByDescending(e => e.EnrolledAt)
            .FirstOrDefaultAsync(ct);

    private async Task<EnrollmentSummaryDto> SummaryAsync(Guid studentId, Enrollment e, string locale, CancellationToken ct)
    {
        var en = Locale.Normalize(locale) == Locale.English;
        var done = await lessons.Query()
            .Where(l => l.EnrollmentId == e.Id && l.IsCompleted)
            .GroupBy(l => l.Type)
            .Select(g => new { Type = g.Key, Count = g.Count() })
            .ToListAsync(ct);
        var booked = await appointments.Query()
            .CountAsync(a => a.StudentId == studentId && Active.Contains(a.Status) && a.StartsAt > clock.UtcNow, ct);
        var p = e.CoursePackage;
        var c = p.LicenseCategory;
        return new EnrollmentSummaryDto(
            e.Id, c.Code.ToString(), c.Slug, en ? c.NameEn : c.NameEl, en ? p.NameEn : p.NameEl,
            done.FirstOrDefault(x => x.Type == LessonType.Theory)?.Count ?? 0, p.TheoryLessons,
            done.FirstOrDefault(x => x.Type == LessonType.Practical)?.Count ?? 0, p.PracticalLessons,
            booked, e.EnrolledAt);
    }

    private async Task<AccountBalanceDto> BalanceAsync(Guid studentId, CancellationToken ct)
    {
        var total = await enrollments.Query().Where(e => e.StudentId == studentId && e.Status != EnrollmentStatus.Cancelled)
            .SumAsync(e => (decimal?)e.AgreedPrice, ct) ?? 0m;
        var paid = await payments.Query().Where(p => p.StudentId == studentId && p.Status == PaymentStatus.Completed)
            .SumAsync(p => (decimal?)p.Amount, ct) ?? 0m;
        return new AccountBalanceDto(total, paid, Math.Max(0, total - paid));
    }

    private IQueryable<Appointment> AppointmentsQuery(Guid studentId) =>
        appointments.Query().AsNoTracking()
            .Include(a => a.Instructor).ThenInclude(i => i.User)
            .Include(a => a.Vehicle)
            .Where(a => a.StudentId == studentId);

    private IQueryable<Lesson> LessonsQuery(Guid studentId) =>
        lessons.Query().AsNoTracking()
            .Include(l => l.Instructor).ThenInclude(i => i!.User)
            .Where(l => l.Enrollment.StudentId == studentId);

    private AppointmentDto ToDto(Appointment a) => new(
        a.Id, a.StartsAt, a.EndsAt, a.Status.ToString(),
        $"{a.Instructor.User.FirstName} {a.Instructor.User.LastName}",
        a.Vehicle is null ? null : $"{a.Vehicle.Make} {a.Vehicle.Model}",
        a.MeetingPoint,
        Active.Contains(a.Status) && a.StartsAt - clock.UtcNow >= LessonSchedule.CancellationWindow,
        a.CancellationReason);

    private static LessonDto ToDto(Lesson l) => new(
        l.Id, l.Type.ToString(), l.StartsAt, l.DurationMinutes, l.IsCompleted,
        l.Instructor is null ? null : $"{l.Instructor.User.FirstName} {l.Instructor.User.LastName}",
        l.Topic, l.InstructorNotes);

    private static StudentProfileDto ToDto(Student s) => new(
        s.User.FirstName, s.User.LastName, s.User.Email, s.User.PhoneNumber,
        s.DateOfBirth == default ? null : s.DateOfBirth,
        s.Address?.Street, s.Address?.City, s.Address?.PostalCode);

    private static string? Clean(string? v) => string.IsNullOrWhiteSpace(v) ? null : v.Trim();
}

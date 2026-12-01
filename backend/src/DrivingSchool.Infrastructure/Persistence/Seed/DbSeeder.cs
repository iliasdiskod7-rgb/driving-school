using DrivingSchool.Application.Common.Interfaces;
using DrivingSchool.Domain.Entities;
using DrivingSchool.Domain.Enums;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace DrivingSchool.Infrastructure.Persistence.Seed;

/// <summary>Idempotent development seed: licence categories AM..D, sample FAQs (el/en), initial admin.</summary>
public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, IPasswordHasher hasher, SeedSettings settings, ILogger logger, CancellationToken ct = default)
    {
        if (!await db.LicenseCategories.AnyAsync(ct))
        {
            db.LicenseCategories.AddRange(Categories());
            logger.LogInformation("Seeded licence categories");
        }

        await db.SaveChangesAsync(ct);
        await BackfillCategoryDescriptionsAsync(db, ct);

        if (!await db.CoursePackages.AnyAsync(ct))
        {
            var byCode = await db.LicenseCategories.ToDictionaryAsync(c => c.Code, ct);
            db.CoursePackages.AddRange(Packages(byCode));
            logger.LogInformation("Seeded course packages");
        }

        // Add any seed FAQ not already present (matched by language + question), so new samples appear without duplicates.
        var seedFaqs = Faqs().ToList();
        var stored = await db.Faqs.ToListAsync(ct);
        foreach (var f in stored)
        {
            // keep previously seeded rows aligned with the current sample order/category
            var match = seedFaqs.FirstOrDefault(x => x.Language == f.Language && x.Question == f.Question);
            if (match is null) continue;
            f.DisplayOrder = match.DisplayOrder;
            f.Category = match.Category;
        }
        var existing = stored.Select(f => f.Language + "|" + f.Question).ToHashSet();
        var missing = seedFaqs.Where(f => !existing.Contains(f.Language + "|" + f.Question)).ToList();
        if (missing.Count > 0)
        {
            db.Faqs.AddRange(missing);
            logger.LogInformation("Seeded {Count} FAQs", missing.Count);
        }

        if (!await db.Users.AnyAsync(u => u.Role == UserRole.Admin, ct))
        {
            if (string.IsNullOrWhiteSpace(settings.AdminPassword))
            {
                logger.LogWarning("No admin seeded: set Seed:AdminPassword (user secrets) or Seed__AdminPassword (env).");
            }
            else
            {
                db.Users.Add(new User
                {
                    Email = settings.AdminEmail.Trim().ToLowerInvariant(),
                    PasswordHash = hasher.Hash(settings.AdminPassword),
                    FirstName = "Admin",
                    LastName = "User",
                    Role = UserRole.Admin,
                });
                logger.LogInformation("Seeded admin user {Email}", settings.AdminEmail);
            }
        }

        if (!string.IsNullOrWhiteSpace(settings.DemoPassword))
        {
            await SeedDemoUsersAsync(db, hasher, settings.DemoPassword, logger, ct);
            await db.SaveChangesAsync(ct);
            await SeedDemoJourneyAsync(db, logger, ct);
        }

        await db.SaveChangesAsync(ct);
    }

    /// <summary>Dev-only demo accounts to exercise the student and instructor areas.</summary>
    private static async Task SeedDemoUsersAsync(AppDbContext db, IPasswordHasher hasher, string password, ILogger logger, CancellationToken ct)
    {
        const string studentEmail = "student@drivingschool.local";
        const string instructorEmail = "instructor@drivingschool.local";

        if (!await db.Users.AnyAsync(u => u.Email == studentEmail, ct))
        {
            db.Users.Add(new User
            {
                Email = studentEmail, PasswordHash = hasher.Hash(password), FirstName = "Μαρία", LastName = "Demo",
                Role = UserRole.Student, Student = new Student { DateOfBirth = new DateOnly(2007, 5, 12) },
            });
            logger.LogInformation("Seeded demo student {Email}", studentEmail);
        }
        if (!await db.Users.AnyAsync(u => u.Email == instructorEmail, ct))
        {
            db.Users.Add(new User
            {
                Email = instructorEmail, PasswordHash = hasher.Hash(password), FirstName = "Γιάννης", LastName = "Demo",
                Role = UserRole.Instructor,
                Instructor = new Instructor { InstructorLicenseNumber = "DEMO-001", HireDate = new DateOnly(2015, 3, 1) },
            });
            logger.LogInformation("Seeded demo instructor {Email}", instructorEmail);
        }
    }

    /// <summary>Dev-only: gives the demo student a realistic journey (B "Complete" package, completed theory/practical
    /// lessons with instructor notes, two upcoming bookings, two payments) so the student area has data to show.</summary>
    private static async Task SeedDemoJourneyAsync(AppDbContext db, ILogger logger, CancellationToken ct)
    {
        var student = await db.Students.Include(s => s.User).FirstOrDefaultAsync(s => s.User.Email == "student@drivingschool.local", ct);
        var instructor = await db.Instructors.Include(i => i.User).Include(i => i.QualifiedCategories)
            .FirstOrDefaultAsync(i => i.User.Email == "instructor@drivingschool.local", ct);
        if (student is null || instructor is null || await db.Enrollments.AnyAsync(e => e.StudentId == student.Id, ct)) return;

        var categoryB = await db.LicenseCategories.FirstAsync(c => c.Code == LicenseCategoryCode.B, ct);
        var package = await db.CoursePackages.Where(p => p.LicenseCategoryId == categoryB.Id).OrderBy(p => p.DisplayOrder).Skip(1).FirstOrDefaultAsync(ct)
                      ?? await db.CoursePackages.FirstAsync(p => p.LicenseCategoryId == categoryB.Id, ct);

        if (instructor.QualifiedCategories.All(c => c.Id != categoryB.Id)) instructor.QualifiedCategories.Add(categoryB);

        var vehicle = await db.Vehicles.FirstOrDefaultAsync(v => v.LicenseCategoryId == categoryB.Id, ct);
        if (vehicle is null)
        {
            vehicle = new Vehicle { PlateNumber = "ΙΚΑ-1024", Make = "Toyota", Model = "Yaris", Year = 2024, Transmission = TransmissionType.Manual, LicenseCategoryId = categoryB.Id };
            db.Vehicles.Add(vehicle);
        }

        var today = Application.Features.StudentPortal.LessonSchedule.LocalDate(DateTime.UtcNow);
        DateTime At(int dayOffset, int hour)
        {
            var d = today.AddDays(dayOffset);
            if (d.DayOfWeek == DayOfWeek.Sunday) d = d.AddDays(dayOffset < 0 ? -1 : 1);
            return Application.Features.StudentPortal.LessonSchedule.ToUtc(d, hour);
        }

        var enrollment = new Enrollment
        {
            StudentId = student.Id, CoursePackageId = package.Id, AgreedPrice = package.Price,
            EnrolledAt = DateTime.UtcNow.AddDays(-50), Status = EnrollmentStatus.Active,
        };
        db.Enrollments.Add(enrollment);

        string[] topics = ["Σήμανση και πινακίδες", "Προτεραιότητα", "Όρια ταχύτητας", "Προσπέραση", "Στάθμευση", "Φώτα και ορατότητα", "Οδήγηση στη βροχή",
                           "Πρώτες βοήθειες", "Αυτοκινητόδρομοι", "Κυκλικοί κόμβοι", "Πεζοί και ποδηλάτες", "Αλκοόλ και κόπωση", "Οικολογική οδήγηση", "Επανάληψη"];
        for (var i = 0; i < topics.Length; i++)
            db.Lessons.Add(new Lesson { Enrollment = enrollment, InstructorId = instructor.Id, Type = LessonType.Theory, StartsAt = At(-46 + i * 2, 18), IsCompleted = true, Topic = topics[i] });

        string[] notes =
        [
            "Πρώτη επαφή με το αυτοκίνητο: ρυθμίσεις θέσης, καθρέπτες, εκκίνηση. Πολύ καλή αρχή.",
            "Αλλαγές ταχυτήτων σε ήσυχο δρόμο. Λίγο βιαστικός ο συμπλέκτης στην 1η.",
            "Στροφές και φλας. Θυμήσου τον έλεγχο του τυφλού σημείου.",
            "Οδήγηση στην πόλη με κίνηση. Καλή ψυχραιμία.",
            "Εκκίνηση σε ανηφόρα. Χρειάζεται λίγη ακόμα εξάσκηση.",
            "Κυκλικοί κόμβοι και προτεραιότητες. Πολύ σωστές αποφάσεις.",
            "Παράλληλο παρκάρισμα: 2 στις 4 προσπάθειες σωστές.",
            "Λεωφόροι και αλλαγές λωρίδας. Άψογος έλεγχος καθρεπτών.",
            "Παρκάρισμα και ελιγμοί: σημαντική βελτίωση!",
        ];
        for (var i = 0; i < notes.Length; i++)
        {
            var start = At(-27 + i * 3, 17);
            var appt = new Appointment
            {
                StudentId = student.Id, InstructorId = instructor.Id, Vehicle = vehicle,
                StartsAt = start, EndsAt = start.AddMinutes(45), Status = AppointmentStatus.Completed,
            };
            db.Appointments.Add(appt);
            db.Lessons.Add(new Lesson { Enrollment = enrollment, InstructorId = instructor.Id, Appointment = appt, Type = LessonType.Practical, StartsAt = start, IsCompleted = true, InstructorNotes = notes[i] });
        }

        foreach (var (days, hour) in new[] { (3, 17), (8, 10) })
        {
            var start = At(days, hour);
            db.Appointments.Add(new Appointment
            {
                StudentId = student.Id, InstructorId = instructor.Id, Vehicle = vehicle,
                StartsAt = start, EndsAt = start.AddMinutes(45), Status = AppointmentStatus.Confirmed,
            });
        }

        db.Payments.Add(new Payment { Enrollment = enrollment, StudentId = student.Id, Amount = 300m, PaidAt = DateTime.UtcNow.AddDays(-48), Method = PaymentMethod.Card, Reference = "POS-48211" });
        db.Payments.Add(new Payment { Enrollment = enrollment, StudentId = student.Id, Amount = 200m, PaidAt = DateTime.UtcNow.AddDays(-12), Method = PaymentMethod.Cash });

        await db.SaveChangesAsync(ct);
        logger.LogInformation("Seeded demo student journey");
    }

    private static IEnumerable<LicenseCategory> Categories()
    {
        // (code, slug, el, en, min age, theory, practical) — lesson counts are placeholders to adjust per school policy.
        (LicenseCategoryCode Code, string NameEl, string NameEn, int Age, int Theory, int Practical)[] rows =
        [
            (LicenseCategoryCode.AM, "Μοτοποδήλατο (AM)",               "Moped (AM)",                    16, 10, 8),
            (LicenseCategoryCode.A1, "Μοτοσικλέτα έως 125cc (A1)",      "Motorcycle up to 125cc (A1)",   18, 14, 12),
            (LicenseCategoryCode.A2, "Μοτοσικλέτα έως 35kW (A2)",       "Motorcycle up to 35kW (A2)",    20, 14, 12),
            (LicenseCategoryCode.A,  "Μοτοσικλέτα χωρίς περιορισμό (A)", "Unrestricted motorcycle (A)",   24, 14, 12),
            (LicenseCategoryCode.B,  "Επιβατικό αυτοκίνητο (B)",         "Car (B)",                       17, 20, 20),
            (LicenseCategoryCode.BE, "Αυτοκίνητο με ρυμουλκούμενο (BE)", "Car with trailer (BE)",         18, 4, 8),
            (LicenseCategoryCode.C,  "Φορτηγό (C)",                       "Truck (C)",                     21, 14, 14),
            (LicenseCategoryCode.CE, "Φορτηγό με ρυμουλκούμενο (CE)",    "Truck with trailer (CE)",       21, 4, 10),
            (LicenseCategoryCode.D,  "Λεωφορείο (D)",                     "Bus (D)",                       24, 14, 16),
        ];
        return rows.Select((r, i) => new LicenseCategory
        {
            Code = r.Code,
            Slug = r.Code.ToString().ToLowerInvariant(),
            NameEl = r.NameEl,
            NameEn = r.NameEn,
            DescriptionEl = Descriptions[r.Code].El,
            DescriptionEn = Descriptions[r.Code].En,
            MinimumAge = r.Age,
            RequiredTheoryLessons = r.Theory,
            RequiredPracticalLessons = r.Practical,
            DisplayOrder = i + 1,
        });
    }

    // TEMPORARY descriptions (el, en). Replace with the school's real copy via the admin panel.
    private static readonly Dictionary<LicenseCategoryCode, (string El, string En)> Descriptions = new()
    {
        [LicenseCategoryCode.AM] = ("Δίπλωμα για μοτοποδήλατα έως 50cc και μέγιστη ταχύτητα 45 km/h. Ιδανικό πρώτο βήμα για νέους οδηγούς από 16 ετών.", "Licence for mopeds up to 50cc and 45 km/h. The ideal first step for new riders from age 16."),
        [LicenseCategoryCode.A1] = ("Μοτοσικλέτες έως 125cc και 11kW. Η πιο δημοφιλής επιλογή για καθημερινές μετακινήσεις στην πόλη.", "Motorcycles up to 125cc and 11kW. The most popular choice for everyday city riding."),
        [LicenseCategoryCode.A2] = ("Μοτοσικλέτες ισχύος έως 35kW. Το ενδιάμεσο βήμα πριν από την απεριόριστη κατηγορία A.", "Motorcycles up to 35kW. The intermediate step before the unrestricted A category."),
        [LicenseCategoryCode.A] = ("Μοτοσικλέτες χωρίς περιορισμό ισχύος. Για έμπειρους αναβάτες ή μετά από δύο χρόνια με δίπλωμα A2.", "Motorcycles with no power limit. For experienced riders, or after two years holding A2."),
        [LicenseCategoryCode.B] = ("Επιβατικά αυτοκίνητα έως 3.500 kg και 8 θέσεις επιβατών. Με δυνατότητα συνοδευόμενης οδήγησης από τα 17.", "Cars up to 3,500 kg and 8 passenger seats. Accompanied driving available from age 17."),
        [LicenseCategoryCode.BE] = ("Αυτοκίνητο κατηγορίας B με ρυμουλκούμενο ή τροχόσπιτο έως 3.500 kg. Απαιτείται δίπλωμα B.", "Category B car towing a trailer or caravan up to 3,500 kg. Requires a B licence."),
        [LicenseCategoryCode.C] = ("Φορτηγά άνω των 3.500 kg. Επαγγελματικό δίπλωμα με προοπτικές εργασίας στις μεταφορές.", "Trucks over 3,500 kg. A professional licence with career prospects in transport."),
        [LicenseCategoryCode.CE] = ("Φορτηγό κατηγορίας C με ρυμουλκούμενο άνω των 750 kg. Απαιτείται δίπλωμα C.", "Category C truck with a trailer over 750 kg. Requires a C licence."),
        [LicenseCategoryCode.D] = ("Λεωφορεία για μεταφορά περισσότερων από 8 επιβατών. Επαγγελματικό δίπλωμα για αστικές και τουριστικές συγκοινωνίες.", "Buses carrying more than 8 passengers. A professional licence for city and tourist transport."),
    };

    private static async Task BackfillCategoryDescriptionsAsync(AppDbContext db, CancellationToken ct)
    {
        var empty = await db.LicenseCategories.Where(c => c.DescriptionEl == "" || c.DescriptionEn == "").ToListAsync(ct);
        foreach (var c in empty)
        {
            if (!Descriptions.TryGetValue(c.Code, out var d)) continue;
            if (c.DescriptionEl == "") c.DescriptionEl = d.El;
            if (c.DescriptionEn == "") c.DescriptionEn = d.En;
        }
    }

    // TEMPORARY prices (EUR). Replace with the school's real price list via the admin panel.
    private static IEnumerable<CoursePackage> Packages(IReadOnlyDictionary<LicenseCategoryCode, LicenseCategory> c)
    {
        CoursePackage P(LicenseCategoryCode code, int order, string el, string en, int theory, int practical, decimal price, string dEl, string dEn) => new()
        {
            LicenseCategoryId = c[code].Id, DisplayOrder = order, NameEl = el, NameEn = en,
            TheoryLessons = theory, PracticalLessons = practical, Price = price, DescriptionEl = dEl, DescriptionEn = dEn,
        };

        return
        [
            P(LicenseCategoryCode.AM, 1, "Βασικό", "Basic", 10, 8, 250m, "Όλα τα απαραίτητα μαθήματα για το AM.", "All required lessons for AM."),
            P(LicenseCategoryCode.A1, 1, "Βασικό", "Basic", 14, 12, 420m, "Θεωρία και πρακτική για μοτοσικλέτα έως 125cc.", "Theory and practice for motorcycles up to 125cc."),
            P(LicenseCategoryCode.A2, 1, "Βασικό", "Basic", 14, 12, 450m, "Θεωρία και πρακτική για μοτοσικλέτα A2.", "Theory and practice for A2 motorcycles."),
            P(LicenseCategoryCode.A, 1, "Βασικό", "Basic", 14, 12, 480m, "Θεωρία και πρακτική για μοτοσικλέτα A.", "Theory and practice for category A motorcycles."),
            P(LicenseCategoryCode.B, 1, "Βασικό", "Basic", 20, 20, 650m, "Τα απαιτούμενα μαθήματα για το δίπλωμα αυτοκινήτου.", "The required lessons for a car licence."),
            P(LicenseCategoryCode.B, 2, "Πλήρες", "Complete", 20, 25, 780m, "Επιπλέον πρακτικά μαθήματα και απεριόριστα online τεστ.", "Extra practical lessons and unlimited online tests."),
            P(LicenseCategoryCode.B, 3, "Premium", "Premium", 20, 30, 920m, "Μέγιστη προετοιμασία, εξάσκηση σε αυτόματο και χειροκίνητο.", "Maximum preparation, practice on automatic and manual."),
            P(LicenseCategoryCode.BE, 1, "Βασικό", "Basic", 4, 8, 300m, "Χειρισμός ρυμουλκούμενου και ελιγμοί.", "Trailer handling and manoeuvres."),
            P(LicenseCategoryCode.C, 1, "Βασικό", "Basic", 14, 14, 900m, "Επαγγελματική εκπαίδευση σε φορτηγό.", "Professional truck training."),
            P(LicenseCategoryCode.CE, 1, "Βασικό", "Basic", 4, 10, 600m, "Φορτηγό με ρυμουλκούμενο.", "Truck with trailer."),
            P(LicenseCategoryCode.D, 1, "Βασικό", "Basic", 14, 16, 1100m, "Επαγγελματική εκπαίδευση σε λεωφορείο.", "Professional bus training."),
        ];
    }

    // TEMPORARY sample FAQs. (category, question, answer) per language; DisplayOrder follows list order.
    private static IEnumerable<Faq> Faqs()
    {
        (string Cat, string Q, string A)[] el =
        [
            ("Γενικά", "Από ποια ηλικία μπορώ να ξεκινήσω μαθήματα για δίπλωμα αυτοκινήτου;", "Μπορείτε να ξεκινήσετε στα 17, με δυνατότητα συνοδευόμενης οδήγησης έως τα 18."),
            ("Γενικά", "Τι δικαιολογητικά χρειάζομαι για την εγγραφή;", "Ταυτότητα, ΑΦΜ, πιστοποιητικά υγείας (παθολόγου και οφθαλμιάτρου) και φωτογραφίες."),
            ("Γενικά", "Πόσο χρόνο παίρνει συνολικά η διαδικασία;", "Συνήθως 2 έως 3 μήνες, ανάλογα με τη διαθεσιμότητά σας και τις ημερομηνίες εξετάσεων."),
            ("Μαθήματα", "Μπορώ να ακυρώσω ένα πρακτικό μάθημα;", "Ναι, χωρίς χρέωση έως 24 ώρες πριν από την ώρα του ραντεβού."),
            ("Μαθήματα", "Πόσο διαρκεί κάθε μάθημα;", "Κάθε μάθημα διαρκεί 45 λεπτά. Μπορείτε να κλείσετε και διπλά μαθήματα."),
            ("Μαθήματα", "Μπορώ να μάθω σε αυτόματο αυτοκίνητο;", "Ναι, διαθέτουμε αυτοκίνητα με αυτόματο κιβώτιο. Το δίπλωμα τότε ισχύει μόνο για αυτόματα οχήματα."),
            ("Εξετάσεις", "Πώς γίνεται η εξέταση θεωρίας;", "Ηλεκτρονικά, με ερωτήσεις πολλαπλής επιλογής. Μέσα από την πλατφόρμα μας εξασκείστε σε πραγματικές ερωτήσεις."),
            ("Εξετάσεις", "Τι γίνεται αν δεν περάσω την πρακτική εξέταση;", "Συνεχίζετε με επιπλέον μαθήματα στα αδύναμα σημεία και δηλώνουμε νέα ημερομηνία εξέτασης."),
            ("Εξετάσεις", "Μπορώ να χρησιμοποιήσω το αυτοκίνητο της σχολής στις εξετάσεις;", "Ναι, η εξέταση γίνεται με το όχημα της σχολής που χρησιμοποιήσατε στα μαθήματα."),
            ("Πληρωμές", "Υπάρχει δυνατότητα πληρωμής σε δόσεις;", "Ναι, τα περισσότερα πακέτα εξοφλούνται σε δόσεις χωρίς επιπλέον χρέωση."),
            ("Πληρωμές", "Τι περιλαμβάνει η τιμή του πακέτου;", "Τα μαθήματα θεωρίας και πρακτικής του πακέτου. Τα παράβολα των εξετάσεων πληρώνονται χωριστά."),
            ("Πληρωμές", "Ποιους τρόπους πληρωμής δέχεστε;", "Μετρητά, κάρτα και τραπεζική μεταφορά."),
        ];
        (string Cat, string Q, string A)[] en =
        [
            ("General", "From what age can I start car driving lessons?", "You can start at 17, with accompanied driving until 18."),
            ("General", "Which documents do I need to enrol?", "ID card, tax number, medical certificates (GP and ophthalmologist) and photos."),
            ("General", "How long does the whole process take?", "Usually 2 to 3 months, depending on your availability and exam dates."),
            ("Lessons", "Can I cancel a practical lesson?", "Yes, free of charge up to 24 hours before the appointment."),
            ("Lessons", "How long is each lesson?", "Each lesson lasts 45 minutes. You can also book double lessons."),
            ("Lessons", "Can I learn in an automatic car?", "Yes, we have automatic cars. The licence is then valid for automatic vehicles only."),
            ("Exams", "How does the theory exam work?", "It is computer-based multiple choice. Our platform lets you practise real exam questions."),
            ("Exams", "What if I fail the practical exam?", "You take extra lessons on your weak points and we book a new exam date."),
            ("Exams", "Can I use the school's car for the exam?", "Yes, the exam is taken in the same school vehicle you trained in."),
            ("Payments", "Can I pay in instalments?", "Yes, most packages can be paid in instalments at no extra cost."),
            ("Payments", "What does the package price include?", "The package's theory and practical lessons. Exam fees are paid separately."),
            ("Payments", "Which payment methods do you accept?", "Cash, card and bank transfer."),
        ];
        return el.Select((x, i) => new Faq { Language = "el", Category = x.Cat, Question = x.Q, Answer = x.A, DisplayOrder = i + 1 })
            .Concat(en.Select((x, i) => new Faq { Language = "en", Category = x.Cat, Question = x.Q, Answer = x.A, DisplayOrder = i + 1 }));
    }
}

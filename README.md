# Driving School: Monorepo

Ιστοσελίδα σχολής οδηγών με δημόσιο site, περιοχή μαθητή, περιοχή εκπαιδευτή και admin panel.

| Μέρος     | Τεχνολογία                                                     |
|-----------|----------------------------------------------------------------|
| Frontend  | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, next-intl |
| Backend   | ASP.NET Core Web API (.NET 10 LTS), Clean Architecture          |
| Βάση      | SQL Server 2022 + Entity Framework Core 10                      |
| Auth      | JWT access token (15') + rotating refresh token (httpOnly cookie) |
| Ρόλοι     | `Admin`, `Instructor`, `Student`                                |
| Dev infra | Docker Compose (db, api, web, mailpit)                          |

## Δομή

```
.
├── docker-compose.yml        # db + api + web + mailpit
├── .env.example              # μεταβλητές για το compose (αντιγραφή σε .env)
├── backend/
│   ├── DrivingSchool.sln
│   ├── Directory.Build.props # κοινές ρυθμίσεις (net10.0, nullable)
│   ├── Dockerfile
│   ├── src/
│   │   ├── DrivingSchool.Domain/          # Entities, Enums, ValueObjects, Common/BaseEntity
│   │   ├── DrivingSchool.Application/     # Features/<Feature>/ (DTOs, validators, I*Service), Common/Interfaces
│   │   ├── DrivingSchool.Infrastructure/  # Persistence (DbContext, Configurations, Migrations, Seed), Repositories, Identity (JWT), Email
│   │   └── DrivingSchool.Api/             # Program.cs, Controllers, Middleware, Authorization, appsettings*.json
│   └── tests/
│       ├── DrivingSchool.UnitTests/
│       └── DrivingSchool.IntegrationTests/  # WebApplicationFactory + Testcontainers (SQL Server)
└── frontend/
    ├── app/
    │   ├── globals.css
    │   └── [locale]/                 # el (χωρίς prefix) / en (/en/...)
    │       ├── layout.tsx
    │       ├── (public)/             # αρχική, about, contact, licenses/[category], pricing, blog/[slug], faq, pre-registration
    │       ├── (auth)/               # login, register, forgot-password, reset-password
    │       ├── (student)/student/    # profile, progress, appointments(/new), theory-tests, payments
    │       ├── (instructor)/instructor/  # ημερήσιο πρόγραμμα, lessons/[lessonId] (σημειώσεις)
    │       └── (admin)/admin/        # students, instructors, vehicles, categories, packages, appointments, posts, faqs, messages, theory-tests
    ├── components/{ui,layout,features}/
    ├── lib/{api,auth,utils}/
    ├── types/                        # αντιστοιχούν στα DTOs του backend
    ├── hooks/  services/  public/
    ├── i18n/{routing,request,navigation}.ts
    ├── messages/{el,en}.json
    └── proxy.ts                      # locale routing (Next 16 "middleware")
```

## Προαπαιτούμενα

- .NET SDK 10.x, Node.js ≥ 20.9 (προτείνεται 22 LTS), Docker Desktop
- Εργαλείο EF: `dotnet tool install --global dotnet-ef`

## Εκκίνηση με Docker (όλο το stack)

```bash
cp .env.example .env          # συμπλήρωσε MSSQL_SA_PASSWORD και JWT_SIGNING_KEY
docker compose up --build
```

| Υπηρεσία  | URL                              |
|-----------|----------------------------------|
| Frontend  | http://localhost:3000            |
| API       | http://localhost:5080/swagger (για dev· ο browser χρησιμοποιεί το `/api` του Next) |
| Mailpit   | http://localhost:8025            |
| SQL Server| localhost,1433 (user `sa`)       |
| Health    | http://localhost:5080/health (200 = API + βάση OK, 503 = η βάση δεν είναι διαθέσιμη, απαντά σε ≤5s) |

Οι θύρες στο host είναι οι προεπιλεγμένες και αλλάζουν από το `.env` (`DB_HOST_PORT`, `API_HOST_PORT`, `WEB_HOST_PORT`, `MAILPIT_UI_PORT`, `MAILPIT_SMTP_PORT`) όταν τις χρησιμοποιεί ήδη άλλο project. Το CORS origin και το `NEXT_PUBLIC_API_URL` προσαρμόζονται αυτόματα.

## Τοπική ανάπτυξη (χωρίς Docker για api/web)

**1. Βάση** (μόνο το container της SQL Server και του Mailpit):

```bash
docker compose up -d db mailpit
```

**2. Backend:** τα secrets μπαίνουν με user-secrets και δεν αποθηκεύονται στο repo:

```bash
cd backend/src/DrivingSchool.Api
dotnet user-secrets set "ConnectionStrings:Default" "Server=localhost,1433;Database=DrivingSchool;User Id=sa;Password=<SA_PASSWORD>;TrustServerCertificate=True"
dotnet user-secrets set "Jwt:SigningKey" "$(openssl rand -base64 48)"
dotnet user-secrets set "Seed:AdminPassword" "<κωδικός admin>"   # ο seeder δημιουργεί τον admin@drivingschool.local

cd ../..                                   # backend/
dotnet restore
dotnet run --project src/DrivingSchool.Api # εφαρμόζει migrations + seed στο Development, http://localhost:5080/swagger
dotnet test
```

**3. Frontend:**

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev                                # http://localhost:3000 (el), /en για αγγλικά
```

## Migrations

Στο Development το API εφαρμόζει αυτόματα τα εκκρεμή migrations και κάνει seed (9 κατηγορίες, FAQ, admin) κατά την εκκίνηση. Ο seeder είναι idempotent. Νέο migration μετά από αλλαγή στο model:

```bash
cd backend
dotnet ef migrations add <Name> -p src/DrivingSchool.Infrastructure -s src/DrivingSchool.Infrastructure -o Persistence/Migrations
```

Το `dotnet ef` χρησιμοποιεί το `DesignTimeDbContextFactory`, οπότε δεν χρειάζεται JWT secrets. Για `dotnet ef database update` εκτός Docker όρισε πρώτα `DS_MIGRATIONS_CONNECTION`. Σε production τα migrations εφαρμόζονται ρητά (migration bundle / CI), ποτέ κατά την εκκίνηση.

## Authentication

- **Ρόλοι:** `Admin`, `Instructor`, `Student`. Η εγγραφή από το site δημιουργεί μόνο μαθητές· εκπαιδευτές και admins δημιουργούνται από admin.
- **Tokens σε cookies:** access JWT (15 λεπτά) και refresh token (7 ημέρες) σε cookies `httpOnly` + `SameSite=Lax` (`ds_access`, `ds_refresh`). Δεν εμφανίζονται ποτέ σε JSON ή JavaScript.
- **Ίδιο origin:** ο Next.js κάνει proxy στα `/api/*` προς το API (`next.config.ts` → rewrites), οπότε ο browser δεν μιλά απευθείας με το API.
- **Refresh με rotation:** κάθε refresh εκδίδει νέο token. Αν ξαναχρησιμοποιηθεί παλιό (πιθανή κλοπή), ακυρώνονται όλες οι συνεδρίες του χρήστη.
- **Φύλαξη σελίδων:**
  - Το `proxy.ts` ανανεώνει αθόρυβα το access token και ανακατευθύνει ανά ρόλο.
  - Τα layouts των περιοχών επαληθεύουν τον χρήστη στον server μέσω `GET /api/auth/me`.
  - Ο τελικός έλεγχος γίνεται πάντα στο API (`[Authorize(Policy = ...)]`).
- **Επαναφορά κωδικού:** σύνδεσμος μίας χρήσης, ισχύει 1 ώρα. Στο dev τα emails φαίνονται στο Mailpit (http://localhost:8025).
- **Rate limit:** login, εγγραφή και reset έχουν όριο 10/λεπτό ανά IP· οι φόρμες επικοινωνίας 5/λεπτό.

**Demo λογαριασμοί (μόνο dev):** αν οριστεί `SEED_DEMO_PASSWORD` στο `.env`, δημιουργούνται οι `student@drivingschool.local` και `instructor@drivingschool.local` με αυτόν τον κωδικό. Ο admin είναι ο `admin@drivingschool.local` με κωδικό το `SEED_ADMIN_PASSWORD`.

**Παραγωγή (client IP):** το API εμπιστεύεται το `X-Forwarded-For` **μόνο** από τον proxy του Next.js (`ForwardedHeaders:KnownProxies`, σταθερή IP στο compose). Ο reverse proxy μπροστά από το site (nginx, Caddy, load balancer) πρέπει να **ορίζει** αυτό το header με την πραγματική IP του χρήστη και να μην περνά όποια τιμή στέλνει ο client. Αλλιώς τα όρια ανά IP μπορούν να παρακαμφθούν. Επίσης το API **δεν** πρέπει να εκτίθεται δημόσια· μόνο το Next.js.

## Σημειώσεις

- **CORS:** επιτρέπονται τα origins του `Cors:AllowedOrigins` (στο Development: `http://localhost:3000`) με credentials, ώστε να περνάει το refresh cookie.
- **Secrets:** το `appsettings.json` έχει κενές τιμές. Συμπληρώνονται μέσω user-secrets (τοπικά) ή env vars (`Jwt__SigningKey`, `ConnectionStrings__Default`) στο Docker.
- **i18n:** η προεπιλογή είναι `el`. Τα κείμενα του UI βρίσκονται στο `messages/*.json` και το backend δέχεται `Accept-Language`. Το περιεχόμενο (blog, FAQ) αποθηκεύεται ανά γλώσσα.
- **Apple Silicon:** η SQL Server τρέχει ως `linux/amd64` μέσω Rosetta. Στο Docker Desktop ενεργοποίησε την επιλογή «Use Rosetta for x86/amd64 emulation».

// TEMPORARY blog posts until the BlogPosts API is implemented. Same shape the API DTO will expose.
export type PostIcon = "exam" | "rain" | "moto" | "news";
type L = { el: string; en: string };

export interface BlogPostContent {
  slug: string;
  date: string;
  readingMinutes: number;
  icon: PostIcon;
  gradient: string;
  category: L;
  title: L;
  excerpt: L;
  body: { el: string[]; en: string[] };
}

export const posts: BlogPostContent[] = [
  {
    slug: "10-tips-practical-exam",
    date: "2026-11-18",
    readingMinutes: 5,
    icon: "exam",
    gradient: "from-brand-500 to-brand-800",
    category: { el: "Εξετάσεις", en: "Exams" },
    title: { el: "10 συμβουλές για να περάσεις την πρακτική εξέταση", en: "10 tips to pass your practical exam" },
    excerpt: {
      el: "Από τον έλεγχο των καθρεφτών μέχρι το παρκάρισμα: ό,τι προσέχουν οι εξεταστές και πώς να μείνεις ψύχραιμος.",
      en: "From mirror checks to parking: what examiners look for and how to stay calm.",
    },
    body: {
      el: [
        "Η πρακτική εξέταση είναι το τελευταίο βήμα πριν από το δίπλωμα, και το άγχος είναι φυσιολογικό. Με σωστή προετοιμασία όμως, γίνεται απλώς άλλη μια διαδρομή.",
        "Ρύθμισε κάθισμα, καθρέφτες και ζώνη πριν βάλεις μπροστά. Οι εξεταστές προσέχουν από το πρώτο λεπτό αν ελέγχεις το περιβάλλον σου.",
        "Κοίτα συχνά τους καθρέφτες και δείχνε καθαρά τις προθέσεις σου με το φλας. Η προβλεψιμότητα είναι το μισό της ασφαλούς οδήγησης.",
        "Μην βιάζεσαι στους ελιγμούς. Ένα αργό αλλά σωστό παρκάρισμα μετράει πολύ περισσότερο από ένα γρήγορο και στραβό.",
        "Και κάτι τελευταίο: αν κάνεις ένα μικρό λάθος, συνέχισε ήρεμα. Δεν κόβεσαι για κάθε λάθος, αλλά για επικίνδυνη οδήγηση.",
      ],
      en: [
        "The practical exam is the last step before your licence, and nerves are normal. With the right preparation, it's just another drive.",
        "Adjust your seat, mirrors and seatbelt before starting the engine. Examiners notice from minute one whether you check your surroundings.",
        "Check your mirrors often and signal your intentions clearly. Being predictable is half of driving safely.",
        "Don't rush manoeuvres. A slow but correct park counts far more than a fast and crooked one.",
        "One last thing: if you make a small mistake, carry on calmly. You don't fail for every slip, only for unsafe driving.",
      ],
    },
  },
  {
    slug: "driving-in-the-rain",
    date: "2026-11-04",
    readingMinutes: 4,
    icon: "rain",
    gradient: "from-sky-500 to-indigo-700",
    category: { el: "Ασφάλεια", en: "Safety" },
    title: { el: "Οδήγηση στη βροχή: τι αλλάζει", en: "Driving in the rain: what changes" },
    excerpt: {
      el: "Μεγαλύτερες αποστάσεις, χαμηλότερη ταχύτητα και τι να κάνεις αν το αυτοκίνητο γλιστρήσει.",
      en: "Longer distances, lower speed and what to do if the car starts to slide.",
    },
    body: {
      el: [
        "Με βρεγμένο οδόστρωμα, η απόσταση φρεναρίσματος μπορεί να διπλασιαστεί. Κράτα τουλάχιστον διπλάσια απόσταση από το μπροστινό όχημα.",
        "Άναψε τα φώτα διασταύρωσης ακόμη και τη μέρα, ώστε να σε βλέπουν οι άλλοι οδηγοί.",
        "Αν νιώσεις ότι το αυτοκίνητο γλιστράει, μην πατήσεις απότομα φρένο. Άφησε το γκάζι και κράτα το τιμόνι προς την κατεύθυνση που θέλεις να πας.",
      ],
      en: [
        "On a wet road your braking distance can double. Keep at least twice the usual gap to the vehicle ahead.",
        "Turn on dipped headlights even during the day so other drivers can see you.",
        "If you feel the car sliding, don't brake hard. Ease off the accelerator and steer where you want to go.",
      ],
    },
  },
  {
    slug: "a1-or-a2-which-motorcycle-licence",
    date: "2026-10-20",
    readingMinutes: 6,
    icon: "moto",
    gradient: "from-accent-400 to-orange-600",
    category: { el: "Διπλώματα", en: "Licences" },
    title: { el: "A1 ή A2; Ποιο δίπλωμα μοτοσικλέτας σου ταιριάζει", en: "A1 or A2? Which motorcycle licence suits you" },
    excerpt: {
      el: "Ηλικία, ισχύς μηχανής και επόμενα βήματα: ένας απλός οδηγός για να διαλέξεις σωστά.",
      en: "Age, engine power and next steps: a simple guide to choosing well.",
    },
    body: {
      el: [
        "Το A1 καλύπτει μοτοσικλέτες έως 125cc και είναι ιδανικό για την πόλη. Μπορείς να το πάρεις από τα 18.",
        "Το A2 επιτρέπει μοτοσικλέτες έως 35kW, δηλαδή τις περισσότερες μεσαίου κυβισμού. Η ελάχιστη ηλικία είναι τα 20.",
        "Αν σκοπεύεις να οδηγήσεις μεγάλες μοτοσικλέτες στο μέλλον, το A2 είναι το φυσικό βήμα πριν από την κατηγορία A.",
      ],
      en: [
        "A1 covers motorcycles up to 125cc and is ideal for the city. You can get it from age 18.",
        "A2 allows motorcycles up to 35kW, which covers most mid-size bikes. The minimum age is 20.",
        "If you plan to ride big motorcycles in the future, A2 is the natural step before category A.",
      ],
    },
  },
  {
    slug: "new-online-theory-platform",
    date: "2026-10-02",
    readingMinutes: 3,
    icon: "news",
    gradient: "from-emerald-500 to-teal-700",
    category: { el: "Νέα σχολής", en: "School news" },
    title: { el: "Νέα πλατφόρμα για τεστ θεωρίας", en: "New online theory test platform" },
    excerpt: {
      el: "Εξασκήσου σε πραγματικές ερωτήσεις εξετάσεων από το κινητό σου, με άμεση διόρθωση και επεξηγήσεις.",
      en: "Practise real exam questions on your phone, with instant feedback and explanations.",
    },
    body: {
      el: [
        "Από αυτόν τον μήνα, όλοι οι μαθητές μας έχουν πρόσβαση σε νέα πλατφόρμα τεστ θεωρίας.",
        "Τα τεστ ακολουθούν τη μορφή της πραγματικής εξέτασης, με χρονόμετρο και επεξήγηση για κάθε λάθος απάντηση.",
        "Η πρόοδός σου αποθηκεύεται και ο εκπαιδευτής σου βλέπει σε ποιες ενότητες χρειάζεσαι περισσότερη εξάσκηση.",
      ],
      en: [
        "Starting this month, all our students have access to a new theory test platform.",
        "The tests follow the real exam format, with a timer and an explanation for every wrong answer.",
        "Your progress is saved, and your instructor can see which topics need more practice.",
      ],
    },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

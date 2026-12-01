// Central catalogue of site photos. Each entry is a "slot": to replace a photo, overwrite the file at `src`
// (same name, same folder) with the client's image — no code changes needed. See public/images/site/README.md.
// Current files are TEMPORARY CC0 / public-domain stock photos (credits below, attribution not required).

export interface SiteImage {
  src: string;
  alt: { el: string; en: string };
  /** Recommended minimum size of the replacement photo. */
  recommended: string;
  credit?: { author?: string; source: string; url: string; license: "CC0" | "Public Domain" };
}

export const siteImages = {
  homeHero: {
    src: "/images/site/home-hero.jpg",
    alt: { el: "Αυτοκινητόδρομος τη νύχτα με ίχνη φωτός από αυτοκίνητα", en: "Highway at night with car light trails" },
    recommended: "2400×1600, landscape, dark/night mood",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3286153/free-photo-image-traffic-urban-road-light", license: "CC0" },
  },
  homePhilosophy: {
    src: "/images/site/home-philosophy.jpg",
    alt: { el: "Χέρια οδηγού στο τιμόνι", en: "A driver's hands on the steering wheel" },
    recommended: "1600×2000, portrait (cropped 4:5)",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3286414/free-photo-image-car-steering-wheel-people-driving", license: "CC0" },
  },
  licensesMoto: {
    src: "/images/site/licenses-moto.jpg",
    alt: { el: "Μοτοσικλέτα σε επαρχιακό δρόμο", en: "A motorcycle on a country road" },
    recommended: "1600×2000, portrait (cropped 4:5)",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/6021522/photo-image-public-domain-free", license: "CC0" },
  },
  licensesCar: {
    src: "/images/site/licenses-car.jpg",
    alt: { el: "Αυτοκίνητο σε δρόμο το σούρουπο", en: "A car on the road at dusk" },
    recommended: "1600×2000, portrait (cropped 4:5)",
    credit: { author: "Caio Resende", source: "StockSnap", url: "https://stocksnap.io/photo/car-driving-B5SGRP8EU7", license: "CC0" },
  },
  licensesPro: {
    src: "/images/site/licenses-pro.jpg",
    alt: { el: "Φορτηγό σε δρόμο τη νύχτα", en: "A truck on the road at night" },
    recommended: "1600×2000, portrait (cropped 4:5)",
    credit: { author: "Seb Creativo", source: "StockSnap", url: "https://stocksnap.io/photo/truck-transportation-L05LPK1M02", license: "CC0" },
  },
  pillarInstructors: {
    src: "/images/site/pillar-instructors.jpg",
    alt: { el: "Θέα από τη θέση του οδηγού κατά τη διάρκεια μαθήματος", en: "View from the driver's seat during a lesson" },
    recommended: "1600×1200, landscape (cropped 4:3)",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3305718/free-photo-image-people-driving-phone", license: "CC0" },
  },
  pillarFleet: {
    src: "/images/site/pillar-fleet.jpg",
    alt: { el: "Φανάρι σύγχρονου αυτοκινήτου", en: "Headlight of a modern car" },
    recommended: "1600×1200, landscape (cropped 4:3)",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/6040112/car-headlight-free-public-domain-cc0-photo", license: "CC0" },
  },
  pillarMethod: {
    src: "/images/site/pillar-method.jpg",
    alt: { el: "Μαθητής κάνει τεστ θεωρίας στο κινητό", en: "A student taking a theory test on a phone" },
    recommended: "1600×1200, landscape (cropped 4:3)",
    credit: { author: "Adrianna Calvo", source: "StockSnap", url: "https://stocksnap.io/photo/iphone-smartphone-ODN23L0AC9", license: "CC0" },
  },
  licensesHero: {
    src: "/images/site/licenses-hero.jpg",
    alt: { el: "Ορεινό τοπίο στο ηλιοβασίλεμα", en: "Mountain landscape at sunset" },
    recommended: "2400×1600, landscape, moody light",
    credit: { author: "Hoach Le Dinh", source: "StockSnap", url: "https://stocksnap.io/photo/nature-landscape-O4DWC2WG2U", license: "CC0" },
  },
  pricingHero: {
    src: "/images/site/pricing-hero.jpg",
    alt: { el: "Δερμάτινο εσωτερικό κλασικού αυτοκινήτου", en: "Leather interior of a classic car" },
    recommended: "2400×1600, landscape, dark/warm tones",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3296005/free-photo-image-leather-car-vintage-electronics", license: "CC0" },
  },
  aboutHero: {
    src: "/images/site/about-hero.jpg",
    alt: { el: "Αυτοκινητόδρομος σε στροφή στο ηλιοβασίλεμα", en: "A curving highway at sunset" },
    recommended: "2400×1600, landscape, warm light",
    credit: { author: "National Park Service", source: "rawpixel", url: "https://www.rawpixel.com/image/4026744/photo-image-background-light-nature", license: "Public Domain" },
  },
  aboutStory: {
    src: "/images/site/about-story.jpg",
    alt: { el: "Τιμόνι και ταμπλό κλασικού αυτοκινήτου", en: "Steering wheel and dashboard of a classic car" },
    recommended: "1600×2000, portrait (cropped 4:5) — ideally a photo of the school, e.g. its first car",
    credit: { author: "Travis Soule", source: "StockSnap", url: "https://stocksnap.io/photo/vintage-car-AKPAPNFLEL", license: "CC0" },
  },
  aboutFleet: {
    src: "/images/site/about-fleet.jpg",
    alt: { el: "Αυτοκίνητα σταθμευμένα σε σειρά, από ψηλά", en: "Cars parked in rows, seen from above" },
    recommended: "2400×1200, wide landscape — ideally the school's own fleet",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5921364/photo-image-public-domain-free-cars", license: "CC0" },
  },
  blogHero: {
    src: "/images/site/blog-hero.jpg",
    alt: { el: "Εφημερίδα και φλιτζάνι καφέ", en: "A newspaper and a cup of coffee" },
    recommended: "2400×1600, landscape",
    credit: { author: "Markus Spiske", source: "rawpixel", url: "https://www.rawpixel.com/image/432148/free-photo-image-newspaper-news-awake", license: "CC0" },
  },
  blogExamTips: {
    src: "/images/site/blog-10-tips-practical-exam.jpg",
    alt: { el: "Ορεινός δρόμος που αντανακλάται στον καθρέφτη του αυτοκινήτου", en: "A mountain road reflected in a car's side mirror" },
    recommended: "2000×1300, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3283907/free-photo-image-car-automobile-driving", license: "CC0" },
  },
  blogRain: {
    src: "/images/site/blog-driving-in-the-rain.jpg",
    alt: { el: "Βροχή στο παρμπρίζ, από τη θέση του οδηγού", en: "Rain on the windscreen, seen from the driver's seat" },
    recommended: "2000×1300, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3303016/free-photo-image-aircraft-airplane-auto", license: "CC0" },
  },
  blogMotorcycle: {
    src: "/images/site/blog-a1-or-a2-which-motorcycle-licence.jpg",
    alt: { el: "Μοτοσικλετιστής σε επαρχιακό δρόμο", en: "A motorcyclist on a country road" },
    recommended: "2000×1300, landscape",
    credit: { author: "Abigail Keenan", source: "StockSnap", url: "https://stocksnap.io/photo/motorcycle-motorbike-UCBX1MHVZ0", license: "CC0" },
  },
  blogPlatform: {
    src: "/images/site/blog-new-online-theory-platform.jpg",
    alt: { el: "Laptop και κινητό σε ξύλινο γραφείο", en: "A laptop and a phone on a wooden desk" },
    recommended: "2000×1300, landscape",
    credit: { author: "Stanley Dai", source: "StockSnap", url: "https://stocksnap.io/photo/laptop-apple-BUFBDV2NQW", license: "CC0" },
  },
  faqHero: {
    src: "/images/site/faq-hero.jpg",
    alt: { el: "Θολά φώτα πόλης τη νύχτα", en: "Blurred city lights at night" },
    recommended: "2400×1600, landscape, calm/abstract",
    credit: { author: "FOCA Stock", source: "StockSnap", url: "https://stocksnap.io/photo/city-lights-M7NJY0QZ5W", license: "CC0" },
  },
  contactHero: {
    src: "/images/site/contact-hero.jpg",
    alt: { el: "Η Ακρόπολη τη νύχτα", en: "The Acropolis at night" },
    recommended: "2400×1600, landscape — ideally the school's building or neighbourhood",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/6028757/photo-image-public-domain-nature-free", license: "CC0" },
  },
  preregistrationHero: {
    src: "/images/site/preregistration-hero.jpg",
    alt: { el: "Παράδοση κλειδιών αυτοκινήτου", en: "Handing over car keys" },
    recommended: "2400×1600, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5916228/giving-car-keys-free-public-domain-cc0-photo", license: "CC0" },
  },
  licenseAm: {
    src: "/images/site/license-am.jpg",
    alt: { el: "Σκούτερ σταθμευμένο σε πλακόστρωτο δρόμο", en: "A scooter parked on a cobbled street" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3337513/free-photo-image-vespa-street-jar", license: "CC0" },
  },
  licenseA1: {
    src: "/images/site/license-a1.jpg",
    alt: { el: "Ελαφριά μοτοσικλέτα στο ηλιοβασίλεμα", en: "A light motorcycle at sunset" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5969256/photo-image-public-domain-pink-sea", license: "CC0" },
  },
  licenseA2: {
    src: "/images/site/license-a2.jpg",
    alt: { el: "Μαύρη μοτοσικλέτα κάτω από φοίνικες", en: "A black motorcycle under palm trees" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/3291368/free-photo-image-architecture-motorcycle-apparel", license: "CC0" },
  },
  licenseA: {
    src: "/images/site/license-a.jpg",
    alt: { el: "Μεγάλη μοτοσικλέτα στο ηλιοβασίλεμα", en: "A large motorcycle at sunset" },
    recommended: "1600×1100, landscape",
    credit: { author: "Mohammad reza bahmanyar", source: "StockSnap", url: "https://stocksnap.io/photo/motorbike-sunset-F1BPG52QBF", license: "CC0" },
  },
  licenseB: {
    src: "/images/site/license-b.jpg",
    alt: { el: "Αυτοκίνητο στο σούρουπο", en: "A car at dusk" },
    recommended: "1600×1100, landscape",
    credit: { author: "Ilya Mazurkevich", source: "StockSnap", url: "https://stocksnap.io/photo/sunset-dusk-104BTS9FZE", license: "CC0" },
  },
  licenseBe: {
    src: "/images/site/license-be.jpg",
    alt: { el: "Αυτοκίνητο με τροχόσπιτο σε ορεινό δρόμο", en: "A car towing a caravan on a mountain road" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5927593/photo-image-background-public-domain-nature", license: "CC0" },
  },
  licenseC: {
    src: "/images/site/license-c.jpg",
    alt: { el: "Φορτηγό σε ανοιχτό δρόμο", en: "A truck on an open road" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5907543/photo-image-background-public-domain-free", license: "CC0" },
  },
  licenseCe: {
    src: "/images/site/license-ce.jpg",
    alt: { el: "Νταλίκα σε κίνηση τη νύχτα", en: "An articulated truck moving at night" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/5908755/image-cloud-light-public-domain", license: "CC0" },
  },
  licenseD: {
    src: "/images/site/license-d.jpg",
    alt: { el: "Τουριστικό λεωφορείο", en: "A touring coach" },
    recommended: "1600×1100, landscape",
    credit: { source: "rawpixel", url: "https://www.rawpixel.com/image/11101954/white-tour-bus-kent-life", license: "CC0" },
  },
} satisfies Record<string, SiteImage>;

export type SiteImageKey = keyof typeof siteImages;

/** Photo slot for a licence category slug (am, a1, …, d); falls back to the car photo. */
export function licenseImageKey(slug: string): SiteImageKey {
  const map: Record<string, SiteImageKey> = {
    am: "licenseAm", a1: "licenseA1", a2: "licenseA2", a: "licenseA", b: "licenseB",
    be: "licenseBe", c: "licenseC", ce: "licenseCe", d: "licenseD",
  };
  return map[slug] ?? "licenseB";
}

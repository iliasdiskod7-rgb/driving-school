// TEMPORARY site data (contact details, stats). Replace with the school's real information.
export const site = {
  phone: "210 000 0000",
  phoneHref: "tel:+302100000000",
  email: "info@example.com",
  // TEMPORARY address, matches the temporary map point below (no street number on purpose).
  address: { el: "Λεωφ. Βασιλίσσης Σοφίας, Αθήνα 115 28", en: "Vasilissis Sofias Ave, Athens 115 28" },
  hours: { el: "Δευ–Παρ 09:00–21:00 · Σάβ 09:00–14:00", en: "Mon–Fri 09:00–21:00 · Sat 09:00–14:00" },
  stats: { years: 25, students: 5000, passRate: 94, instructors: 12 },
  // TEMPORARY map point (central Athens, Vas. Sofias Ave). Replace with the school's real coordinates:
  // right-click the spot in Google Maps → the first menu item copies "lat, lng".
  map: { lat: 37.9762, lng: 23.7465, zoom: 16 },
} as const;

/** Google Maps URLs for the school's map point (no API key needed). */
export const mapUrls = {
  embed: (locale: string) =>
    `https://maps.google.com/maps?q=${site.map.lat},${site.map.lng}&z=${site.map.zoom}&hl=${locale === "en" ? "en" : "el"}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${site.map.lat},${site.map.lng}`,
};

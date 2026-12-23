/** Public contact email (About + Privacy pages). */
export const CONTACT_EMAIL = "pravage.contact@gmail.com";

/**
 * Our own social accounts: linked in the footer and on /about, and listed as `sameAs` in the Organization JSON-LD so
 * search engines tie them to prava.ge. The labels are brand names, the same in every language.
 */
export const SOCIAL_LINKS = [
  { label: "TikTok", href: "https://www.tiktok.com/@prava.ge" },
  { label: "Facebook", href: "https://www.facebook.com/prava.ge.official" },
] as const;

/** Date the privacy policy text last changed (ISO). Bump it with every edit of `messages/*.json` → `Privacy`. */
export const PRIVACY_UPDATED = "2026-12-22";

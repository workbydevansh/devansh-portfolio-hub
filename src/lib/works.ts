// Flagship products, kept in code rather than Supabase: they carry richer
// content (highlights, client builds) than the projects table models.

export const offscript = {
  name: "OffScript",
  role: "Co-founder",
  url: "https://offscriptdevs.vercel.app/",
  domain: "offscriptdevs.vercel.app",
  logo: "/works/offscript-logo-white.svg",
  motto: "Ideas off script. Code on point.",
  description:
    "A product studio from Lucknow. We design and build mobile apps, web products and AI tools, our own and for clients.",
};

export type WorkClient = {
  name: string;
  place: string;
  platforms: string;
  description: string;
};

export type Work = {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  url: string;
  domain: string;
  cover: string;
  coverAlt: string;
  logo: string;
  client?: WorkClient;
};

export const works: Work[] = [
  {
    slug: "regulr",
    name: "Regulr",
    tagline: "Your whole gym on one screen.",
    kind: "Multi-tenant gym management SaaS",
    status: "Live at 10+ gyms across India",
    summary:
      "Check-ins, memberships, renewals, payments and member follow-ups, all from one platform that runs the entire gym.",
    highlights: [
      "Phone-tap check-in over NFC or QR replaces the paper register.",
      "Alerts for plans expiring within 7 days and members away for 7+ days, so owners win them back in one tap on WhatsApp.",
      "Renewals run end to end: WhatsApp reminder, then a Hinglish AI voice call, then a Razorpay payment link.",
      "Health data protected by design with OTP sign-in, consent and self-serve export or delete. Every AI diet plan is trainer-reviewed.",
    ],
    stack: [
      "Next.js",
      "Supabase",
      "Firebase",
      "Razorpay",
      "WhatsApp",
      "LLM APIs",
      "NFC",
      "Raspberry Pi",
    ],
    url: "https://regulr.live",
    domain: "regulr.live",
    cover: "/works/regulr-cover.webp",
    coverAlt: "A barbell on the floor of a dimly lit gym",
    logo: "/works/regulr-logo.png",
    client: {
      name: "Iron-Core Fit",
      place: "Lucknow",
      platforms: "Android, iOS & Web",
      description:
        "The gym's own branded app, built on Regulr and live on Google Play and the App Store. 12 years of member records moved onto it, and gate entry is phone-only: an NFC tap checks the membership live and a Raspberry Pi opens the Hikvision turnstile.",
    },
  },
  {
    slug: "dineon",
    name: "Dineon",
    tagline: "Your whole restaurant on one screen.",
    kind: "Real-time QR & NFC ordering and restaurant management",
    status: "Orders reach the kitchen in 0.3–0.7 s",
    summary:
      "Table ordering, kitchen screen, billing, GST reports, staff and branches in one dashboard. Guests order by scanning a QR or tapping NFC, with no app and no sign-up.",
    highlights: [
      "A real-time guest → owner → kitchen pipeline, so no waiter is needed to take orders.",
      "Tamper-proof billing: prices and GST are calculated on the server and every order needs owner approval.",
      "A table orders together and splits the bill privately, and receipts go out on WhatsApp.",
      "Daily and monthly revenue, top-dish and GST reports, generated automatically.",
    ],
    stack: ["React", "TypeScript", "Supabase Realtime", "PWA", "NFC"],
    url: "https://dineon.food",
    domain: "dineon.food",
    cover: "/works/dineon-cover.webp",
    coverAlt: "Empty café tables by a window in black and white",
    logo: "/works/dineon-logo.png",
  },
];

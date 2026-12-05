/**
 * Adil Estate — DHA Phase 6, Lahore — site content.
 *
 * VERIFIED = from the Dec 6 target-list research (DHA official
 * registered-dealer PDF R.P. 5/234, GharPulse agent profile,
 * arempires.com) — checked 5 Dec 2026.
 * UNIVERSAL = standard services/content every property-agency website
 * has, added at the agency's discretion.
 * Do not invent prices, ratings, reviews, awards, listings, sold
 * figures or claims.
 *
 * NOTES:
 * - Phone +92 300 4992955 is confirmed on THREE sources: the DHA
 *   official registered-dealer PDF (R.P. 5/234, owners Adil Qayyum &
 *   Rashid Qayyum), the GharPulse agent profile and arempires.com.
 *   The second owner number 0321 4828641 (Rashid Qayyum) is noted in
 *   the footer as an alternate — the main WhatsApp is 0300 4992955.
 * - NO Google rating or review count was found anywhere — none is
 *   quoted on this site. The trust signal is DHA registration.
 * - NO hours are published anywhere — the site says "call / WhatsApp
 *   for timings" and never invents hours.
 * - NO email was verified — none is shown.
 * - This agency has NO website of its own. This preview is a first
 *   website, not a redesign.
 * - PITCH ANGLE: a brand website for an independent agency (profile,
 *   featured properties, trust, direct enquiries) — NOT a listings
 *   portal. Zameen owns discovery; this site does not build
 *   listing-search features. The three "featured properties" are
 *   clearly labelled SAMPLES — illustrative only, no prices, no sizes.
 * - Services verified: DHA property sale, purchase and rent. The other
 *   three services (valuation, documentation & transfer, investment
 *   advice) are UNIVERSAL for a DHA dealer.
 */

export const clinic = {
  name: "Adil Estate",
  shortName: "Adil Estate",
  tagline: "DHA property specialists · DHA Phase 6, Lahore",
  // VERIFIED (DHA official PDF R.P. 5/234 + GharPulse + arempires.com):
  // phone 0300 4992955.
  phoneDisplay: "0300 4992955",
  phoneTel: "+923004992955",
  whatsappUrl:
    "https://wa.me/923004992955?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20enquire%20about%20a%20property%20in%20DHA%20Lahore.",
  // Prefilled message for the floating WhatsApp button and the enquiry form.
  whatsappBookUrl:
    "https://wa.me/923004992955?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20enquire%20about%20a%20property%20in%20DHA%20Lahore.",
  // Second owner number (Rashid Qayyum), verified on the DHA PDF.
  // Shown once, in the footer, as an alternate contact.
  altPhoneDisplay: "0321 4828641",
  altPhoneTel: "+923214828641",
  // No email verified anywhere for this agency — intentionally absent.
  // VERIFIED (DHA official PDF + GharPulse): 69 CCA-1 Commercial Area,
  // DHA Phase 6, Lahore.
  address: "69 CCA-1 Commercial Area, DHA Phase 6, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Adil+Estate+69+CCA-1+DHA+Phase+6+Lahore",
  // VERIFIED (DHA official registered-dealer list, R.P. 5/234).
  dhaRegistration: "R.P. 5/234",
  owners: {
    lead: {
      name: "Adil Qayyum",
      title: "Owner — Adil Estate",
      initials: "AQ",
      // VERIFIED (DHA official PDF): Adil Qayyum is a named owner of
      // this DHA-registered dealership.
      bio: "Adil Qayyum is one of the two owners of Adil Estate, a DHA-registered dealership with its office in DHA Phase 6. He deals directly with buyers and sellers — no middlemen, no runaround — and you can reach him on WhatsApp any time.",
    },
    partner: {
      name: "Rashid Qayyum",
      title: "Owner — Adil Estate",
      initials: "RQ",
      // VERIFIED (DHA official PDF): Rashid Qayyum is the second named
      // owner. His direct number 0321 4828641 is also verified.
      bio: "Rashid Qayyum is the second owner of Adil Estate, also named on the DHA registered-dealer list. Between the two of them, the office covers buying, selling and renting across DHA Lahore — and either owner will pick up your call.",
    },
  },
};

// No hours are published anywhere for this agency — never invent them.
export const hoursNote = "Call or WhatsApp for today's timings.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Core services VERIFIED (research brief): DHA property sale, purchase
// and rent. The other three are UNIVERSAL for a DHA dealership.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Buy a Home in DHA",
    blurb:
      "Tell us what you are looking for — house, plot or apartment, and the area — and we will shortlist genuine options from across DHA Lahore and arrange viewings around your time.",
    items: [
      "Houses, plots and apartments",
      "Genuine options, shortlisted for you",
      "Viewings arranged around your time",
    ],
    // Stock photo (Unsplash): a modern house exterior.
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern house exterior",
  },
  {
    title: "Sell Your Property",
    blurb:
      "We value your property honestly, show it to serious buyers, and handle the negotiation — so you get a fair deal without the endless calls from people who were never going to buy.",
    items: [
      "Honest valuation, explained to you",
      "Shown only to serious buyers",
      "We handle the negotiation",
    ],
    // Stock photo (Unsplash): handing over house keys.
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Handing over the keys to a new home",
  },
  {
    title: "Rent a Home",
    blurb:
      "Looking for a house or apartment to rent in DHA? Tell us your budget and your area, and we will find you a place that fits — and sort the agreement properly.",
    items: [
      "Houses and apartments for rent",
      "Matched to your budget and area",
      "Rental agreement sorted properly",
    ],
    // Stock photo (Unsplash): a bright, modern living room.
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A bright, modern living room",
  },
  {
    title: "Property Valuation",
    blurb:
      "Wondering what your house or plot is worth today? Ask us — we will give you an honest, current-market view of your property's value, based on what is actually selling in DHA.",
    items: [
      "Current-market value, honestly given",
      "Based on what is actually selling",
      "Free to ask — no obligation",
    ],
  },
  {
    title: "Documentation & Transfer",
    blurb:
      "Buying or selling means paperwork — files, transfers, NOCs and DHA procedures. We walk you through every step so nothing gets stuck halfway.",
    items: [
      "Files, transfers and NOCs",
      "DHA procedures, step by step",
      "Nothing left stuck halfway",
    ],
  },
  {
    title: "Investment Advice",
    blurb:
      "Thinking of buying property as an investment? We will tell you plainly where the value is in DHA right now — and where it is not — before you put your money down.",
    items: [
      "Where the value is right now",
      "Plain advice, no pressure",
      "Before you put money down",
    ],
  },
];

// VERIFIED numbers only — two named owners (DHA PDF), three core
// services, one office, six services listed on this site.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 2, label: "Owners", sub: "Adil & Rashid Qayyum" },
  { value: 3, label: "Core services", sub: "Buy, sell & rent" },
  { value: 1, label: "Office", sub: "CCA-1, DHA Phase 6" },
  { value: 6, label: "Services in all", sub: "Valuation to transfer" },
];

// Stock photo (Unsplash), verified 200 on 5 Dec 2026: a modern luxury
// house at dusk.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  alt: "A modern luxury house at dusk",
};

// Stock photo (Unsplash): handing over house keys.
export const keysImage = {
  src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
  alt: "Handing over the keys to a new home",
};

// VERIFIED (DHA official PDF R.P. 5/234): Adil Qayyum and Rashid Qayyum
// are the named owners of this DHA-registered dealership.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Adil Qayyum", role: "Owner — Adil Estate", initials: "AQ" },
  { name: "Rashid Qayyum", role: "Owner — Adil Estate", initials: "RQ" },
];

// SAMPLE properties — illustrative only. These are NOT real listings:
// no prices, no sizes, no addresses. They show the kind of homes this
// agency deals in. Labelled as samples on-page.
export const sampleProperties: {
  title: string;
  area: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    title: "Family house",
    area: "DHA Phase 6",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern luxury house at dusk",
  },
  {
    title: "Residential plot",
    area: "DHA Lahore",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Open land under a wide sky",
  },
  {
    title: "Modern apartment",
    area: "DHA Phase 6",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A bright, modern living room",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Are you a registered dealer?",
    a: "Yes — Adil Estate is a DHA-registered dealership (DHA official list, R.P. 5/234), with its office at 69 CCA-1 Commercial Area, DHA Phase 6, Lahore. The owners are Adil Qayyum and Rashid Qayyum.",
  },
  {
    q: "What areas do you deal in?",
    a: "DHA Lahore — our office is in Phase 6, and we deal in houses, plots and apartments across DHA. Tell us the area you have in mind and we will tell you what is available there.",
  },
  {
    q: "I want to buy a house. How do I start?",
    a: "WhatsApp or call us on 0300 4992955 and tell us what you are looking for — house, plot or apartment, your area, and your budget. We will shortlist genuine options and arrange viewings around your time.",
  },
  {
    q: "I want to sell my property. What happens first?",
    a: "WhatsApp or call us and tell us about your property. We will give you an honest valuation, then show it to serious buyers and handle the negotiation for you.",
  },
  {
    q: "Do you charge a fee?",
    a: "Every deal is different, so we will not guess. Talk to us on WhatsApp and we will explain any charges clearly before anything starts — no surprises later.",
  },
  {
    q: "What are your office hours?",
    a: "Our hours are not fixed online — call or WhatsApp 0300 4992955 for today's timings, or to fix a time to visit the office.",
  },
  {
    q: "Where exactly is your office?",
    a: "69 CCA-1 Commercial Area, DHA Phase 6, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "Can you help with the paperwork?",
    a: "Yes — files, transfers, NOCs and DHA procedures. We walk you through every step so the deal does not get stuck halfway.",
  },
];

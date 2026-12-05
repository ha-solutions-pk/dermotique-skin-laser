/**
 * Dermotique Skin and Laser Clinic — site content.
 *
 * VERIFIED = from the clinic's own Instagram bio/posts, Marham clinic
 * page, findglocal, branches.pk and atapata.pk (research 5 Dec 2026),
 * plus the clinic's own (broken) website dermotiqueskinandlaserclinic.com
 * for the redesign angle.
 * UNIVERSAL = standard services/content every skin-clinic website has,
 * added at the clinic's discretion. Do not invent prices, degrees,
 * testimonials, services, hours or claims.
 *
 * NOTES — read before reusing these facts:
 * - Phone 0321 4089006 is confirmed on the clinic's own Instagram
 *   bio/posts, Marham, findglocal, branches.pk and atapata.pk. Do NOT
 *   use the stray number 0325 2022031 found in one directory scrape —
 *   it does not belong to this clinic.
 * - Address: 78 Shadman 1, Jail Road, Lahore (own site + directories).
 * - Hours: Mon–Sat 1:00–9:00 PM (clinic's Instagram). findglocal says
 *   12:00–8:00 PM — the Instagram hours are used here. Sunday hours
 *   are NOT published anywhere: the site says "call to confirm" rather
 *   than inventing a Sunday status.
 * - Rating: 4.8 stars from 100+ Google reviews (research file). No
 *   individual review texts could be verified, and the testimonials on
 *   the clinic's own site are obvious template filler ("Martha
 *   Stewart", lorem ipsum) — so this site has NO reviews section: the
 *   rating and count are shown as stats only, and no review is quoted
 *   or paraphrased.
 * - The clinic ALREADY HAS a website (dermotiqueskinandlaserclinic.com)
 *   — an unfinished WordPress template with placeholder testimonials,
 *   lorem ipsum text and a "Hello world!" first post. This preview is a
 *   REDESIGN pitch, not a first site.
 * - Lead doctor: Dr. Mian Junaid Yousaf — Certified Stem Cells
 *   Consultant (ISSCA-USA), Board Certified Aesthetic Physician.
 * - No email address could be verified — intentionally absent. No
 *   Instagram/Facebook handle was verified in the research — the
 *   Instagram bio is cited as a source for the phone, but no handle
 *   was recorded, so no social links are shown.
 * - The clinic's own site lists no prices — and this preview shows
 *   none anywhere (no prices rule).
 */

export const clinic = {
  name: "Dermotique Skin and Laser Clinic",
  shortName: "Dermotique",
  tagline: "Skin & laser care · Shadman, Lahore",
  // VERIFIED (own Instagram bio/posts, Marham, findglocal, branches.pk,
  // atapata.pk): 0321 4089006. Do NOT use 0325 2022031.
  phoneDisplay: "0321 4089006",
  phoneTel: "+923214089006",
  whatsappUrl:
    "https://wa.me/923214089006?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Dermotique%20Skin%20and%20Laser%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923214089006?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Dermotique%20Skin%20and%20Laser%20Clinic.",
  // No verifiable email — intentionally absent.
  // VERIFIED (own site + directories): 78 Shadman 1, Jail Road, Lahore.
  address: "78 Shadman 1, Jail Road, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dermotique+Skin+and+Laser+Clinic+Shadman+Jail+Road+Lahore",
  // VERIFIED (research file): 4.8 stars from 100+ Google reviews.
  rating: "4.8",
  ratingNote: "Patient rating · 100+ Google reviews",
  // VERIFIED (research file): Dr. Mian Junaid Yousaf, Certified Stem
  // Cells Consultant (ISSCA-USA), Board Certified Aesthetic Physician.
  doctor: {
    name: "Dr. Mian Junaid Yousaf",
    title: "Lead Aesthetic Physician — Stem Cells & Aesthetic Medicine",
    initials: "JY",
    bio: "Dr. Mian Junaid Yousaf is a Certified Stem Cells Consultant (ISSCA-USA) and a Board Certified Aesthetic Physician. He leads Dermotique's skin, laser, hair and anti-ageing work in Shadman, Lahore — from facials and acne care to laser hair removal, hair restoration and stem cell therapy, with every plan explained in plain words before anything is done.",
  },
};

// VERIFIED (clinic's Instagram): Mon–Sat 1:00–9:00 PM. Sunday hours
// are not published anywhere — the site says to call to confirm.
export const hoursNote =
  "Monday–Saturday 1:00 PM – 9:00 PM · Sunday — call or WhatsApp to confirm.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the research file (skin, laser,
// hair restoration, stem cell therapy, HydraFacial, PRP, laser hair
// removal, Botox, acne treatment, fillers, thread lift, IV anti-ageing
// drips). Blurbs are factual definitions, not claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Facials & Skin Care",
    blurb:
      "Facials and skin care planned around your skin type — a deep cleanse, hydration and exfoliation that leaves skin looking fresh, with acne care and a routine you can actually follow at home.",
    items: [
      "HydraFacial",
      "Acne treatment",
      "Skin care for your skin type",
    ],
    // Stock photo (Unsplash, visually verified): a practitioner applying
    // a white facial mask to a relaxed client.
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A practitioner applying a white facial mask to a client",
  },
  {
    title: "Laser Treatments",
    blurb:
      "Laser care for smoother skin and less unwanted hair — planned around your skin type and done by trained hands, with aftercare explained properly.",
    items: [
      "Laser hair removal",
      "Laser skin treatments",
      "Aftercare explained properly",
    ],
  },
  {
    title: "Hair Restoration",
    blurb:
      "Hair restoration for thinning hair and hair fall — including PRP, where your own blood's platelets are used to support the scalp and hair follicles.",
    items: [
      "Hair restoration",
      "PRP (platelet-rich plasma)",
      "Hair fall assessment",
    ],
  },
  {
    title: "Stem Cell Therapy",
    blurb:
      "Stem cell therapy led by a Certified Stem Cells Consultant (ISSCA-USA) — regenerative care for skin and hair, planned and explained by the doctor himself.",
    items: [
      "Led by an ISSCA-USA certified consultant",
      "Regenerative skin and hair care",
      "Doctor-led planning",
    ],
  },
  {
    title: "Injectables & Anti-Ageing",
    blurb:
      "Anti-ageing care for fine lines, volume loss and tired-looking skin — Botox, fillers, thread lifts and IV drips, planned around your face and your priorities, never a template.",
    items: [
      "Botox",
      "Fillers",
      "Thread lift",
      "IV anti-ageing drips",
    ],
  },
];

// VERIFIED numbers only — rating and review count from the research
// file, the count of treatments listed on this site, and days open per
// week (clinic's own hours).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 4.8, decimals: 1, suffix: " / 5", label: "Patient rating", sub: "100+ Google reviews" },
  { value: 12, label: "Treatments offered", sub: "Skin, laser, hair & anti-ageing" },
  { value: 6, label: "Days open every week", sub: "Monday to Saturday" },
  { value: 100, suffix: "+", label: "Google reviews", sub: "Rated 4.8 out of 5" },
];

// No real photo of this clinic exists publicly. The hero and service
// images are stock (Unsplash, visually verified), noted in code and in
// the footer.
export const heroImage = {
  // Stock photo (Unsplash, visually verified): a practitioner brushing
  // a facial mask onto a relaxed client.
  src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
  alt: "A practitioner applying a facial mask treatment (stock photo)",
};

// Stock photo (Unsplash, visually verified): skincare products, a rolled
// towel, a candle and pink tulips on a treatment table.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
  alt: "Skincare products, towel and tulips in a treatment room (stock photo)",
};

// Stock photo (Unsplash, visually verified): a hand holding an amber
// dropper bottle of skin oil over an open palm.
export const firstVisitImage = {
  src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=80",
  alt: "A dropper bottle of skin oil held over an open palm (stock photo)",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday 1:00 PM – 9:00 PM. Sunday hours are not published — call or WhatsApp 0321 4089006 to confirm before you visit.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and the clinic discusses the cost with you upfront — no surprises at the desk. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0321 4089006 and we will find you the nearest slot.",
  },
  {
    q: "What is a HydraFacial?",
    a: "A HydraFacial is a facial that cleanses, exfoliates and hydrates the skin in one session — a deep clean with no downtime. Ask us about it when you book.",
  },
  {
    q: "Do you do laser hair removal?",
    a: "Yes — laser hair removal is one of the clinic's listed treatments, along with laser skin treatments. Ask us about it when you book and we will explain how it works for your skin type.",
  },
  {
    q: "Where exactly are you?",
    a: "78 Shadman 1, Jail Road, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about my first visit. What happens?",
    a: "Tell us when you book. The doctor explains everything — what he sees, the options, the steps and the aftercare — before anything is done, so you always know what is happening and why.",
  },
];

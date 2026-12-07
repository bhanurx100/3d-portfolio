// StayEase flagship content for the home page cinematic sequence and engineering scene.
//
// IMPORTANT — keep this honest. The portfolio separates what is implemented, what is in
// development and what is product vision. Move items between the three STATUS lists so they
// match the real private build before publishing.

export const STAYEASE = {
  name: "StayEase",
  status: "A private product in development · Launching soon",
  headline: ["Every stay.", "One connected experience."],
  summary:
    "A connected accommodation discovery and property management platform — one product for travellers, property owners and the people who run them.",
  route: "/products/stayease",
};

/** The four product dimensions revealed as the device unfolds. */
export const DIMENSIONS = [
  {
    index: "01",
    title: "Discover",
    body: "Hotels, PGs, hostels, apartments, villas and homestays in one search.",
    stage: "explore",
  },
  {
    index: "02",
    title: "Explore",
    body: "Photos, room and bed options, amenities, pricing and live availability.",
    stage: "detail",
  },
  {
    index: "03",
    title: "Book",
    body: "Dates, guests and a transparent price breakdown before you pay.",
    stage: "booking",
  },
  {
    index: "04",
    title: "Host",
    body: "Owners run occupancy, pricing and today's check-ins from the same app.",
    stage: "hosting",
  },
];

/** Accommodation categories shown on the rotating ring. */
export const CATEGORIES = [
  { label: "Hotels", unit: "Rooms", img: "se_hotel" },
  { label: "PGs & co-living", unit: "Beds", img: "se_pg" },
  { label: "Hostels", unit: "Beds", img: "se_twin" },
  { label: "Apartments", unit: "Whole units", img: "se_apartment" },
  { label: "Serviced apartments", unit: "Units", img: "se_studio" },
  { label: "Villas", unit: "Whole property", img: "se_villa" },
  { label: "Homestays", unit: "Rooms", img: "se_homestay" },
  { label: "Townhouses", unit: "Rooms & floors", img: "se_townhouse" },
];

/** Feature status — CONFIRM against the private build before launch. */
export const STATUS = [
  {
    key: "built",
    label: "Implemented",
    note: "In the private build",
    items: [
      "Stay discovery across property categories",
      "Property detail, photos and room options",
      "Booking flow with price breakdown",
      "Owner availability and pricing controls",
    ],
  },
  {
    key: "progress",
    label: "In development",
    note: "Being engineered now",
    items: ["Admin verification console", "Payments, wallet and owner payouts", "Reviews and trust signals"],
  },
  {
    key: "vision",
    label: "Product vision",
    note: "Where it is heading",
    items: [
      "Long-stay tenant lifecycle — rent, maintenance, renewals",
      "Multi-property operations for growing owners",
      "Demand-aware pricing suggestions",
    ],
  },
];

/** Engineering decisions shown beside the architecture map. CONFIRM wording against the build. */
export const DECISIONS = [
  {
    title: "One inventory model for every kind of stay",
    body: "A bed in a PG, a hotel room and a whole villa are the same bookable unit with different rules — so discovery, pricing and availability share one code path instead of three.",
  },
  {
    title: "Availability is the source of truth",
    body: "Owner edits and guest bookings both resolve against the same availability record, so a bed can never be sold twice and the owner hub never disagrees with the traveller app.",
  },
  {
    title: "Roles, not separate apps",
    body: "Travellers, owners and admins use one platform with role-based access, keeping data consistent and every surface shipping from the same design system.",
  },
];

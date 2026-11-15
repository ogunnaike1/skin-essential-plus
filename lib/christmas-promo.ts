/**
 * Christmas 2026 promotion — single source of truth for dates, contact
 * details and every price shown in the banners.
 * Dates are Africa/Lagos (UTC+1).
 */
export const XMAS_PROMO = {
  title: "Christmas Sales",
  startsAt: "2026-12-01T00:00:00+01:00",
  endsAt: "2026-12-14T23:59:59+01:00",
  rangeLabel: "December 1 – 14, 2026",
  phone: "0903 977 5287",
  phoneHref: "tel:+2349039775287",
  whatsappHref: "https://wa.me/2349039775287",
  website: "www.skinessentialplus.com",
  location: "Ibadan",
} as const;

export interface PromoRow {
  name: string;
  /** Inclusions, for bundled packages / package descriptions. */
  items?: readonly string[];
  note?: string;
  was?: number;
  now: number;
}

export interface PromoGroup {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  disclaimer?: string;
  rows: readonly PromoRow[];
}

export const XMAS_GROUPS: readonly PromoGroup[] = [
  {
    id: "spa-packages",
    tab: "Spa Packages",
    title: "Christmas Spa Packages",
    subtitle: "Curated spa experiences for radiant skin, relaxation & total wellness",
    rows: [
      { name: "The Christmas Pamper", items: ["Special HydraFacial", "Pedicure & Manicure", "Brightening Body Lotion (take-home)"], was: 76000, now: 58000 },
      { name: "The Festive Glow", items: ["Anti-Aging Facial", "Boom Pedicure", "One DermaClear Body Wash (take-home)"], was: 84000, now: 64000 },
      { name: "DermaClear Body Retreat", items: ["Exfoliate Bath", "Boom Pedicure", "One DermaClear Body Wash (take-home)"], was: 78000, now: 65000 },
      { name: "The Grand Christmas Glow", items: ["Anti-Aging Facial", "Swedish Massage", "Boom Pedicure", "Brightening Body Wash (take-home)"], was: 119000, now: 99000 },
    ],
  },
  {
    id: "spa-specials",
    tab: "Spa Specials",
    title: "Christmas Spa Specials",
    subtitle: "Exclusive festive offers on our signature treatments",
    rows: [
      { name: "Basic Facial", was: 20000, now: 16000 },
      { name: "Instant Glow Facial", was: 35000, now: 30000 },
      { name: "Anti-Aging Facial", was: 40000, now: 35000 },
      { name: "Acne Control Facial", was: 40000, now: 30000 },
      { name: "Dermabrasion", was: 45000, now: 38000 },
      { name: "Swedish Massage", was: 35000, now: 28000 },
      { name: "Hot Stone Massage", was: 35000, now: 28000 },
      { name: "Pedicure & Manicure", was: 14000, now: 11000 },
      { name: "Boom Pedicure", was: 10000, now: 8000 },
      { name: "Deluxe Body Polish", was: 45000, now: 38000 },
      { name: "Moroccan Bath", was: 40000, now: 34000 },
      { name: "Teeth Whitening", was: 45000, now: 35000 },
      { name: "Teeth Whitening & Scaling", was: 70000, now: 55000 },
    ],
  },
  {
    id: "skin-renewal",
    tab: "Skin Renewal",
    title: "Christmas Skin Renewal",
    subtitle: "Facial and chemical peel experiences",
    disclaimer: "Consultation required before booking.",
    rows: [
      { name: "The Skin Refresh", items: ["Instant Glow Facial", "Chemical Peel"], was: 100000, now: 80000 },
      { name: "The Glow Renewal", items: ["Anti-Aging Facial", "Chemical Peel"], was: 120000, now: 95000 },
      { name: "Advanced Skin Transformation", items: ["Advanced Facial Restoration", "Chemical Peel"], was: 170000, now: 140000 },
    ],
  },
  {
    id: "microneedling",
    tab: "Microneedling",
    title: "Christmas Microneedling",
    subtitle: "Advanced skin rejuvenation",
    disclaimer: "Suitability assessment required before treatment.",
    rows: [
      { name: "PDRN Microneedling", was: 90000, now: 75000 },
      { name: "Vitamin C Microneedling", was: 95000, now: 80000 },
      { name: "Glutathione Microneedling", was: 110000, now: 90000 },
    ],
  },
  {
    id: "brows",
    tab: "Brow Specials",
    title: "Christmas Brow Specials",
    subtitle: "Semi-permanent brow enhancement",
    rows: [
      { name: "Nano Combo Brows", note: "A hybrid technique for a fuller, natural and defined look.", was: 100000, now: 80000 },
      { name: "Microblading", note: "Natural, hair-like strokes for a defined but subtle look.", was: 60000, now: 50000 },
      { name: "Ombre Brows", note: "A soft, powdery finish for a polished and long-lasting look.", was: 80000, now: 65000 },
    ],
  },
];

export const formatNaira = (n: number): string => `₦${n.toLocaleString("en-NG")}`;

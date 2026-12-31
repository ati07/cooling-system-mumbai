/**
 * TENANT CONFIG — Ziaircooling · Mumbai deployment
 *
 * To launch a new city:
 *   1. Edit every field below.
 *   2. Run `npm run db:reset && npm run db:migrate && npm run db:seed`.
 *   3. Push to a new Vercel project and set env vars.
 *
 * Theme options:
 *   "dark-blue"   — dark background, blue + cyan accents (default, tech-forward)
 *   "dark-orange" — dark background, orange + amber accents (energetic, warm markets)
 *   "light-clean" — white background, professional blue (requires component audit)
 */

export type TenantTheme = 'dark-blue' | 'dark-orange' | 'light-clean';

export const TENANT = {
  // ── Identity ──────────────────────────────────────────────────────────────
  /** Stable UUID for this deployment's company in the DB. Never change after first seed. */
  companyId: '22222222-2222-4222-8222-222222222202',
  companyName: 'Ziaircooling',
  slug: 'ziaircooling',
  tagline: 'Trusted AC Repair, Installation & Service in Mumbai',
  description:
    'Ziaircooling specializes in coastal corrosion protection, high-rise split AC installation, inverter compressor repairs, and annual maintenance contracts across Mumbai, Thane, and Navi Mumbai.',

  // ── Contact ───────────────────────────────────────────────────────────────
  primaryPhone: '+91-8369465357',
  secondaryPhone: '+91-8369465357',
  whatsappNumber: '918369465357',
  whatsappDefaultMessage:
    'Hello Ziaircooling, please help me schedule an AC technician visit.',
  email: 'info@ziaircooling.in',

  // ── Location ──────────────────────────────────────────────────────────────
  address: 'Shop No. 5, Sai Darshan Building B, Ram Baug Lane, Near Vijay Sales, Off S. V. Road, Borivali (West)',
  city: 'Mumbai',
  state: 'Maharashtra',
  pinCode: '400092',
  country: 'India',
  latitude: 19.2308,
  longitude: 72.8567,
  googleMapsUrl: 'https://maps.google.com/?q=19.2308,72.8567',

  // ── Business details ──────────────────────────────────────────────────────
  operatingHours: 'Mon–Sun: 08:00 AM – 09:30 PM',
  emergencyAvailable: true,
  gstNumber: '27AADCM9012K1Z8',
  registrationNumber: 'MH-HVAC-2020-9012',

  // ── Domain & SEO ──────────────────────────────────────────────────────────
  domains: ['ziaircooling.in', 'www.ziaircooling.in', 'localhost'],
  siteUrl: 'https://ziaircooling.in',

  // ── Branding ──────────────────────────────────────────────────────────────
  /**
   * theme: 'dark-blue' with violet/purple overrides.
   * Gives Mumbai a premium, coastal-urban feel distinct from Lucknow and Kanpur.
   */
  theme: 'light-clean' as TenantTheme,

  /**
   * Brand accent colors — deep violet palette tuned for light & dark contrast.
   */
  primaryColor: '#29ABE2',
  secondaryColor: '#0D1859',

  logoUrl: '/ziaircooling-blue.png',
  faviconUrl: '/ziaircooling-icon.png',

  // ── City-specific page copy (keeps duplicate content off identical templates) ──
  pageContent: {
    homeH1: 'AC Repair, Installation & HVAC Service in Mumbai',
    servicesH2: "AC Services Built for Mumbai's Coastal & High-Rise Conditions",
    servicesSubtext:
      'Salt-air corrosion tests, moisture-barrier fittings, and refrigerant pressure checks on every job across Greater Mumbai.',
    whyUsSubtext:
      "Built for Mumbai's coastal heat, high-rise access, and heavy monsoon humidity.",
    whyUsCards: [
      {
        title: 'Coastal Corrosion Protection',
        text: "Mumbai's salt-laden sea air corrodes copper fins and outdoor contacts fast. We apply anti-corrosion coating on all outdoor coils post-service.",
      },
      {
        title: 'High-Rise Installation Expertise',
        text: 'Dedicated installation teams for 10th-floor+ apartments across Andheri, Bandra, and Powai with safe facade rigging and bracket alignment.',
      },
      {
        title: 'Greater Mumbai Coverage',
        text: 'Technicians across Andheri, Thane, Navi Mumbai, and Borivali with same-day 2-hour arrival windows across Greater Mumbai.',
      },
      {
        title: 'Monsoon Drain & Coil Care',
        text: "Pre-monsoon drain pan flushing and post-monsoon coil inspections to prevent mold and water overflow during Mumbai's heavy rains.",
      },
    ],
    residentialDesc:
      'Foam-jet deep cleaning, copper pipe moisture treatment, and inverter PCB repair for Mumbai apartments from Bandra West to Powai.',
    commercialDesc:
      "High-capacity VRF maintenance, AHU balancing, and AMC plans for Mumbai's commercial towers, hospitals, and hospitality venues.",
    howItWorksStep1Desc:
      'Select your Mumbai locality — Andheri, Thane, or Borivali — choose your AC type and a preferred 2-hour slot via web, phone, or WhatsApp.',
    serviceAreasH2: 'AC Repair & Service Across Mumbai Localities',
    aboutH1: "Mumbai's Multi-Brand AC Experts — Coastal, High-Rise & Commercial HVAC",
    servicesPageH1: 'AC Repair & Installation Services in Mumbai',
    servicesPageSubtext:
      "Coastal-climate diagnostics, high-rise installation, and VRF maintenance — every workflow calibrated for Mumbai's humidity and salt-air conditions.",
    serviceAreasPageH1: 'AC Service in Your Mumbai Locality',
    serviceAreasPageSubtext:
      'Select your area for dedicated technician coverage — Andheri, Bandra, Powai, Borivali, Thane, Navi Mumbai, and 4 more Mumbai localities.',
    blogPageH1: 'Mumbai AC Maintenance & HVAC Technical Guides',
    blogPageSubtext:
      'Factual guides on coastal corrosion prevention, monsoon AC care, inverter PCB repair, and high-rise installation standards.',
  },
} as const;

/** Resolved accent colors — theme defaults if not overridden in TENANT. */
const THEME_DEFAULTS: Record<TenantTheme, { primary: string; secondary: string }> = {
  'dark-blue':   { primary: '#3B82F6', secondary: '#22D3EE' },
  'dark-orange': { primary: '#F97316', secondary: '#FBBF24' },
  'light-clean': { primary: '#2563EB', secondary: '#0891B2' },
};

export function getAccentColors(): { primary: string; secondary: string } {
  const defaults = THEME_DEFAULTS[TENANT.theme];
  return {
    primary:   TENANT.primaryColor   || defaults.primary,
    secondary: TENANT.secondaryColor || defaults.secondary,
  };
}

import type {
  PlatformDataset,
  CompanyRecord,
  AcTypeRecord,
  ServiceRecord,
  BrandRecord,
  LocationRecord,
  LocalityRecord,
  SeoPageRecord,
  SeoKeywordRecord,
  SearchIntent,
  FaqRecord,
  TestimonialRecord,
  BlogPostRecord,
  VisitorSessionRecord,
  ActivityEventRecord,
  LeadRecord,
  EmailNotificationRecord,
  NotificationTemplateRecord,
} from '@/lib/types';
import { buildDynamicPageContent, inferSearchIntent } from '@/lib/seo-engine';
import { TENANT, getAccentColors } from '@/config/tenant.config';

function daysAgoIso(daysAgo: number, hoursOffset = 0): string {
  const d = new Date(Date.now() - daysAgo * 86400000 - hoursOffset * 3600000);
  return d.toISOString();
}

/** Deterministic UUID (v4-flavored) from a string seed — required for uuid columns. */
function mkid(seed: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  const p = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  const a = p(h);
  const b = p(Math.imul(h, 0xdeadbeef) >>> 0);
  const c = p((h ^ 0xcafebabe) >>> 0);
  const d = p(Math.imul(h, 0x9e3779b9) >>> 0);
  return `${a}-${b.slice(0, 4)}-4${b.slice(5, 8)}-${(8 | (parseInt(c[0], 16) & 3)).toString(16)}${c.slice(1, 4)}-${c.slice(4)}${d}`;
}


const COMPANY_IDS = {
  tenant:    TENANT.companyId,
  metrochill: TENANT.companyId,
  apex:       '33333333-3333-4333-8333-333333333303',
};

const { primary: tenantPrimary, secondary: tenantSecondary } = getAccentColors();

const SEED_COMPANIES: CompanyRecord[] = [
  {
    // ── Built from tenant.config.ts — edit that file, not here ──
    id: TENANT.companyId,
    name: TENANT.companyName,
    slug: TENANT.slug,
    tagline: TENANT.tagline,
    logoUrl: TENANT.logoUrl,
    faviconUrl: TENANT.faviconUrl,
    description: TENANT.description,
    primaryPhone: TENANT.primaryPhone,
    secondaryPhone: TENANT.secondaryPhone,
    whatsappNumber: TENANT.whatsappNumber,
    whatsappDefaultMessage: TENANT.whatsappDefaultMessage,
    email: TENANT.email,
    address: TENANT.address,
    city: TENANT.city,
    state: TENANT.state,
    pinCode: TENANT.pinCode,
    country: TENANT.country,
    googleMapsUrl: TENANT.googleMapsUrl,
    latitude: TENANT.latitude,
    longitude: TENANT.longitude,
    operatingHours: TENANT.operatingHours,
    emergencyAvailable: TENANT.emergencyAvailable,
    gstNumber: TENANT.gstNumber,
    registrationNumber: TENANT.registrationNumber,
    primaryColor: tenantPrimary,
    secondaryColor: tenantSecondary,
    domains: [...TENANT.domains],
    isActive: true,
    isDefault: true,
    createdAt: daysAgoIso(180),
    updatedAt: daysAgoIso(1),
  },
];

const AC_TYPES_BASE: Array<{ name: string; slug: string; category: 'residential' | 'commercial'; description: string }> = [
  { name: 'Split AC', slug: 'split-ac', category: 'residential', description: 'Wall-mounted split units dominate Mumbai apartments — coastal salt air accelerates outdoor coil corrosion, making anti-corrosion coating essential on every service.' },
  { name: 'Window AC', slug: 'window-ac', category: 'residential', description: 'Single-chassis window ACs common in older Mumbai buildings and chawls; high-rise facade bracket alignment and wall-seal integrity are critical for safe operation.' },
  { name: 'Inverter AC', slug: 'inverter-ac', category: 'residential', description: 'Variable-speed BLDC compressors handle Mumbai\'s near-constant 9-month cooling load; PCB protection and refrigerant seal checks are critical in humid coastal conditions.' },
  { name: 'Non-Inverter AC', slug: 'non-inverter-ac', category: 'residential', description: 'Fixed-speed rotary compressors widely installed in Mumbai\'s older residential stock; stable supply voltage and clean capacitors are key to reliable operation.' },
  { name: 'Cassette AC', slug: 'cassette-ac', category: 'commercial', description: 'Ceiling-recessed 4-way cassette units standard across Mumbai\'s commercial towers, co-working spaces, and clinics — condensate pump servicing is critical in high-humidity months.' },
  { name: 'Tower AC', slug: 'tower-ac', category: 'commercial', description: 'Floor-standing high-airflow units used in Mumbai showrooms, wedding venues, and large drawing rooms where wall mounting is not feasible.' },
  { name: 'Ductable AC', slug: 'ductable-ac', category: 'commercial', description: 'Concealed ducted splits preferred in luxury Mumbai flats and BKC/Powai corporate offices — duct leak testing and drain routing inspections are essential each monsoon.' },
  { name: 'Central AC', slug: 'central-ac', category: 'commercial', description: 'Chiller and AHU-based central HVAC serving Mumbai\'s commercial complexes, hospitals, and hotels — corrosion protection on chiller tubes is mandatory in sea-facing installations.' },
  { name: 'Commercial HVAC', slug: 'commercial-hvac', category: 'commercial', description: 'VRV/VRF systems widely deployed across Mumbai\'s IT parks and high-rise towers — multi-zone refrigerant balancing and outdoor unit anti-corrosion treatment required annually.' },
];

const SERVICES_BASE: Array<{
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  startingPriceInr: number | null;
  estimatedDuration: string;
  warrantyText: string;
  category: 'residential' | 'commercial';
  imageUrl: string;
  checklist: string[];
}> = [
  {
    name: 'AC Repair',
    slug: 'ac-repair',
    shortDescription: 'Fault diagnosis for low cooling, compressor tripping, water drips, and noise across Mumbai\'s coastal and high-rise AC installations.',
    fullDescription: 'Mumbai\'s salt-laden sea air corrodes capacitors, fan motor terminals, and PCB contacts faster than inland cities. Our technicians perform capacitor testing, thermistor calibration, blower diagnostics, and airflow balancing calibrated for coastal operating conditions.',
    startingPriceInr: 349,
    estimatedDuration: '45–75 mins',
    warrantyText: '30-day repair workmanship warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-technician.jpg',
    checklist: ['Voltage & amp draw verification', 'Thermostat & sensor resistance check', 'Blower wheel & drain inspection', 'Post-repair temperature delta test'],
  },
  {
    name: 'AC Installation',
    slug: 'ac-installation',
    shortDescription: 'High-rise facade mounting, corrosion-resistant copper flaring, 500-micron vacuuming, and pressure commissioning across Mumbai localities.',
    fullDescription: 'Mumbai installations require corrosion-resistant copper pipe sleeving, safe high-rise bracket rigging above the 5th floor, and moisture-barrier insulation on all flare joints. We vacuum to 500 microns and pressure-commission every unit before handover.',
    startingPriceInr: 1499,
    estimatedDuration: '90–150 mins',
    warrantyText: '60-day installation warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-installation.jpg',
    checklist: ['Spirit-level mounting plate alignment', 'Torque-calibrated flare joints', 'Vacuum pump moisture removal', 'Drain slope & leak verification'],
  },
  {
    name: 'AC Uninstallation',
    slug: 'ac-uninstallation',
    shortDescription: 'Safe refrigerant pump-down and damage-free dismantling for Mumbai flat relocations and building renovation projects.',
    fullDescription: 'Controlled refrigerant recovery into the outdoor condenser before disconnecting copper lines, carefully removing brackets from Mumbai building facades, and protecting wall surfaces and tiles during full dismantling.',
    startingPriceInr: 699,
    estimatedDuration: '45–60 mins',
    warrantyText: 'Gas lock-in pressure verified',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-installation.jpg',
    checklist: ['Refrigerant pump-down to condenser', 'Flare nut sealing & cap protection', 'Bracket & piping safe removal', 'Unit packaging readiness check'],
  },
  {
    name: 'AC General Servicing',
    slug: 'ac-general-servicing',
    shortDescription: 'Monsoon-ready filter wash, fin brushing, drain flush, and cooling audit — essential before and after Mumbai\'s heavy rainy season.',
    fullDescription: 'Mumbai\'s humidity and monsoon rains clog drain pans and breed mold in evaporator fins within weeks. Our seasonal service restores airflow efficiency, lowers compressor amp draw, and eliminates the foul post-monsoon odors common in coastal city homes.',
    startingPriceInr: 499,
    estimatedDuration: '45 mins',
    warrantyText: '30-day service assurance',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-deep-cleaning.jpg',
    checklist: ['Air filter & louver sanitization', 'Evaporator & condenser coil wash', 'Drain tray & pipe pressure flush', 'Grill temperature measurement'],
  },
  {
    name: 'AC Deep Cleaning',
    slug: 'ac-deep-cleaning',
    shortDescription: 'Foam-jet deep cleaning removing Mumbai\'s coastal biofilm, monsoon mold, and salt deposits from evaporator coils, blower wheels, and drain trays.',
    fullDescription: 'Mumbai\'s humid sea air breeds aggressive mold and biofilm inside evaporator coils within a single monsoon season. Our multi-stage foam-jet hydro cleaning uses alkaline coil treatment, high-pressure fin wash, and cross-flow blower cleaning — with a waterproof jacket protecting your wall and floor.',
    startingPriceInr: 699,
    estimatedDuration: '60–75 mins',
    warrantyText: '30-day cooling & zero-leak assurance',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-deep-cleaning.jpg',
    checklist: ['Waterproof service jacket setup', 'Alkaline coil foam application', 'High-pressure jet fin & blower wash', 'Condenser coil pressure rinse'],
  },
  {
    name: 'AC Gas Refilling',
    slug: 'ac-gas-filling',
    shortDescription: 'Nitrogen leak test, flare rectification, and digital-scale R32 or R410A recharge — no blind top-ups in Mumbai\'s high-humidity, salt-corrosion environment.',
    fullDescription: 'In Mumbai\'s coastal climate, copper flare joints and U-bends corrode faster than inland cities, causing slow refrigerant leaks every 2–3 years. We nitrogen-test at 350+ PSI, braze or re-flare every leak point, deep vacuum, then digitally weigh the exact R32, R410A, or R22 charge.',
    startingPriceInr: 2299,
    estimatedDuration: '75–120 mins',
    warrantyText: '90-day refrigerant seal warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-deep-cleaning.jpg',
    checklist: ['Nitrogen leak detection at 350+ PSI', 'Flare/brazing leak rectification', '30-minute deep vacuum evacuation', 'Digital scale R32/R410A/R22 recharge'],
  },
  {
    name: 'AC Leakage Repair',
    slug: 'ac-leakage-repair',
    shortDescription: 'Tracing indoor water drips and refrigerant micro-leaks common in Mumbai high-rise AC systems during monsoon and humid coastal months.',
    fullDescription: 'Mumbai\'s monsoon season overwhelms undersized drain pipes and causes algae blockages within weeks, leading to indoor wall seepage and tray overflow. We clear blockages with pressurized flushing, correct drain gradients, and seal copper hairpin refrigerant leaks with nitrogen brazing.',
    startingPriceInr: 599,
    estimatedDuration: '45–90 mins',
    warrantyText: '30-day leak-free warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-technician.jpg',
    checklist: ['Nitrogen pressure & soap-bubble trace', 'Copper brazing / flare replacement', 'Drain line vacuum unclogging', 'Insulation sleeve sealing'],
  },
  {
    name: 'AC PCB Repair',
    slug: 'ac-pcb-repair',
    shortDescription: 'Inverter PCB diagnostics and error code fixes — especially critical after Mumbai\'s monsoon voltage fluctuations and sea-salt corrosion on board contacts.',
    fullDescription: 'Mumbai\'s monsoon season brings frequent voltage surges and power cuts that damage IPM modules, SMPS transformers, and communication boards. Salt air also corrodes exposed PCB contacts. Our bench-level diagnostics cover relay testing, DC bus checks, and surge-safe reinstallation.',
    startingPriceInr: 1499,
    estimatedDuration: '1–2 days (bench test)',
    warrantyText: '90-day PCB repair warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-technician.jpg',
    checklist: ['Error code & DC bus check', 'IPM, bridge rectifier & sensor test', 'Bench load simulation', 'Surge-safe reinstallation'],
  },
  {
    name: 'AC Compressor Repair',
    slug: 'ac-compressor-repair',
    shortDescription: 'Compressor winding test, capacitor swap, and OEM replacement built for Mumbai\'s near-continuous 9-month compressor running cycle.',
    fullDescription: 'Mumbai ACs run almost year-round, putting extreme wear on compressor windings and start capacitors. Our megameter insulation testing, locked-rotor amp analysis, and nitrogen-purged OEM compressor replacement restores full cooling output with a 90-day workmanship warranty.',
    startingPriceInr: 1899,
    estimatedDuration: '2–4 hours',
    warrantyText: '90-day workmanship warranty',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-installation.jpg',
    checklist: ['Winding resistance & ground check', 'Run capacitor & OLP testing', 'Nitrogen-purged brazing', 'Vacuum & fresh refrigerant charge'],
  },
  {
    name: 'AC Drainage Repair',
    slug: 'ac-drainage-repair',
    shortDescription: 'Monsoon drain overflow and choked condensate pipe repairs — a critical seasonal service for Mumbai flats during and after the rainy season.',
    fullDescription: 'Mumbai\'s monsoon-season humidity causes algae to block AC drain pipes within weeks, triggering indoor wall seepage and tray overflow. We pressure-flush condensate lines, install anti-algae tablets, correct PVC drain gradients, and seal leaking tray joints to prevent paint and plaster damage.',
    startingPriceInr: 449,
    estimatedDuration: '45 mins',
    warrantyText: '30-day drain flow guarantee',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-deep-cleaning.jpg',
    checklist: ['Drain pan inspection', 'High-pressure line clearing', 'Gradient & insulation check', 'Water pour flow test'],
  },
  {
    name: 'AC Maintenance',
    slug: 'ac-maintenance',
    shortDescription: 'Bi-annual preventive maintenance tuned for Mumbai\'s coastal corrosion, monsoon mold risk, and near-year-round cooling load.',
    fullDescription: 'Mumbai\'s coastal environment demands two servicing cycles — pre-summer (April) for salt and dust deposits, and post-monsoon (October) for mold and moisture buildup. Our scheduled visits include anti-corrosion coil treatment, electrical terminal checks, and a written performance report.',
    startingPriceInr: 599,
    estimatedDuration: '60 mins',
    warrantyText: '30-day checkup assurance',
    category: 'residential',
    imageUrl: '/images/mumbai-ac-technician.jpg',
    checklist: ['Electrical terminal tightening', 'Coil & blower hygiene treatment', 'Static pressure & amp draw log', 'Performance scorecard report'],
  },
  {
    name: 'Annual Maintenance Contracts',
    slug: 'ac-amc',
    shortDescription: 'Yearly AC care plans for Mumbai homes and offices — covering pre-summer and post-monsoon services with priority technician dispatch.',
    fullDescription: 'Mumbai AMC plans include two scheduled wet services aligned to the city\'s climate cycles (April pre-summer and October post-monsoon), priority breakdown dispatch within 4 hours, and transparent parts billing with no hidden inspection charges.',
    startingPriceInr: 2499,
    estimatedDuration: '12-month coverage',
    warrantyText: 'Priority 4-hour SLA response',
    category: 'commercial',
    imageUrl: '/images/mumbai-commercial-hvac.jpg',
    checklist: ['Scheduled seasonal wet servicing', 'Priority breakdown dispatch', 'Preventive health reports', 'Transparent parts billing'],
  },
  {
    name: 'Commercial AC Servicing',
    slug: 'commercial-ac-servicing',
    shortDescription: 'Cassette, ductable, VRF, and AHU maintenance for Mumbai offices, hospitals, hotels, and high-rise commercial towers.',
    fullDescription: 'Mumbai\'s commercial sector demands after-hours HVAC maintenance to avoid disrupting operations. Our commercial team handles multi-unit VRF diagnostics, AHU filter bank replacements, condensate pump descaling, anti-corrosion coil treatment, and energy audit reports for BMS-connected buildings.',
    startingPriceInr: 1499,
    estimatedDuration: '2–4 hours',
    warrantyText: 'Commercial SLA compliance',
    category: 'commercial',
    imageUrl: '/images/mumbai-commercial-hvac.jpg',
    checklist: ['VRF/ductable superheat & subcooling check', 'Condensate lift pump descaling', 'AHU belt & bearing inspection', 'After-hours servicing option'],
  },
];

const BRANDS_BASE = [
  'Daikin',
  'Voltas',
  'LG',
  'Samsung',
  'Blue Star',
  'Carrier',
  'Hitachi',
  'Panasonic',
  'Mitsubishi Electric',
  'Mitsubishi Heavy Industries',
  'Godrej',
  'Haier',
  'Whirlpool',
  'Lloyd',
  'IFB',
  'O General',
  'Onida',
  'TCL',
  'Hisense',
];

const CITIES_BASE: Array<{
  city: string;
  state: string;
  pinCode: string;
  lat: number;
  lng: number;
  coverage: string;
  localities: Array<{ name: string; pinCode: string }>;
}> = [
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400069',
    lat: 19.076,
    lng: 72.8777,
    coverage: 'Andheri West, Andheri East, Bandra West, Bandra East, Powai, Borivali West, Borivali East, Malad West, Malad East, Thane West, Navi Mumbai, Lower Parel, Goregaon West, Goregaon East, Dadar, Worli, Juhu, Versova, Kandivali West, Kurla West, Ghatkopar West, Vikhroli, Mulund West, Chembur, Sion, Matunga, Santacruz West, Khar West',
    localities: [
      { name: 'Andheri West',    pinCode: '400053' },
      { name: 'Andheri East',    pinCode: '400069' },
      { name: 'Bandra West',     pinCode: '400050' },
      { name: 'Powai',           pinCode: '400076' },
      { name: 'Borivali West',   pinCode: '400092' },
      { name: 'Malad West',      pinCode: '400064' },
      { name: 'Thane West',      pinCode: '400601' },
      { name: 'Navi Mumbai',     pinCode: '400703' },
      { name: 'Lower Parel',     pinCode: '400013' },
      { name: 'Goregaon West',   pinCode: '400062' },
      { name: 'Dadar',           pinCode: '400014' },
      { name: 'Worli',           pinCode: '400018' },
      { name: 'Juhu',            pinCode: '400049' },
      { name: 'Versova',         pinCode: '400061' },
      { name: 'Kandivali West',  pinCode: '400067' },
      { name: 'Borivali East',   pinCode: '400066' },
      { name: 'Malad East',      pinCode: '400097' },
      { name: 'Goregaon East',   pinCode: '400063' },
      { name: 'Bandra East',     pinCode: '400051' },
      { name: 'Kurla West',      pinCode: '400070' },
      { name: 'Ghatkopar West',  pinCode: '400086' },
      { name: 'Vikhroli',        pinCode: '400083' },
      { name: 'Mulund West',     pinCode: '400080' },
      { name: 'Chembur',         pinCode: '400071' },
      { name: 'Sion',            pinCode: '400022' },
      { name: 'Matunga',         pinCode: '400019' },
      { name: 'Santacruz West',  pinCode: '400054' },
      { name: 'Khar West',       pinCode: '400052' },
    ],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const BLOG_TOPICS = [
  {
    slug: 'how-often-should-you-service-your-ac',
    title: 'How Often Should You Service Your AC? Seasonal Schedule Explained',
    category: 'Maintenance Guides',
    readingMinutes: 5,
    excerpt: 'Learn why bi-annual wet servicing protects compressor life, cuts power bills by up to 15%, and prevents mid-summer breakdowns.',
    image: '/images/mumbai-ac-deep-cleaning.jpg',
  },
  {
    slug: 'split-ac-vs-window-ac',
    title: 'Split AC vs Window AC in Mumbai: What Works in High-Rise & Coastal Homes',
    category: 'Buying & Installation',
    readingMinutes: 6,
    excerpt: 'How Mumbai\'s high-rise buildings, coastal corrosion, and compact flat layouts should influence your choice between split and window air conditioners.',
    image: '/images/mumbai-ac-installation.jpg',
  },
  {
    slug: 'signs-your-ac-needs-repair',
    title: '7 Warning Signs Your Mumbai AC Needs Urgent Repair Before Monsoon',
    category: 'Troubleshooting',
    readingMinutes: 4,
    excerpt: 'Salt-air corrosion, monsoon mold, and coastal humidity accelerate AC failure. Spot these 7 signs early and avoid a breakdown during peak Mumbai heat.',
    image: '/images/mumbai-ac-technician.jpg',
  },
  {
    slug: 'how-ac-gas-refilling-works',
    title: 'AC Gas Loss in Mumbai: Why Coastal Salt Air Causes Refrigerant Leaks',
    category: 'Technical Guides',
    readingMinutes: 6,
    excerpt: "Mumbai's salt-laden sea breeze corrodes copper joints faster than inland cities. Learn how technicians locate micro-leaks, pressure-test with nitrogen, and digitally charge R32 or R410A refrigerant.",
    image: '/images/mumbai-ac-deep-cleaning.jpg',
  },
  {
    slug: 'common-ac-cooling-problems',
    title: 'Mumbai AC Cooling Problems: Coastal Corrosion, Monsoon Mold & Fin Clogs',
    category: 'Troubleshooting',
    readingMinutes: 5,
    excerpt: 'High humidity, salt air, and monsoon spores create Mumbai-specific AC faults. Diagnose the five most common cooling failures across Andheri, Bandra, and Borivali apartments.',
    image: '/images/mumbai-ac-technician.jpg',
  },
  {
    slug: 'ac-installation-checklist',
    title: 'High-Rise AC Installation in Mumbai: Bracket Rigging, Copper Pipe & Drainage Checklist',
    category: 'Buying & Installation',
    readingMinutes: 5,
    excerpt: 'Mumbai apartments above the 8th floor need facade-rated brackets, anti-vibration mounts, and proper condensate drainage slope. Use this 10-point checklist before sign-off.',
    image: '/images/mumbai-ac-installation.jpg',
  },
  {
    slug: 'inverter-ac-maintenance',
    title: 'Inverter AC Care in Mumbai: Protecting Outdoor PCBs from Coastal Salt & Monsoon Moisture',
    category: 'Maintenance Guides',
    readingMinutes: 5,
    excerpt: 'Salt-air oxidation and monsoon humidity are the top inverter AC killers in coastal Mumbai. Discover the annual maintenance schedule that protects BLDC compressors and outdoor control boards.',
    image: '/images/mumbai-ac-deep-cleaning.jpg',
  },
  {
    slug: 'how-to-reduce-electricity-consumption',
    title: 'Lower AC Electricity Bills in Mumbai: Smart Settings for a 9-Month Cooling City',
    category: 'Energy Efficiency',
    readingMinutes: 4,
    excerpt: "Mumbai's near-year-round cooling season makes energy efficiency critical. Set your inverter AC to 24°C, shade the outdoor unit from west-facing sun, and service coils before monsoon to cut bills.",
    image: '/images/mumbai-commercial-hvac.jpg',
  },
  {
    slug: 'ac-maintenance-before-summer',
    title: 'Pre-Monsoon AC Tune-Up in Mumbai: 8 Checks Every Apartment Must Complete',
    category: 'Maintenance Guides',
    readingMinutes: 4,
    excerpt: "Before Mumbai's June monsoon hits, flush drain pans, sanitize coils for mold prevention, and check outdoor unit drainage. These 8 steps prevent water overflow into your walls.",
    image: '/images/mumbai-ac-deep-cleaning.jpg',
  },
  {
    slug: 'when-should-you-replace-your-ac',
    title: 'Repair or Replace Your Mumbai AC? How Coastal Corrosion Changes the Calculation',
    category: 'Buying & Installation',
    readingMinutes: 5,
    excerpt: "Salt-air damage shortens compressor life in Mumbai by 2–3 years compared to inland cities. Apply the 50% repair-cost rule with Mumbai's coastal depreciation factor to decide when to upgrade.",
    image: '/images/mumbai-commercial-hvac.jpg',
  },
];


type CityTpl = {
  slug: string;
  pageType: SeoPageRecord['pageType'];
  h1: string;
  serviceSlug: string;
  citySlug: string;
  brandSlug?: string;
  localitySlug?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  relatedKeywords?: string[];
  searchIntent?: SearchIntent;
  localHighlights?: string;
};

function buildCitySeoTemplates(company: CompanyRecord): CityTpl[] {
  const city = company.city;
  const cSlug = slugify(city);
  const cityData = CITIES_BASE.find((c) => c.city === city);
  const localities = cityData?.localities ?? [];
  const tpls: CityTpl[] = [];

  // ── Core city+service pages ──────────────────────────────────────────
  tpls.push(
    {
      slug: `air-condition-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `Air Conditioner Service Center in ${city}`,
      serviceSlug: 'ac-general-servicing',
      citySlug: cSlug,
      primaryKeyword: `AC servicing in ${city}`,
      secondaryKeywords: ['AC service near me', 'Air conditioner service near me', 'AC servicing near me'],
      relatedKeywords: [`AC seasonal checkup ${city}`, `Split AC servicing ${city}`],
      searchIntent: 'local_service',
    },
    {
      slug: `ac-repair-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Repair Service Center in ${city}`,
      serviceSlug: 'ac-repair',
      citySlug: cSlug,
      primaryKeyword: `AC repair in ${city}`,
      secondaryKeywords: ['AC repair near me', 'Air conditioner repair near me', `Air conditioner repair in ${city}`, 'AC repair service near me'],
      relatedKeywords: [`Inverter AC repair ${city}`, `Window AC repair ${city}`],
      searchIntent: 'local_repair',
    },
    {
      slug: `ac-installation-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Installation Service Center in ${city}`,
      serviceSlug: 'ac-installation',
      citySlug: cSlug,
      primaryKeyword: `AC installation in ${city}`,
      secondaryKeywords: ['AC installation near me', `AC installation and uninstallation in ${city}`],
      relatedKeywords: [`Split AC mounting ${city}`, `Copper piping installation ${city}`],
      searchIntent: 'installation',
    },
    {
      slug: `ac-uninstallation-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Uninstallation Service Center in ${city}`,
      serviceSlug: 'ac-uninstallation',
      citySlug: cSlug,
      primaryKeyword: `AC uninstallation service near me`,
      secondaryKeywords: [`AC installation and uninstallation in ${city}`, `AC dismantling service ${city}`],
      relatedKeywords: [`AC shifting gas pump down ${city}`, `Split AC removal ${city}`],
      searchIntent: 'installation',
    },
    {
      slug: `ac-gas-filling-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Gas Filling Service Center in ${city}`,
      serviceSlug: 'ac-gas-filling',
      citySlug: cSlug,
      primaryKeyword: `AC gas refilling in ${city}`,
      secondaryKeywords: ['AC gas filling near me', 'AC gas charging service near me'],
      relatedKeywords: [`R32 refrigerant refill ${city}`, `R410A AC gas charging ${city}`],
      searchIntent: 'gas_filling',
    },
    {
      slug: `ac-maintenance-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Maintenance Service Center in ${city}`,
      serviceSlug: 'ac-maintenance',
      citySlug: cSlug,
      primaryKeyword: `AC maintenance service in ${city}`,
      secondaryKeywords: [`AC preventive checkup ${city}`, `Annual AC maintenance ${city}`],
      relatedKeywords: [`Home & office AC AMC ${city}`, `Seasonal AC tune up ${city}`],
      searchIntent: 'local_service',
    },
    {
      slug: `ac-cleaning-service-center-${cSlug}`,
      pageType: 'city_service',
      h1: `AC Cleaning Service Center in ${city}`,
      serviceSlug: 'ac-deep-cleaning',
      citySlug: cSlug,
      primaryKeyword: `AC cleaning service near me`,
      secondaryKeywords: [`Foam jet AC cleaning ${city}`, `AC deep cleaning service in ${city}`],
      relatedKeywords: [`Split AC coil wash ${city}`, `AC blower sanitization ${city}`],
      searchIntent: 'local_service',
    },
  );

  // ── Brand+city repair pages (top 8 brands + extras) ─────────────────
  const brandMeta: Array<{
    slug: string;
    name: string;
    extras?: Array<{ svc: string; word: string; pkw: string; intent: SearchIntent }>;
  }> = [
    {
      slug: 'daikin', name: 'Daikin',
      extras: [
        { svc: 'ac-installation', word: 'Installation', pkw: `Daikin AC installation ${city}`, intent: 'installation' },
        { svc: 'ac-general-servicing', word: 'Service', pkw: `Daikin AC service in ${city}`, intent: 'brand_service' },
      ],
    },
    { slug: 'voltas', name: 'Voltas' },
    {
      slug: 'lg', name: 'LG',
      extras: [
        { svc: 'ac-installation', word: 'Installation', pkw: `LG AC installation ${city}`, intent: 'installation' },
      ],
    },
    { slug: 'samsung', name: 'Samsung' },
    { slug: 'blue-star', name: 'Blue Star' },
    { slug: 'hitachi', name: 'Hitachi' },
    { slug: 'carrier', name: 'Carrier' },
    { slug: 'panasonic', name: 'Panasonic' },
  ];

  for (const brand of brandMeta) {
    tpls.push({
      slug: `${brand.slug}-ac-repair-service-center-${cSlug}`,
      pageType: 'brand_service_city',
      h1: `${brand.name} AC Repair Service Center in ${city}`,
      serviceSlug: 'ac-repair',
      citySlug: cSlug,
      brandSlug: brand.slug,
      primaryKeyword: `${brand.name} AC repair in ${city}`,
      secondaryKeywords: [`${brand.name} AC service in ${city}`, `${brand.name} inverter AC repair ${city}`],
      relatedKeywords: [`${brand.name} AC gas charging ${city}`],
      searchIntent: 'brand_service',
    });
    for (const extra of brand.extras ?? []) {
      tpls.push({
        slug: `${brand.slug}-ac-${slugify(extra.word)}-service-center-${cSlug}`,
        pageType: 'brand_service_city',
        h1: `${brand.name} AC ${extra.word} Service Center in ${city}`,
        serviceSlug: extra.svc,
        citySlug: cSlug,
        brandSlug: brand.slug,
        primaryKeyword: extra.pkw,
        secondaryKeywords: [`${brand.name} split AC ${extra.word.toLowerCase()} ${city}`],
        relatedKeywords: [],
        searchIntent: extra.intent,
      });
    }
  }

  // ── Locality pages (repair + installation per locality) ─────────────
  for (const locality of localities) {
    const lSlug = slugify(locality.name);
    tpls.push(
      {
        slug: `ac-repair-service-center-${lSlug}-${cSlug}`,
        pageType: 'locality_service',
        h1: `AC Repair Service Center in ${locality.name}, ${city}`,
        serviceSlug: 'ac-repair',
        citySlug: cSlug,
        localitySlug: lSlug,
        primaryKeyword: `AC repair in ${locality.name} ${city}`,
        secondaryKeywords: [`AC service ${locality.name}`, `${locality.name} AC technician`],
        relatedKeywords: [`Split AC repair ${locality.name}`, `Inverter AC service ${locality.name}`],
        searchIntent: 'local_repair',
      },
      {
        slug: `ac-installation-service-center-${lSlug}-${cSlug}`,
        pageType: 'locality_service',
        h1: `AC Installation Service Center in ${locality.name}, ${city}`,
        serviceSlug: 'ac-installation',
        citySlug: cSlug,
        localitySlug: lSlug,
        primaryKeyword: `AC installation ${locality.name} ${city}`,
        secondaryKeywords: [`Split AC mounting ${locality.name}`],
        relatedKeywords: [`AC uninstallation ${locality.name}`],
        searchIntent: 'installation',
      },
    );
  }

  return tpls;
}

export function buildInitialDataset(): PlatformDataset {
  const acTypes: AcTypeRecord[] = [];
  const services: ServiceRecord[] = [];
  const brands: BrandRecord[] = [];
  const locations: LocationRecord[] = [];
  const localities: LocalityRecord[] = [];
  const pages: SeoPageRecord[] = [];
  const seoKeywords: SeoKeywordRecord[] = [];
  const faqs: FaqRecord[] = [];
  const testimonials: TestimonialRecord[] = [];
  const blogPosts: BlogPostRecord[] = [];
  const notificationTemplates: NotificationTemplateRecord[] = [];

  for (const company of SEED_COMPANIES) {
    // 1. AC Types
    for (const t of AC_TYPES_BASE) {
      acTypes.push({
        id: mkid(`${company.id}:type:${t.slug}`),
        companyId: company.id,
        name: t.name,
        slug: t.slug,
        category: t.category,
        description: t.description,
        isActive: true,
      });
    }

    // 2. Services
    SERVICES_BASE.forEach((s, idx) => {
      services.push({
        id: mkid(`${company.id}:svc:${s.slug}`),
        companyId: company.id,
        name: s.name,
        slug: s.slug,
        shortDescription: s.shortDescription,
        fullDescription: s.fullDescription,
        startingPriceInr: s.startingPriceInr,
        estimatedDuration: s.estimatedDuration,
        warrantyText: s.warrantyText,
        category: s.category,
        imageUrl: s.imageUrl,
        checklist: s.checklist,
        isPublished: true,
        sortOrder: idx + 1,
      });
    });

    // 3. Brands (all 19)
    for (const brandName of BRANDS_BASE) {
      const bSlug = slugify(brandName);
      brands.push({
        id: mkid(`${company.id}:brand:${bSlug}`),
        companyId: company.id,
        name: brandName,
        slug: bSlug,
        logoUrl: '',
        description: `Independent multi-brand service, repair, PCB diagnostics, gas refilling, and installation support for ${brandName} Split, Window, Inverter, and Commercial ACs.`,
        supportedAcTypes: ['Split AC', 'Inverter AC', 'Window AC', 'Cassette AC'],
        commonProblems: [
          `${brandName} AC low cooling or warm air`,
          `${brandName} inverter outdoor PCB error codes`,
          `${brandName} indoor unit water leakage`,
          `${brandName} refrigerant pressure drop & frost on coil`,
        ],
        officialAuthorized: false,
        isPublished: true,
      });
    }

    // 4. Locations & Localities — only cities matching this company's market
    const companyCities = CITIES_BASE.filter((c) => c.city === company.city);
    for (const loc of companyCities) {
      const lSlug = slugify(loc.city);
      const locId = mkid(`${company.id}:loc:${lSlug}`);
      locations.push({
        id: locId,
        companyId: company.id,
        name: loc.city,
        slug: lSlug,
        city: loc.city,
        state: loc.state,
        country: 'India',
        pinCode: loc.pinCode,
        latitude: loc.lat,
        longitude: loc.lng,
        localAddress: loc.city === company.city ? company.address : '',
        description: `${company.name} provides doorstep AC repair, installation, foam-jet deep cleaning, and refrigerant refilling across ${loc.city}, ${loc.state}.`,
        serviceCoverage: loc.coverage,
        isServiceAvailable: true,
        isPublished: true,
      });

      for (const area of loc.localities) {
        const areaSlug = slugify(area.name);
        localities.push({
          id: mkid(`${company.id}:area:${lSlug}:${areaSlug}`),
          companyId: company.id,
          locationId: locId,
          name: area.name,
          slug: areaSlug,
          pinCode: area.pinCode,
          description: `Same-day technician dispatch for AC repair, deep servicing, and split AC installation in ${area.name}, ${loc.city} (${area.pinCode}).`,
          isPublished: true,
        });
      }
    }

    // 5. Flat SEO Landing Pages — dynamically generated for each company's primary city
    const citySeoTemplates = buildCitySeoTemplates(company);

    for (const tpl of citySeoTemplates) {
      const cityLabel = tpl.citySlug.charAt(0).toUpperCase() + tpl.citySlug.slice(1);
      const brandObj = tpl.brandSlug
        ? brands.find((b) => b.companyId === company.id && b.slug === tpl.brandSlug)
        : undefined;
      const svcObj = services.find((s) => s.companyId === company.id && s.slug === tpl.serviceSlug);
      const locObj = locations.find((l) => l.companyId === company.id && l.slug === tpl.citySlug);
      const areaObj = tpl.localitySlug
        ? localities.find((a) => a.companyId === company.id && a.slug === tpl.localitySlug)
        : undefined;

      const generatedCopy = buildDynamicPageContent({
        company,
        service: svcObj,
        brand: brandObj,
        location: locObj,
        locality: areaObj,
        h1: tpl.h1,
      });

      const bodyWithHighlights = tpl.localHighlights
        ? `${generatedCopy.bodyMarkdown}\n\n### Neighbourhood Landmarks & Routes\n${tpl.localHighlights}`
        : generatedCopy.bodyMarkdown;

      const pageId = mkid(`${company.id}:page:${tpl.slug}`);
      const primaryKw = tpl.primaryKeyword || tpl.slug.replace(/-/g, ' ');
      const secondaryKws = tpl.secondaryKeywords || [
        `${cityLabel} AC repair`,
        `${svcObj?.name || 'AC Service'} ${cityLabel}`,
        brandObj ? `${brandObj.name} AC service ${cityLabel}` : `AC technician ${cityLabel}`,
      ];
      const relatedKws = tpl.relatedKeywords || [];
      const intent: SearchIntent =
        tpl.searchIntent ||
        inferSearchIntent({
          serviceSlug: tpl.serviceSlug,
          brandSlug: tpl.brandSlug,
          pageType: tpl.pageType,
        });

      pages.push({
        id: pageId,
        companyId: company.id,
        slug: tpl.slug,
        pageType: tpl.pageType,
        title: `${tpl.h1} | ${company.name}`,
        h1: tpl.h1,
        summary: generatedCopy.summary,
        bodyMarkdown: bodyWithHighlights,
        brandId: brandObj?.id || null,
        serviceId: svcObj?.id || null,
        locationId: locObj?.id || null,
        localityId: areaObj?.id || null,
        aeoAnswers: generatedCopy.aeoAnswers,
        status: 'published',
        noindex: false,
        revisionNumber: 1,
        seoTitle: generatedCopy.seoTitle,
        metaDescription: generatedCopy.metaDescription,
        focusKeyword: primaryKw,
        secondaryKeywords: secondaryKws,
        relatedKeywords: relatedKws,
        searchIntent: intent,
        canonicalUrl: `/${tpl.slug}/`,
        ogTitle: `${tpl.h1} | ${company.name}`,
        ogDescription: generatedCopy.summary,
        ogImage: svcObj?.imageUrl || '/images/mumbai-ac-technician.jpg',
        robotsDirective: 'index, follow',
        schemaTypes: ['Organization', 'HVACBusiness', 'Service', 'BreadcrumbList', 'FAQPage'],
        createdAt: daysAgoIso(45),
        updatedAt: daysAgoIso(2),
      });

      // Seed structured seo_keywords entries (1 primary + secondary + related per page)
      const kwCreatedAt = daysAgoIso(30);
      seoKeywords.push({
        id: mkid(`${company.id}:kw:p:${tpl.slug}`),
        companyId: company.id,
        keyword: primaryKw,
        keywordType: 'primary',
        isPrimary: true,
        searchIntent: intent,
        serviceId: svcObj?.id || null,
        locationId: locObj?.id || null,
        localityId: areaObj?.id || null,
        brandId: brandObj?.id || null,
        pageId,
        notes: 'Primary page focus keyword',
        createdAt: kwCreatedAt,
        updatedAt: kwCreatedAt,
      });

      secondaryKws.forEach((sec, sIdx) => {
        seoKeywords.push({
          id: mkid(`${company.id}:kw:s:${tpl.slug}:${sIdx}`),
          companyId: company.id,
          keyword: sec,
          keywordType: 'secondary',
          isPrimary: false,
          searchIntent: intent,
          serviceId: svcObj?.id || null,
          locationId: locObj?.id || null,
          localityId: areaObj?.id || null,
          brandId: brandObj?.id || null,
          pageId,
          notes: '',
          createdAt: kwCreatedAt,
          updatedAt: kwCreatedAt,
        });
      });

      relatedKws.forEach((rel, rIdx) => {
        seoKeywords.push({
          id: mkid(`${company.id}:kw:r:${tpl.slug}:${rIdx}`),
          companyId: company.id,
          keyword: rel,
          keywordType: 'related',
          isPrimary: false,
          searchIntent: intent,
          serviceId: svcObj?.id || null,
          locationId: locObj?.id || null,
          localityId: areaObj?.id || null,
          brandId: brandObj?.id || null,
          pageId,
          notes: '',
          createdAt: kwCreatedAt,
          updatedAt: kwCreatedAt,
        });
      });
    }

    // 6. FAQs
    const companyFaqs = [
      {
        category: 'Pricing & Warranty',
        question: 'Do you charge for the diagnostic visit before giving a repair estimate?',
        answer: 'Our technician conducts a physical diagnostic before quoting any repair cost. For Mumbai\'s coastal and high-rise installations we also inspect for salt-corrosion damage and bracket integrity before confirming the final price — there is no surprise billing.',
      },
      {
        category: 'Gas Refilling',
        question: 'Why do ACs in Mumbai lose refrigerant gas faster than other cities?',
        answer: 'Mumbai\'s coastal salt air corrodes copper flare joints and U-bends faster than inland cities, causing micro-leaks that deplete refrigerant over 2–3 years. We locate every leak with nitrogen pressure testing before recharging — blind top-ups without fixing the leak are a temporary fix that wastes money.',
      },
      {
        category: 'Servicing',
        question: 'Why is AC deep cleaning especially important in Mumbai during monsoon?',
        answer: 'Mumbai\'s monsoon humidity causes mold and biofilm to grow on evaporator fins within weeks, reducing cooling and causing foul odors. Our foam-jet deep cleaning uses a waterproof wall jacket, alkaline coil treatment, high-pressure fin and blower wash, and a drain flush — removing monsoon mold completely.',
      },
      {
        category: 'Brands',
        question: 'Do you service all AC brands available in Mumbai?',
        answer: `${company.name} is an independent multi-brand HVAC service provider covering 19+ AC brands across Mumbai, Thane, and Navi Mumbai — including Daikin, Voltas, LG, Samsung, Blue Star, Hitachi, and Carrier. We are not affiliated with any manufacturer.`,
      },
      {
        category: 'Coverage',
        question: 'Which Mumbai localities do you cover for same-day AC service?',
        answer: `We cover all of Greater Mumbai — Andheri, Bandra, Borivali, Powai, Thane West, Navi Mumbai, Malad, Goregaon, Kandivali, Dadar, Worli, Chembur, and 15+ more localities. Call ${company.primaryPhone} or book online and we confirm a technician slot within the hour.`,
      },
    ];
    companyFaqs.forEach((f, idx) => {
      faqs.push({
        id: mkid(`${company.id}:faq:${idx + 1}`),
        companyId: company.id,
        category: f.category,
        question: f.question,
        answer: f.answer,
        brandId: null,
        serviceId: null,
        isPublished: true,
        sortOrder: idx + 1,
      });
    });

    // 7. Verified Customer Testimonials
    const companyTestimonials = [
      {
        customerName: 'Deepak Nair',
        customerRole: 'Homeowner, Andheri West',
        city: company.city,
        serviceName: 'AC Deep Cleaning',
        rating: 5,
        quote: `Called after noticing a damp smell from both bedroom splits during monsoon. The foam-jet cleaning cleared biofilm off the evaporator coils and the technician fixed a clogged drain that was about to cause wall seepage. No smell, full cooling restored in one visit.`,
      },
      {
        customerName: 'Sunita Pillai',
        customerRole: 'Office Manager, Bandra',
        city: company.city,
        serviceName: 'Commercial AC Servicing',
        rating: 5,
        quote: `Three cassette units in our Bandra office had not been serviced in two years. The team arrived after hours to avoid disrupting the workspace, cleaned all units thoroughly, and left a detailed coil condition and amp-draw report. We signed up for the AMC on the spot.`,
      },
      {
        customerName: 'Rahul Kothari',
        customerRole: 'Apartment Resident, Borivali West',
        city: company.city,
        serviceName: 'AC Gas Refilling',
        rating: 5,
        quote: `Every technician I called just topped up the gas and left. Ziaircooling ran a nitrogen pressure test, found a corroded flare joint near the outdoor unit on my 8th floor flat, brazed it properly, and recharged with the exact R32 weight. Cooling has been perfect for six months now.`,
      },
    ];
    companyTestimonials.forEach((t, idx) => {
      testimonials.push({
        id: mkid(`${company.id}:rev:${idx + 1}`),
        companyId: company.id,
        customerName: t.customerName,
        customerRole: t.customerRole,
        city: t.city,
        serviceName: t.serviceName,
        rating: t.rating,
        quote: t.quote,
        isVerified: true,
        isPublished: true,
        createdAt: daysAgoIso(12 + idx * 5),
      });
    });

    // 8. Blog Posts (all 10 topics)
    BLOG_TOPICS.forEach((b, idx) => {
      blogPosts.push({
        id: mkid(`${company.id}:blog:${idx + 1}`),
        companyId: company.id,
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        contentMarkdown: `## ${b.title}\n\n${b.excerpt}\n\n### Practical Engineering Summary\nRegular preventive inspections keep evaporator heat exchange clean, reduce compressor discharge temperatures, and avoid sudden mid-season failures.\n\n### Key Inspection Steps\n1. Measure return-air vs supply-air temperature split (target 8°C–11°C delta).\n2. Verify condensate drain pitch and clear algae accumulation.\n3. Check outdoor fan motor bearings, electrical lugs, and compressor amperage.\n4. Confirm R32/R410A standing and suction pressures match ambient load.\n\nNeed an on-site check in ${company.city}? Call **${company.primaryPhone}** or schedule a technician visit online.`,
        authorName: 'Siddharth Kulkarni',
        reviewerName: 'Lead HVAC Engineer, Technical Desk',
        category: b.category,
        tags: ['AC Maintenance', 'HVAC Guide', b.category],
        featuredImage: b.image,
        readingMinutes: b.readingMinutes,
        seoTitle: `${b.title} | ${company.name}`,
        metaDescription: b.excerpt,
        status: 'published',
        publishedAt: daysAgoIso(3 + idx * 4),
        updatedAt: daysAgoIso(1 + idx),
      });
    });

    // 9. Notification Templates
    notificationTemplates.push(
      {
        id: mkid(`${company.id}:tpl:new-lead`),
        companyId: company.id,
        eventKey: 'new_lead',
        subject: `[{{companyName}}] New Service Inquiry {{leadCode}} — {{city}}`,
        bodyTemplate: `Customer: {{customerName}}\nPhone: {{phone}}\nService: {{requestedService}}\nLocation: {{locality}}, {{city}} ({{pinCode}})\nIssue: {{problemDescription}}`,
        isActive: true,
      },
      {
        id: mkid(`${company.id}:tpl:booking`),
        companyId: company.id,
        eventKey: 'new_booking',
        subject: `[{{companyName}}] Booking Confirmed {{leadCode}} for {{preferredDate}}`,
        bodyTemplate: `Hello {{customerName}}, your request for {{requestedService}} in {{city}} is logged under reference {{leadCode}}.`,
        isActive: true,
      }
    );
  }

  // Seed realistic historical Sessions, Events, and Leads across the 3 companies
  const sessions: VisitorSessionRecord[] = [];
  const events: ActivityEventRecord[] = [];
  const leads: LeadRecord[] = [];
  const emailNotifications: EmailNotificationRecord[] = [];

  const sampleTraffic: Array<{
    companyId: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
    pageUrl: string;
    source: string;
    device: string;
    browser: string;
    os: string;
    daysAgo: number;
    hoursAgo: number;
    actionEvent?: ActivityEventRecord['eventName'];
    elementName?: string;
    isActive?: boolean;
  }> = [
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      lat: 26.8467,
      lng: 80.9462,
      pageUrl: '/air-condition-service-center-lucknow/',
      source: 'Google Organic',
      device: 'Mobile',
      browser: 'Chrome',
      os: 'Android',
      daysAgo: 0,
      hoursAgo: 0.2,
      actionEvent: 'whatsapp_click',
      elementName: 'Hero WhatsApp CTA',
      isActive: true,
    },
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      lat: 26.854,
      lng: 80.996,
      pageUrl: '/daikin-ac-repair-service-center-lucknow/',
      source: 'Google Organic',
      device: 'Desktop',
      browser: 'Chrome',
      os: 'Windows',
      daysAgo: 0,
      hoursAgo: 0.4,
      actionEvent: 'phone_click',
      elementName: 'Header Call Now',
      isActive: true,
    },
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Kanpur',
      state: 'Uttar Pradesh',
      lat: 26.4499,
      lng: 80.3319,
      pageUrl: '/ac-gas-filling/',
      source: 'Google Ads',
      device: 'Mobile',
      browser: 'Safari',
      os: 'iOS',
      daysAgo: 0,
      hoursAgo: 2,
      actionEvent: 'booking_cta',
      elementName: 'Service Page Book Button',
    },
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Delhi',
      state: 'Delhi',
      lat: 28.6139,
      lng: 77.209,
      pageUrl: '/ac-deep-cleaning/',
      source: 'Direct',
      device: 'Desktop',
      browser: 'Edge',
      os: 'Windows',
      daysAgo: 1,
      hoursAgo: 3,
      actionEvent: 'form_submit',
      elementName: 'Booking Form',
    },
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Noida',
      state: 'Uttar Pradesh',
      lat: 28.5355,
      lng: 77.391,
      pageUrl: '/ac-repair-service-center-gomti-nagar-lucknow/',
      source: 'Google Organic',
      device: 'Mobile',
      browser: 'Chrome',
      os: 'Android',
      daysAgo: 3,
      hoursAgo: 5,
      actionEvent: 'phone_click',
      elementName: 'Floating Call Button',
    },
    {
      companyId: COMPANY_IDS.tenant,
      city: 'Jaipur',
      state: 'Rajasthan',
      lat: 26.9124,
      lng: 75.7873,
      pageUrl: '/blog/how-ac-gas-refilling-works/',
      source: 'Google Organic',
      device: 'Tablet',
      browser: 'Safari',
      os: 'iPadOS',
      daysAgo: 6,
      hoursAgo: 2,
      actionEvent: 'scroll_milestone',
      elementName: 'Scroll 75%',
    },
    {
      companyId: COMPANY_IDS.metrochill,
      city: 'Mumbai',
      state: 'Maharashtra',
      lat: 19.076,
      lng: 72.8777,
      pageUrl: '/air-condition-service-center-mumbai/',
      source: 'Google Organic',
      device: 'Mobile',
      browser: 'Safari',
      os: 'iOS',
      daysAgo: 0,
      hoursAgo: 0.3,
      actionEvent: 'whatsapp_click',
      elementName: 'Floating WhatsApp Button',
      isActive: true,
    },
    {
      companyId: COMPANY_IDS.metrochill,
      city: 'Pune',
      state: 'Maharashtra',
      lat: 18.5204,
      lng: 73.8567,
      pageUrl: '/lg-ac-installation-service-center-pune/',
      source: 'Google Ads',
      device: 'Desktop',
      browser: 'Chrome',
      os: 'macOS',
      daysAgo: 1,
      hoursAgo: 4,
      actionEvent: 'form_submit',
      elementName: 'Book Service Form',
    },
    {
      companyId: COMPANY_IDS.metrochill,
      city: 'Ahmedabad',
      state: 'Gujarat',
      lat: 23.0225,
      lng: 72.5714,
      pageUrl: '/ac-amc/',
      source: 'Referral',
      device: 'Desktop',
      browser: 'Chrome',
      os: 'Windows',
      daysAgo: 5,
      hoursAgo: 6,
      actionEvent: 'email_click',
      elementName: 'Footer Email Link',
    },
    {
      companyId: COMPANY_IDS.apex,
      city: 'Bangalore',
      state: 'Karnataka',
      lat: 12.9716,
      lng: 77.5946,
      pageUrl: '/commercial-ac-servicing/',
      source: 'Google Organic',
      device: 'Desktop',
      browser: 'Chrome',
      os: 'macOS',
      daysAgo: 0,
      hoursAgo: 0.5,
      actionEvent: 'phone_click',
      elementName: 'Commercial CTA Call',
      isActive: true,
    },
    {
      companyId: COMPANY_IDS.apex,
      city: 'Hyderabad',
      state: 'Telangana',
      lat: 17.385,
      lng: 78.4867,
      pageUrl: '/ac-repair/',
      source: 'Google Ads',
      device: 'Mobile',
      browser: 'Chrome',
      os: 'Android',
      daysAgo: 2,
      hoursAgo: 1,
      actionEvent: 'whatsapp_click',
      elementName: 'Service Card WhatsApp',
    },
    {
      companyId: COMPANY_IDS.apex,
      city: 'Chennai',
      state: 'Tamil Nadu',
      lat: 13.0827,
      lng: 80.2707,
      pageUrl: '/ac-deep-cleaning/',
      source: 'Direct',
      device: 'Mobile',
      browser: 'Chrome',
      os: 'Android',
      daysAgo: 8,
      hoursAgo: 3,
      actionEvent: 'booking_cta',
      elementName: 'Hero Book Button',
    },
  ];

  sampleTraffic.forEach((item, idx) => {
    const visitorId = `vis-${1000 + idx}`;
    const sessionId = `sess-${2000 + idx}`;
    const startedAt = daysAgoIso(item.daysAgo, item.hoursAgo);

    sessions.push({
      id: sessionId,
      companyId: item.companyId,
      anonymousId: visitorId,
      sessionToken: `tok-${2000 + idx}`,
      landingPage: item.pageUrl,
      referrer: item.source === 'Google Organic' ? 'https://www.google.com/' : item.source.toLowerCase(),
      trafficSource: item.source,
      device: item.device,
      browser: item.browser,
      os: item.os,
      city: item.city,
      state: item.state,
      country: 'India',
      latitude: item.lat,
      longitude: item.lng,
      durationSeconds: 95 + idx * 24,
      pageViewCount: 2 + (idx % 3),
      isReturning: idx % 3 === 0,
      isActive: Boolean(item.isActive),
      startedAt,
      lastActivityAt: startedAt,
    });

    events.push({
      id: `evt-pv-${idx}`,
      companyId: item.companyId,
      visitorId,
      sessionId,
      leadId: null,
      eventName: 'page_view',
      pageUrl: item.pageUrl,
      pageTitle: 'AC Service & Repair',
      elementName: 'Page Load',
      referrer: item.source,
      trafficSource: item.source,
      device: item.device,
      browser: item.browser,
      os: item.os,
      city: item.city,
      state: item.state,
      country: 'India',
      latitude: item.lat,
      longitude: item.lng,
      occurredAt: startedAt,
    });

    if (item.actionEvent) {
      events.push({
        id: `evt-act-${idx}`,
        companyId: item.companyId,
        visitorId,
        sessionId,
        leadId: null,
        eventName: item.actionEvent,
        pageUrl: item.pageUrl,
        pageTitle: 'AC Service & Repair',
        elementName: item.elementName || 'CTA',
        referrer: item.source,
        trafficSource: item.source,
        device: item.device,
        browser: item.browser,
        os: item.os,
        city: item.city,
        state: item.state,
        country: 'India',
        latitude: item.lat,
        longitude: item.lng,
        occurredAt: new Date(new Date(startedAt).getTime() + 42000).toISOString(),
      });
    }
  });

  // Seed CRM Leads
  const seedLeadsData: Array<{
    code: string;
    companyId: string;
    name: string;
    phone: string;
    email: string;
    city: string;
    locality: string;
    pin: string;
    brand: string;
    type: string;
    service: string;
    desc: string;
    source: LeadRecord['source'];
    landingPage: string;
    staff: string;
    status: LeadRecord['status'];
    daysAgo: number;
  }> = [
    {
      code: 'CLG-1041',
      companyId: COMPANY_IDS.tenant,
      name: 'Vikramaditya Singh',
      phone: '+91-9839120411',
      email: 'vikram.singh@example.com',
      city: 'Lucknow',
      locality: 'Gomti Nagar',
      pin: '226010',
      brand: 'Daikin',
      type: 'Inverter AC',
      service: 'AC Repair',
      desc: 'Indoor unit blinking green light with U4 communication error.',
      source: 'booking_form',
      landingPage: '/daikin-ac-repair-service-center-lucknow/',
      staff: 'Rajesh Kumar',
      status: 'Scheduled',
      daysAgo: 0,
    },
    {
      code: 'CLG-1042',
      companyId: COMPANY_IDS.tenant,
      name: 'Meenakshi Tiwari',
      phone: '+91-9415022188',
      email: 'meenakshi.t@example.com',
      city: 'Lucknow',
      locality: 'Indira Nagar',
      pin: '226016',
      brand: 'LG',
      type: 'Split AC',
      service: 'AC Deep Cleaning',
      desc: 'Two 1.5 Ton LG dual-inverter units need foam-jet wet service before guests arrive.',
      source: 'whatsapp_cta',
      landingPage: '/air-condition-service-center-lucknow/',
      staff: 'Amit Sharma',
      status: 'New',
      daysAgo: 0,
    },
    {
      code: 'CLG-1043',
      companyId: COMPANY_IDS.tenant,
      name: 'Saurabh Agarwal',
      phone: '+91-9919843210',
      email: 'saurabh.agarwal@example.com',
      city: 'Kanpur',
      locality: 'Swaroop Nagar',
      pin: '208002',
      brand: 'Voltas',
      type: 'Split AC',
      service: 'AC Gas Refilling',
      desc: 'Ice forming on suction pipe, low cooling after 20 minutes.',
      source: 'contact_form',
      landingPage: '/ac-gas-filling/',
      staff: 'Rajesh Kumar',
      status: 'Contacted',
      daysAgo: 1,
    },
    {
      code: 'CLG-1044',
      companyId: COMPANY_IDS.tenant,
      name: 'Neha Saxena',
      phone: '+91-9793214560',
      email: 'neha.saxena@example.com',
      city: 'Lucknow',
      locality: 'Hazratganj',
      pin: '226001',
      brand: 'Blue Star',
      type: 'Cassette AC',
      service: 'Commercial AC Servicing',
      desc: 'Boutique showroom 3-Ton cassette AC drain tray overflowing.',
      source: 'phone_cta',
      landingPage: '/blue-star-ac-repair-service-center-lucknow/',
      staff: 'Deepak Verma',
      status: 'In Progress',
      daysAgo: 2,
    },
    {
      code: COMPANY_IDS.tenant === COMPANY_IDS.tenant ? 'CLG-1045' : 'CLG-1045',
      companyId: COMPANY_IDS.tenant,
      name: 'Rohan Malhotra',
      phone: '+91-9811432098',
      email: 'rohan.m@example.com',
      city: 'Noida',
      locality: 'Sector 62',
      pin: '201309',
      brand: 'Hitachi',
      type: 'Split AC',
      service: 'AC Installation',
      desc: 'Relocated 2-Ton split AC requires copper piping + core drilling.',
      source: 'booking_form',
      landingPage: '/ac-installation/',
      staff: 'Amit Sharma',
      status: 'Completed',
      daysAgo: 4,
    },
    {
      code: 'MCH-2011',
      companyId: COMPANY_IDS.metrochill,
      name: 'Karan Deshpande',
      phone: '+91-9820114499',
      email: 'karan.d@example.com',
      city: 'Mumbai',
      locality: 'Andheri West',
      pin: '400053',
      brand: 'Daikin',
      type: 'Inverter AC',
      service: 'AC Repair',
      desc: 'Outdoor unit noisy during startup, cooling drops in afternoon.',
      source: 'booking_form',
      landingPage: '/daikin-ac-repair-service-center-mumbai/',
      staff: 'Sandeep Patil',
      status: 'New',
      daysAgo: 0,
    },
    {
      code: 'MCH-2012',
      companyId: COMPANY_IDS.metrochill,
      name: 'Shruti Joshi',
      phone: '+91-9823456712',
      email: 'shruti.joshi@example.com',
      city: 'Pune',
      locality: 'Baner',
      pin: '411045',
      brand: 'LG',
      type: 'Split AC',
      service: 'AC Installation',
      desc: 'New 1.5 Ton LG split installation in 4th floor apartment.',
      source: 'booking_form',
      landingPage: '/lg-ac-installation-service-center-pune/',
      staff: 'Prashant More',
      status: 'Scheduled',
      daysAgo: 1,
    },
    {
      code: 'APX-3011',
      companyId: COMPANY_IDS.apex,
      name: 'Arvind Subramanian',
      phone: '+91-9845098123',
      email: 'arvind.s@example.com',
      city: 'Bangalore',
      locality: 'Indiranagar',
      pin: '560038',
      brand: 'Mitsubishi Electric',
      type: 'Commercial HVAC',
      service: 'Annual Maintenance Contracts',
      desc: '6-unit VRF office floor preventive maintenance contract inquiry.',
      source: 'contact_form',
      landingPage: '/commercial-ac-servicing/',
      staff: 'Karthik Rao',
      status: 'Follow-up',
      daysAgo: 0,
    },
  ];

  seedLeadsData.forEach((l, idx) => {
    const createdAt = daysAgoIso(l.daysAgo, idx % 4);
    const id = `lead-${3000 + idx}`;
    leads.push({
      id,
      leadCode: l.code,
      companyId: l.companyId,
      customerName: l.name,
      phone: l.phone,
      whatsapp: l.phone.replace(/\D/g, ''),
      email: l.email,
      city: l.city,
      locality: l.locality,
      pinCode: l.pin,
      acBrand: l.brand,
      acType: l.type,
      requestedService: l.service,
      problemDescription: l.desc,
      preferredDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      preferredTime: '11:00 AM – 01:00 PM',
      source: l.source,
      landingPage: l.landingPage,
      assignedStaff: l.staff,
      status: l.status,
      notes: [
        {
          id: `note-${idx}`,
          leadId: id,
          authorName: 'Dispatch Desk',
          note: `Logged from ${l.landingPage} (${l.source}).`,
          createdAt,
        },
      ],
      followUpDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      createdAt,
      updatedAt: createdAt,
    });

    emailNotifications.push({
      id: `notif-${idx}`,
      companyId: l.companyId,
      leadId: id,
      recipient: l.companyId === COMPANY_IDS.tenant
        ? 'info@ziaircooling.in'
        : l.companyId === COMPANY_IDS.metrochill
        ? 'info@ziaircooling.in'
        : 'care@apexthermocare.in',
      subject: `New Service Inquiry ${l.code} — ${l.service} (${l.city})`,
      provider: process.env.RESEND_API_KEY ? 'resend' : 'queued-local',
      status: process.env.RESEND_API_KEY ? 'sent' : 'unconfigured',
      errorMessage: process.env.RESEND_API_KEY
        ? ''
        : 'RESEND_API_KEY not configured — logged in notification queue.',
      sentAt: createdAt,
    });
  });

  return {
    companies: SEED_COMPANIES,
    acTypes,
    services,
    brands,
    locations,
    localities,
    pages,
    seoKeywords,
    searchConsoleMetrics: [],
    redirects: [
      {
        id: mkid('metrochill:redir:1'),
        companyId: COMPANY_IDS.tenant,
        fromSlug: 'ac-service-mumbai',
        toSlug: 'air-condition-service-center-mumbai',
        statusCode: 301,
        createdAt: daysAgoIso(30),
      },
      {
        id: mkid('metrochill:redir:2'),
        companyId: COMPANY_IDS.tenant,
        fromSlug: 'ac-deep-cleaning-service-center-mumbai',
        toSlug: 'ac-cleaning-service-center-mumbai',
        statusCode: 301,
        createdAt: daysAgoIso(30),
      },
    ],
    faqs,
    testimonials,
    blogPosts,
    sessions,
    events,
    leads,
    emailNotifications,
    notificationTemplates,
    users: [], // Initial Super Admin is claimed cleanly via /admin/login bootstrap or ADMIN_PASSCODE
    auditLogs: [
      {
        id: mkid('system:audit:init:1'),
        companyId: null,
        actorEmail: 'system@climacare-platform',
        action: 'PLATFORM_SEEDED',
        entityType: 'system',
        entityId: 'init',
        details: { companies: 3, brandsPerCompany: 19, citiesPerCompany: 12 },
        createdAt: daysAgoIso(1),
      },
    ],
    reportSchedules: [
      {
        id: mkid('coolcraft:sched:1'),
        companyId: COMPANY_IDS.tenant,
        reportType: 'Weekly Leads & Conversion Summary',
        frequency: 'weekly',
        recipientEmail: 'info@ziaircooling.in',
        format: 'pdf',
        isActive: true,
        createdAt: daysAgoIso(10),
      },
    ],
    serviceJobs: [],
  };
}

export type ServiceSummary = {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  href: string;
};

export type AudienceSummary = {
  slug: string;
  title: string;
  summary: string;
  tension: string;
  href: string;
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/who-we-serve", label: "Who We Serve" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const contactInfo = {
  phone: "(310) 963-8114",
  email: "info@ap-homeconcierge.com",
  hours: "Monday – Saturday, 8 am – 5 pm PST",
};

export const trustBarItems = [
  "Founder-led",
  "West LA coverage",
  "100% satisfaction guarantee",
  "Mon–Sat availability",
  "Custom packages",
];

export const services: ServiceSummary[] = [
  {
    slug: "maintenance-needs",
    title: "Maintenance",
    summary:
      "We schedule and meet repairmen, handle pest control, pool care, gardening, plumbing, utilities, and accept deliveries — so you never have to.",
    includes: [
      "Scheduling and meeting repairmen",
      "Pool, garden, and pest control",
      "Internet and cable technicians",
      "Accepting deliveries",
    ],
    href: "/services/home-watch-readiness",
  },
  {
    slug: "declutter-organize",
    title: "De-Clutter & Organize",
    summary:
      "General and deep cleaning, closet and cupboard organization. Every home is best kept clean at all times.",
    includes: [
      "General and deep cleaning",
      "Closet and cupboard de-cluttering",
      "Pre-arrival home preparation",
      "Seasonal refreshes",
    ],
    href: "/services/vendor-coordination-maintenance",
  },
  {
    slug: "project-oversight",
    title: "Project Oversight",
    summary:
      "From high-value art installations to full renovations — we procure bids, supervise workers, and manage contractors on your behalf.",
    includes: [
      "Art installation coordination",
      "Renovation supervision",
      "Contractor management",
      "Progress updates",
    ],
    href: "/services/project-oversight",
  },
  {
    slug: "office-assistant",
    title: "Office Assistant",
    summary:
      "We pay your bills, clear your P.O. Box, organize home files, set appointments, and handle bookkeeping.",
    includes: [
      "Bill payment and utilities",
      "Accounting and bookkeeping",
      "P.O. Box and mail handling",
      "File organization and appointments",
    ],
    href: "/services/household-admin-logistics",
  },
  {
    slug: "airbnb-management",
    title: "Airbnb Management",
    summary:
      "For every Airbnb owner with properties in LA — we handle maintenance, cleaning, and turnover between bookings.",
    includes: [
      "Pre and post-booking cleaning",
      "Turnover coordination",
      "Supply restocking",
      "Guest-ready inspections",
    ],
    href: "/services/airbnb-turnover-support",
  },
];

export const audienceProfiles: AudienceSummary[] = [
  {
    slug: "out-of-town-owners",
    title: "Out-of-Town Owners",
    summary:
      "You own property in LA but live elsewhere. We make ownership simple, stress-free, and enjoyable.",
    tension:
      "Your home requires care and maintenance, and with a busy schedule, managing it from afar isn't realistic.",
    href: "/who-we-serve/out-of-town-owners",
  },
  {
    slug: "overseas-owners",
    title: "Overseas Owners",
    summary:
      "Whether you're in Europe, Asia, or Australia — your LA home stays immaculate and ready for your arrival.",
    tension:
      "Connect with us via Skype or WhatsApp to view progress and see your property in real time.",
    href: "/who-we-serve/overseas-owners",
  },
  {
    slug: "second-home-owners",
    title: "Second-Home Owners",
    summary:
      "Arrive to a home that's been cared for — not a to-do list. We keep it maintained between visits.",
    tension:
      "Traveling between homes is tough. Leave yours in dedicated, trustworthy hands.",
    href: "/who-we-serve/second-home-owners",
  },
  {
    slug: "airbnb-owners",
    title: "Airbnb Owners",
    summary:
      "Renting out your LA property? We handle maintenance, cleaning, and being your on-the-ground assistant.",
    tension:
      "Tell us when you need us there and we will be there.",
    href: "/who-we-serve/airbnb-owners",
  },
];

export const pricingTiers = [
  {
    name: "Essential",
    summary:
      "Routine property visits, delivery handling, and a reliable local contact for your home.",
    features: [
      "Scheduled property visits",
      "Delivery acceptance",
      "Issue reporting",
      "Monthly summary",
    ],
  },
  {
    name: "Concierge",
    summary:
      "Full vendor coordination, arrival prep, admin support, and priority response for busy owners.",
    features: [
      "All Essential features",
      "Vendor coordination",
      "Pre-arrival preparation",
      "Admin and bill support",
    ],
  },
  {
    name: "Estate",
    summary:
      "Project management, contractor oversight, and hands-on coordination for complex properties.",
    features: [
      "All Concierge features",
      "Project and contractor oversight",
      "Art installation coordination",
      "Custom reporting schedule",
    ],
  },
];

export const standards = [
  "100% satisfaction guarantee",
  "Dedicated local team",
  "Real-time progress updates",
  "Custom packages for every home",
  "Responsive communication",
];

export const serviceAreas = [
  "Bel Air",
  "Beverly Hills",
  "Brentwood",
  "Pacific Palisades",
  "Santa Monica",
  "Malibu",
];

export const processSteps = [
  {
    step: "01",
    title: "Submit your request",
    description:
      "Click the button, fill out the short form, or call us at (310) 963-8114.",
  },
  {
    step: "02",
    title: "Choose your package",
    description:
      "We'll customize a package that fits your needs, your lifestyle, and your budget.",
  },
  {
    step: "03",
    title: "Pick your start date",
    description:
      "We get to work. Your home is in our hands — cared for like our own.",
  },
];

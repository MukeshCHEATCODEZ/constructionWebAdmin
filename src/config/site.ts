export interface SiteServiceConfig {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timelineEstimate: string;
  icon: "home" | "building2" | "hammer" | "paintRoller" | "hardHat";
  imageUrl: string;
  imageAlt: string;
}

export const siteConfig = {
  company: {
    name: "Ironclad Builders & Contractors",
    shortName: "Ironclad Builders",
    legalName: "Ironclad Builders & Civil Contractors Pvt. Ltd.",
    tagline: "Precision Built. Delivered On Schedule.",
    subTagline:
      "Licensed residential, commercial, and structural construction engineered for lasting value and zero-surprise handovers.",
    licenseNumber: "GC-LIC #884920-A",
    establishedYear: 2008,
    yearsExperience: 18,
    projectsCompleted: 240,
    happyClients: 215,
    onTimeRate: "98%",
  },

  contact: {
    phoneDisplay: "+1 (555) 234-8910",
    phoneHref: "tel:+15552348910",
    whatsappNumber: "15552348910", // digits only with country code, no '+'
    whatsappDefaultMessage:
      "Hello! I'd like to discuss a construction project and request a free site consultation.",
    email: "estimates@ironcladbuilders.example.com",
    address: {
      street: "480 Industrial Parkway, Suite 210",
      city: "Austin",
      state: "TX",
      postalCode: "78745",
      country: "US",
      full: "480 Industrial Parkway, Suite 210, Austin, TX 78745",
    },
    geo: {
      latitude: 30.2145,
      longitude: -97.7689,
    },
    googleMapsLink: "https://maps.google.com/?q=30.2145,-97.7689",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=30.2145,-97.7689&z=14&output=embed",
    openingHours: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:30", closes: "18:00" },
      { days: ["Saturday"], opens: "08:30", closes: "14:00" },
    ],
    hoursDisplay: "Mon–Fri: 7:30 AM – 6:00 PM · Sat: 8:30 AM – 2:00 PM",
  },

  // Local SEO target cities & neighborhoods
  serviceAreas: [
    "Austin",
    "Round Rock",
    "Cedar Park",
    "Westlake Hills",
    "Lakeway",
    "Georgetown",
    "Pflugerville",
    "Dripping Springs",
  ],

  social: {
    instagram: "https://instagram.com/ironcladbuilders",
    linkedin: "https://linkedin.com/company/ironcladbuilders",
    facebook: "https://facebook.com/ironcladbuilders",
    youtube: "https://youtube.com/@ironcladbuilders",
  },

  hero: {
    eyebrow: "LICENSED GENERAL CONTRACTOR · RESIDENTIAL & COMMERCIAL",
    headline: "We Build Structures That Outlast Trends.",
    description:
      "From ground-up custom homes and commercial spaces to complex structural renovations — transparent BOQs, daily site updates, and guaranteed handover dates.",
    imageUrl: "/images/mock/hero.jpg",
    imageAlt: "Modern commercial construction site with steel framing and crane at golden hour",
  },

  about: {
    eyebrow: "OUR STORY & LEADERSHIP",
    headline: "18 Years of Honest Steel, Concrete, and Accountability.",
    lead: "Founded in 2008 by structural engineer Marcus Vance, Ironclad Builders started with a simple promise: never leave a client guessing about cost, quality, or timeline.",
    body: "Too many construction projects stall due to vague estimates and fragmented subcontractors. We run an integrated, engineer-led team with fixed-milestone schedules, weekly photo & video logs, and direct access to your project lead.",
    founderName: "Marcus Vance, PE",
    founderRole: "Founder & Principal Structural Engineer",
    imageUrl: "/images/mock/about.jpg",
    imageAlt: "Senior construction engineer reviewing architectural blueprints on site",
    highlights: [
      "Fixed-price contracts with itemized Bill of Quantities",
      "Dedicated on-site civil engineer & safety supervisor",
      "10-year structural warranty & 1-year workmanship cover",
      "Full permit, municipal approval & code compliance handling",
    ],
  },

  services: [
    {
      slug: "residential-construction",
      title: "Residential Construction",
      shortTitle: "Residential",
      tagline: "Custom homes, duplexes, and architectural villas built turnkey.",
      description:
        "Complete ground-up home construction managed from soil testing and foundation engineering through roofing, MEP systems, and final handover.",
      deliverables: [
        "Soil investigation & structural engineering",
        "RCC & steel frame construction",
        "Complete plumbing, electrical & HVAC rough-ins",
        "Waterproofing, insulation & exterior facade",
      ],
      timelineEstimate: "8–14 months",
      icon: "home",
      imageUrl: "/images/mock/residential.jpg",
      imageAlt: "Completed custom contemporary residential home with timber and concrete facade",
    },
    {
      slug: "commercial-buildings",
      title: "Commercial Buildings",
      shortTitle: "Commercial",
      tagline: "Office complexes, retail spaces, and industrial facilities.",
      description:
        "Code-compliant commercial construction engineered for durability, ADA accessibility, fire safety, and fast-track occupancy.",
      deliverables: [
        "Steel & concrete commercial framing",
        "Fire-rated assemblies & life-safety systems",
        "High-load slabs & parking infrastructure",
        "Commercial MEP & energy-efficient glazing",
      ],
      timelineEstimate: "6–18 months",
      icon: "building2",
      imageUrl: "/images/mock/commercial.jpg",
      imageAlt: "Modern glass and steel commercial office building",
    },
    {
      slug: "renovation",
      title: "Renovation & Remodeling",
      shortTitle: "Renovation",
      tagline: "Full-gut transformations, additions, and structural upgrades.",
      description:
        "Breathe new life into aging residential or commercial properties with load-bearing wall removals, second-story additions, and modern layouts.",
      deliverables: [
        "Structural demolition & beam retrofitting",
        "Home extensions & ADU additions",
        "Electrical panel & plumbing re-piping",
        "Facade modernization & roof replacement",
      ],
      timelineEstimate: "2–6 months",
      icon: "hammer",
      imageUrl: "/images/mock/renovation.jpg",
      imageAlt: "Architectural renovation plans and interior framing transformation",
    },
    {
      slug: "interior-fit-out",
      title: "Interior Fit-Out",
      shortTitle: "Interior Fit-Out",
      tagline: "Turnkey commercial offices, clinics, hospitality, and luxury homes.",
      description:
        "Precision millwork, acoustic partitions, custom lighting, and stone/tile installations executed to architectural drawings.",
      deliverables: [
        "Custom joinery, cabinetry & acoustic ceilings",
        "Commercial-grade flooring & stone masonry",
        "Smart lighting & data cabling integration",
        "Final snagging & deep handover cleaning",
      ],
      timelineEstimate: "6–14 weeks",
      icon: "paintRoller",
      imageUrl: "/images/mock/interior.jpg",
      imageAlt: "High-end architectural interior fit-out with custom millwork and lighting",
    },
    {
      slug: "structural-work",
      title: "Structural Work & Foundations",
      shortTitle: "Structural Work",
      tagline: "Foundations, retaining walls, steel erection, and underpinning.",
      description:
        "Heavy civil and structural execution for complex terrain, deep foundations, post-tension slabs, and seismic/load retrofits.",
      deliverables: [
        "Deep piers, grade beams & post-tension slabs",
        "Structural steel fabrication & erection",
        "Retaining walls & hillside stabilization",
        "Foundation underpinning & crack remediation",
      ],
      timelineEstimate: "4–16 weeks",
      icon: "hardHat",
      imageUrl: "/images/mock/structural.jpg",
      imageAlt: "Structural steel and reinforced concrete foundation work on site",
    },
  ] satisfies SiteServiceConfig[],

  processSteps: [
    {
      step: "01",
      title: "Consultation",
      duration: "Week 1",
      description:
        "Free on-site visit or drawing review. We assess feasibility, site conditions, and your target budget.",
    },
    {
      step: "02",
      title: "Design & BOQ",
      duration: "Weeks 2–4",
      description:
        "Architectural coordination, structural calculations, and a line-by-line fixed-price Bill of Quantities.",
    },
    {
      step: "03",
      title: "Approval",
      duration: "Weeks 4–8",
      description:
        "We handle municipal building permits, HOA submissions, engineering stamps, and utility clearances.",
    },
    {
      step: "04",
      title: "Construction",
      duration: "Scheduled",
      description:
        "Dedicated site supervisor, strict QA/QC checkpoints, and weekly photo/progress reports sent to you.",
    },
    {
      step: "05",
      title: "Handover",
      duration: "Final Week",
      description:
        "Joint 100-point snag inspection, as-built drawings, warranty certificate, and keys handed over on time.",
    },
  ],

  budgetRanges: [
    "Under $50,000",
    "$50,000 – $150,000",
    "$150,000 – $350,000",
    "$350,000 – $750,000",
    "$750,000+",
    "Not sure yet — need estimate",
  ],

  beforeAfter: {
    title: "1970s Ranch → Modern Open-Concept Residence",
    location: "Westlake Hills, Austin",
    duration: "14 Weeks",
    summary:
      "Removed two load-bearing walls with a recessed steel I-beam, re-wired and re-plumbed the entire footprint, and added custom white oak millwork.",
    beforeImageUrl: "/images/mock/before.jpg",
    beforeAlt: "Interior room prior to structural renovation showing dated framing and layout",
    afterImageUrl: "/images/mock/after.jpg",
    afterAlt: "Completed modern open-concept living space after structural renovation",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}

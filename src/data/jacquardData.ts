export interface DriveSystem {
  id: "type-1" | "type-2" | "type-3";
  typeLabel: string;
  title: string;
  subtitle: string;
  hooks: string;
  hookNote: string;
  image: string;
  fallbackTitle: string;
  features: string[];
  whatsappPrefill: string;
}

export const JACQUARD_BUSINESS = {
  name: "JACQUARD TECH",
  tagline: "Electronic Jacquard Manufacturers",
  subtagline: "Precision Technology. Proven Performance.",
  heroTrio: "PRECISION. PERFORMANCE. PERFECTION.",
  excellenceSlogan: "BUILT FOR PERFORMANCE. ENGINEERED FOR EXCELLENCE.",
  closingSlogan: "INNOVATION. PRECISION. PERFORMANCE. THAT'S JACQUARD TECH.",
  rating: "4.9",
  reviewCount: "7 Google reviews",
  experience: "10+",
  sinceYear: "2011",
  machinesRunning: "500+",
  address:
    "5/179-1, Kosaripatti, Kannanderi Post, Sankari Tk, Salem District, Tamil Nadu – 637102",
  mapsUrl: "https://maps.app.goo.gl/2fa9qtCaveyxutJe7",
  email: "jacqteeeqq@gmail.com",
  contacts: [
    {
      name: "Selvaraj Kuppusamy",
      role: "Sales & Technical Director",
      displayPhone: "99651 05205",
      telHref: "tel:+919965105205",
      whatsappNumber: "919965105205",
    },
    {
      name: "Sathish Pachamuthu",
      role: "Manufacturing & Support",
      displayPhone: "88706 16114",
      telHref: "tel:+918870616114",
      whatsappNumber: "918870616114",
    },
  ],
  hours: [
    { day: "Mon – Wed", time: "9:00 AM – 6:30 PM", open: true },
    { day: "Thursday", time: "9:00 AM – 6:00 PM", open: true },
    { day: "Fri – Sat", time: "9:00 AM – 6:30 PM", open: true },
    { day: "Sunday", time: "Closed", open: false },
  ],
  highlightsRibbon: [
    "Precision Engineering",
    "Premium Quality",
    "Low Power Consumption",
    "Easy Maintenance",
    "Long Life Durability",
  ],
  availableHooks: ["640", "960", "1536", "2048", "3072", "5000"],
};

export const DRIVE_SYSTEMS: DriveSystem[] = [
  {
    id: "type-1",
    typeLabel: "TYPE - 1",
    title: "Eight Cam Drive System",
    subtitle:
      "High speed performance with precision and durability for continuous textile production.",
    hooks: "1536+ Hooks",
    hookNote: "Customizable up to 5000+ hooks",
    image: "/type-1-eight-cam.jpg",
    fallbackTitle: "TYPE - 1 : Eight Cam Drive System",
    features: [
      "High-speed eight cam drive architecture",
      "High precision & consistent repeatable output",
      "Reliable industrial-grade components for long life",
      "High productivity & uniform shed consistency",
      "User-friendly maintenance with low downtime",
      "Low power consumption across continuous shifts",
    ],
    whatsappPrefill:
      "Hello JACQUARD TECH, I would like a quote for the TYPE - 1: Eight Cam Drive System (1536+ Hooks).",
  },
  {
    id: "type-2",
    typeLabel: "TYPE - 2",
    title: "Cam With Chain Drive System",
    subtitle:
      "Ideal for versatile weaving needs with compact performance and dependable chain-cam drive.",
    hooks: "960+ Hooks",
    hookNote: "Customizable from 640 to 3072+ hooks",
    image: "/type-2-cam-chain.jpg",
    fallbackTitle: "TYPE - 2 : Cam With Chain Drive System",
    features: [
      "Compact cam with precision chain drive mechanism",
      "Ideal for versatile saree, dhoti & furnishing weaves",
      "Enclosed amber protective hood for clean operation",
      "Balanced shedding motion with low vibration",
      "Easy chain tensioning & rapid service access",
      "Energy-efficient drive for cost-saving operation",
    ],
    whatsappPrefill:
      "Hello JACQUARD TECH, I would like a quote for the TYPE - 2: Cam With Chain Drive System.",
  },
  {
    id: "type-3",
    typeLabel: "TYPE - 3",
    title: "Gear Drive System",
    subtitle:
      "Manual operation with robust build for consistent results and uninterrupted performance.",
    hooks: "640+ Hooks",
    hookNote: "Customizable as per your requirement",
    image: "/type-3-gear-drive.jpg",
    fallbackTitle: "TYPE - 3 : Gear Drive System",
    features: [
      "Gear-driven mechanism for smooth & stable operation",
      "High precision pattern control and repeatability",
      "Durable, robust build with heavy-duty components",
      "High productivity at sustained weaving speeds",
      "Compact design with easy maintenance access",
      "Low power consumption for economical operation",
    ],
    whatsappPrefill:
      "Hello JACQUARD TECH, I would like a quote for the TYPE - 3: Gear Drive System (640+ Hooks).",
  },
];

export const ELECTRONIC_JACQUARD_DETAILS = [
  {
    title: "Smart Electronics",
    description:
      "Advanced electronic technology for accurate pattern control and seamless performance.",
    icon: "Cpu",
  },
  {
    title: "Wide Application",
    description:
      "Suitable for diverse weaving requirements across a wide range of textiles.",
    icon: "Grid",
  },
  {
    title: "High Productivity",
    description:
      "Designed to boost productivity and enhance operational efficiency.",
    icon: "TrendingUp",
  },
  {
    title: "Premium Quality",
    description:
      "Manufactured with high quality materials and strict quality control standards.",
    icon: "Award",
  },
];

export const ENGINEERING_ADVANTAGES = [
  {
    title: "High Speed Performance",
    description: "Engineered for superior speed and efficiency.",
  },
  {
    title: "Precision & Reliability",
    description: "Built with precision for consistent and reliable performance.",
  },
  {
    title: "Low Power Consumption",
    description: "Energy efficient design for cost saving operation.",
  },
  {
    title: "User Friendly Operation",
    description: "Easy to operate with intuitive controls.",
  },
  {
    title: "Easy Maintenance",
    description: "Simple maintenance for smooth and trouble free working.",
  },
  {
    title: "Long Life Durability",
    description: "High quality components for long lasting durability.",
  },
];

export const WHY_JACQUARD_TECH = [
  {
    number: "01",
    title: "Custom Hook Builds",
    description:
      "Available hooks up to 640, 960, 1536, 2048, 3072, 5000 etc., engineered to match your loom width and weave.",
  },
  {
    number: "02",
    title: "Proven Field Track Record",
    description:
      "Over 10+ years of manufacturing heritage since 2011 with 500+ machines running successfully in the market.",
  },
  {
    number: "03",
    title: "Experienced Technicians",
    description:
      "Direct installation guidance, hook calibration, and responsive technical service from our Sankari, Salem team.",
  },
  {
    number: "04",
    title: "Value-Driven Pricing",
    description:
      "Direct-from-manufacturer pricing combining robust steel construction, low power draw, and minimal maintenance.",
  },
];

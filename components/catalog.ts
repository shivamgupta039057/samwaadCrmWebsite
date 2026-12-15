export const products = [
  {
    id: "crm",
    name: "Samvaad CRM",
    icon: "leads",
    short: "CRM",
    summary: "Manage leads and follow-ups",
    features: [
      "Meta and WhatsApp lead sync",
      "Google Sheets imports",
      "Call follow-ups and automated workflows",
    ],
  },
  {
    id: "software",
    name: "Counselling Software",
    icon: "cap",
    short: "Software",
    summary: "Compare colleges and cutoffs",
    features: [
      "NEET results by year, state and category",
      "College fees, seats and course details",
      "Counselling notices and round tracking",
    ],
  },
  {
    id: "extension",
    name: "Choice Filling Extension",
    icon: "puzzle",
    short: "Extension",
    summary: "Auto-fill choices on the MCC portal",
    features: [
      "Spreadsheet upload and preview",
      "Automatic choice entry in sheet order",
      "Upload history and credit balance",
    ],
  },
] as const;

export type ProductId = (typeof products)[number]["id"];
export const allIds = products.map((p) => p.id);
export const packs = [
  { name: "Starter", credits: 10, price: "₹499" },
  { name: "Growth", credits: 30, price: "₹1,299" },
  { name: "Pro", credits: 75, price: "₹2,499" },
] as const;
export const contact = "hello@samvaadcrm.com";
export const sources = [
  { name: "WhatsApp", logo: "whatsapp", description: "Sync incoming enquiries and automate follow-ups." },
  { name: "Meta Ads", logo: "meta", description: "Bring new leads from your ad campaigns into the CRM." },
  { name: "Facebook", logo: "facebook", description: "Assign form enquiries to the right counsellor." },
  {
    name: "Google Sheets",
    logo: "sheets",
    description: "Import lead lists and start workflows automatically.",
  },
];

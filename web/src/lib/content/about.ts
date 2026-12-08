export interface Milestone {
  label: string;
  title: string;
  body: string;
}

export const milestones: Milestone[] = [
  {
    label: "Beginning",
    title: "One undertaking in Ethiopia",
    body: "The group's business started small in Ethiopia — services and products sold, delivered and repeated until the reputation carried further than any single contract.",
  },
  {
    label: "Diversification",
    title: "Construction, agriculture and trade",
    body: "Construction, construction management and consultancy grew alongside agro-industry, tourism, mining and logistics — a portfolio rather than a single trade.",
  },
  {
    label: "Kampala",
    title: "A regional base",
    body: "The group's East African office sits on Gabba Road in Kampala, coordinating supply, financing and project work across the region.",
  },
  {
    label: "South Sudan",
    title: "University expansion at Bor",
    body: "A USD 417M subcontract on the Dr. John Garang Memorial University expansion, within an USD 869M programme promoted by Intertorco Europe.",
  },
  {
    label: "Today",
    title: "Three countries, one standard",
    body: "Ethiopia, Uganda and South Sudan — a Grade I general contractor with in-house financing, design and construction capability.",
  },
];

export const vision =
  "To be East Africa's most customer-centric company, delivering quality products and services sustainably.";

export const mission =
  "Enabling economic growth through engineering, construction, financing, agro-industry and related sectors.";

export interface Value {
  number: string;
  title: string;
  body: string;
}

export const values: Value[] = [
  {
    number: "01",
    title: "Innovation",
    body: "We look for better products, better methods and better designs — and adopt them on site, not just in strategy documents.",
  },
  {
    number: "02",
    title: "Competitiveness",
    body: "Outstanding products and unsurpassed service at premium value, so the group stays the obvious choice in a crowded market.",
  },
  {
    number: "03",
    title: "Consumer focus",
    body: "We improve quality and organisational structure continuously to match, and then exceed, what clients expect.",
  },
  {
    number: "04",
    title: "Dedication & accountability",
    body: "We commit to results and hold ourselves answerable for them — financial, technical and reputational.",
  },
  {
    number: "05",
    title: "Creativity & diversity",
    body: "A socially and environmentally responsible organisation that rewards the breadth of thinking it depends on.",
  },
  {
    number: "06",
    title: "Courage",
    body: "Acting with courage, challenging the status quo and finding new ways for the group and its people to grow.",
  },
];

export const leadership = {
  name: "Sintayehu Tesfaye",
  role: "Managing Director",
  quote:
    "Our goal is always to build growth, be competitive, establish an outstanding workplace and become a centre of excellence.",
  paragraphs: [
    "To the management team and staff of Weyra Group: your hard work, dedication and contribution to our undertakings have been essential to our success. We will keep investing in our infrastructure, in training, and in the partnerships that let us meet what our clients actually need.",
    "As an organisation we will keep looking for ways to be more effective, more efficient and more competitive — and I encourage everyone in the group to look for those ways with us.",
  ],
};

export interface StructureFunction {
  label: string;
  title: string;
  body: string;
}

export const structure = {
  oversight: "Board of Directors",
  executive: "Managing Director",
  functions: [
    {
      label: "01",
      title: "Projects & engineering",
      body: "Feasibility and design, construction management, quality control, safety, reporting and change management.",
    },
    {
      label: "02",
      title: "Finance & administration",
      body: "Project financing and mobilisation, accounting, human resources, procurement and materials administration.",
    },
    {
      label: "03",
      title: "Commercial & agro-industry",
      body: "Estate development, bulk supply contracts, import and export, and regional partner relationships.",
    },
  ] satisfies StructureFunction[],
};

export interface License {
  name: string;
  jurisdiction: string;
  note: string;
}

export const licenses: License[] = [
  {
    name: "Company registration",
    jurisdiction: "Uganda",
    note: "Weyra Engineering & General Trading Ltd, registered and operating from Kampala.",
  },
  {
    name: "Company registration",
    jurisdiction: "South Sudan",
    note: "Registration supporting the group's project work and subcontracting in Bor.",
  },
  {
    name: "Grade I general contractor",
    jurisdiction: "Ethiopia",
    note: "Contractor grading covering roads, bridges, public buildings and real estate.",
  },
  {
    name: "Trade licences & tax clearance",
    jurisdiction: "Ethiopia · Uganda · South Sudan",
    note: "Renewed annually; current certificates held by the group's finance office.",
  },
  {
    name: "COMESA membership",
    jurisdiction: "Regional",
    note: "Access and preferential treatment across the Common Market for Eastern and Southern Africa.",
  },
  {
    name: "AGOA market access",
    jurisdiction: "United States",
    note: "Qualifying Sub-Saharan African access into the US market for eligible goods.",
  },
];

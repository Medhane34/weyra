export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  factNote?: string;
}

export const stats: Stat[] = [
  {
    id: "countries",
    value: 3,
    label: "Countries of operation",
    factNote: "Ethiopia, Uganda and South Sudan per the 2026 company profile.",
  },
  {
    id: "years",
    value: 20,
    suffix: "+",
    label: "Years building in East Africa",
    factNote:
      "Client to confirm: the profile cites both “two decades” and “more than three decades”.",
  },
  {
    id: "land",
    value: 62000,
    suffix: " ha",
    label: "Land under agro development",
    factNote:
      "Client to confirm: 1,000 ha Mizan + 6,000 ha Gambela + 10,000 ha Somali + ~45,000 ha Somali/Afar.",
  },
  {
    id: "contract",
    value: 417,
    prefix: "USD ",
    suffix: "M",
    label: "Largest secured subcontract",
    factNote:
      "Dr. John Garang Memorial University expansion, Bor — within a USD 869M programme.",
  },
];

export interface Service {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  href: string;
}

export const services: Service[] = [
  {
    number: "01",
    title: "Project Study & Research",
    description:
      "Feasibility, market and technical studies for large projects — demand, site, cost and delivery tested before construction is committed.",
    capabilities: [
      "Market & demand studies",
      "Technical feasibility",
      "Cost & financial modelling",
      "Lender-ready reports",
    ],
    href: "/services#research",
  },
  {
    number: "02",
    title: "Import & Export",
    description:
      "Commodity lines in and out of the region: cement, bitumen, sugar, seed oils and steel imported; coffee, oilseeds and spices exported and documented.",
    capabilities: [
      "Cement & bitumen",
      "Sugar & seed oils",
      "Metals & steel",
      "Export commodities",
    ],
    href: "/services#import-export",
  },
  {
    number: "03",
    title: "Engineering & Construction",
    description:
      "Grade I general contractor for roads, dams, bridges, universities and real estate — with construction management and consultancy in-house.",
    capabilities: [
      "Roads & highways",
      "Dams & water infrastructure",
      "Bridges & transport structures",
      "Universities & public buildings",
    ],
    href: "/services#engineering",
  },
  {
    number: "04",
    title: "Project Financing & Consultancy",
    description:
      "Financial structuring and mobilisation across long, medium and short-term horizons — the short term covering the three to twelve months a contract runs from award to settlement.",
    capabilities: [
      "Feasibility & design studies",
      "Finance mobilisation",
      "Short, medium & long term",
      "Project structuring & advisory",
    ],
    href: "/services#financing",
  },
  {
    number: "05",
    title: "Agro-Industry",
    description:
      "Integrated crop development across the Ethiopian highlands — coffee, cotton, palm oil, rice, sesame and spices, with processing and export in view.",
    capabilities: [
      "Coffee, palm oil & rubber",
      "Rice, sesame & cotton",
      "Spices & horticulture",
      "Processing & value addition",
    ],
    href: "/services#agro",
  },
];

export interface Project {
  id: string;
  title: string;
  location: string;
  sector: string;
  summary: string;
  meta: string;
  factNote?: string;
  image: string;
  imageAlt: string;
}

export const featuredProjects: Project[] = [
  {
    id: "jgm-university",
    title: "Dr. John Garang Memorial University — Expansion",
    location: "Bor, South Sudan",
    sector: "Education · Construction",
    summary:
      "Subcontracted expansion of a national university campus, delivered within a multi-donor programme promoted by Intertorco Europe Ltd for the Ministry of Education.",
    meta: "Subcontract USD 417M · within an USD 869M programme",
    factNote:
      "Profile states a 300M figure on one page and a 417M subcontract on another; publishing 417M within the 869M programme.",
    image: "/images/project-university.jpg",
    imageAlt:
      "A multi-storey university building under construction, with scaffolding and a tower crane",
  },
  {
    id: "roads-dry-port",
    title: "Road & Dry Port Construction and Rehabilitation",
    location: "South Sudan",
    sector: "Transport · Infrastructure",
    summary:
      "Rehabilitation and new-build road corridors linked to dry port capacity — the logistics spine for landlocked trade in the region.",
    meta: "Contract value to be confirmed",
    factNote:
      "Client to confirm scope, contract value and completion status before publication.",
    image: "/images/project-roads.jpg",
    imageAlt:
      "A newly paved highway running toward a dry port container yard",
  },
  {
    id: "agro-estates",
    title: "Vertically Integrated Agro-Industry",
    location: "Mizan, Gambela, Somali & Afar, Ethiopia",
    sector: "Agro-Industry",
    summary:
      "Four estates spanning roughly 62,000 hectares: coffee, palm oil and spices; rice and sesame; cotton to textile; and mixed crop, dairy and fattening operations.",
    meta: "≈62,000 ha · programme value USD 5B",
    factNote:
      "Profile labels the USD 5B as programme value; client to confirm it is not presented as completed investment.",
    image: "/images/project-agro.jpg",
    imageAlt:
      "Aerial view of an irrigated agricultural estate in the Ethiopian highlands",
  },
];

export interface Reason {
  number: string;
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  {
    number: "01",
    title: "Construction and capital, one mandate",
    description:
      "We finance, design, consult and build. Fewer counterparties, one accountable delivery team from feasibility to handover.",
  },
  {
    number: "02",
    title: "Three-country operating base",
    description:
      "Registered and active in Ethiopia, Uganda and South Sudan, with a target market across the wider East African region.",
  },
  {
    number: "03",
    title: "Grade I credibility and market access",
    description:
      "A licensed Grade I general contractor, with COMESA membership and AGOA access into the United States market.",
  },
  {
    number: "04",
    title: "Built to account for it",
    description:
      "Environmentally responsible execution, trained local labour and documented quality control on every site we run.",
  },
];

export const values: string[] = [
  "Innovation",
  "Competitiveness",
  "Consumer focus",
  "Dedication & accountability",
  "Creativity & diversity",
  "Courage",
];

export const contact = {
  company: "Weyra Engineering & General Trading Ltd",
  addressLines: [
    "South Point Mall Building",
    "Gabba Road, Kabalagala",
    "Kampala, Uganda",
  ],
  phones: ["+1 (431) 668-2854", "+251 93 499 6020", "+1 (416) 274-3264"],
  phoneHrefs: ["+14316682854", "+251934996020", "+14162743264"],
  whatsapp: "251934996020",
  emails: [
    "weyrainvest@gmail.com",
    "canbeblessed@gmail.com",
    "sintayehutesfaye27@gmail.com",
  ],
};

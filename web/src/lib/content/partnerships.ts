export const credentials = [
  "Grade I contractor",
  "COMESA",
  "AGOA",
  "Ethiopia",
  "Uganda",
  "South Sudan",
];

export interface PartnerType {
  number: string;
  title: string;
  body: string;
  need: string;
  link?: { label: string; href: string };
}

export const partnerTypes: PartnerType[] = [
  {
    number: "01",
    title: "Governments & public agencies",
    body: "Programme delivery for ministries, agencies and municipal authorities — infrastructure, institutional buildings and works that have to open on schedule.",
    need: "A mandate, a funding route and a scope that can be held accountable.",
    link: { label: "Engineering & construction", href: "/services#engineering" },
  },
  {
    number: "02",
    title: "Project promoters & developers",
    body: "Feasibility, structuring and delivery under one mandate, so the business case and the build are not separated between parties who have never worked together.",
    need: "A site, a concept and a sponsor able to make decisions.",
    link: { label: "Project financing", href: "/services#financing" },
  },
  {
    number: "03",
    title: "Financiers & investors",
    body: "Bankable projects with a delivery partner already inside the structure — and one counterparty answerable for cost, programme and quality.",
    need: "A mandate that can be tested, and a diligence process we expect.",
    link: { label: "The delivery record", href: "/projects" },
  },
  {
    number: "04",
    title: "Suppliers & contractors",
    body: "Framework supply, subcontracting and regional distribution across Ethiopia, Uganda and South Sudan.",
    need: "Specification, volume and a delivery schedule.",
    link: { label: "Bulk trading & supply", href: "/services#trading" },
  },
];

export interface StructureNode {
  id: string;
  label: string;
  detail: string;
}

export const structureInputs: StructureNode[] = [
  { id: "finance", label: "Finance & capital", detail: "Debt, equity & guarantees" },
  { id: "promoter", label: "Project promoter", detail: "Mandate, site & sponsor" },
  { id: "supply", label: "Materials & supply", detail: "Cement, steel, bitumen" },
];

export const structureCentre = {
  label: "Weyra Group",
  detail: "Feasibility · Structuring · Delivery",
};

export const structureOutput = {
  label: "Delivered asset",
  detail: "On specification, on programme",
};

export interface Contribution {
  number: string;
  title: string;
  body: string;
}

export const contributions: Contribution[] = [
  {
    number: "01",
    title: "Grade I contracting",
    body: "Licensed Grade I general contractor in Ethiopia, registered and operating in Uganda and South Sudan — roads, bridges, public buildings and real estate.",
  },
  {
    number: "02",
    title: "Feasibility & design in-house",
    body: "Technical, financial and market analysis before capital is committed, so a structure is tested rather than assumed.",
  },
  {
    number: "03",
    title: "Finance mobilisation",
    body: "Debt and equity sourced and structured with banks, funds and development financiers, then carried through drawdown.",
  },
  {
    number: "04",
    title: "Construction management",
    body: "Programme control, procurement, quality assurance and reporting for owners who need one accountable party.",
  },
  {
    number: "05",
    title: "Land and materials",
    body: "≈62,000 hectares under agro development and a bulk supply programme across three markets — the physical side of a mandate.",
  },
  {
    number: "06",
    title: "Regional market access",
    body: "COMESA membership and AGOA access into the United States market, with an operating base in each country.",
  },
];

export interface Track {
  number: string;
  title: string;
  body: string;
  fit: string;
}

export const tracks: Track[] = [
  {
    number: "01",
    title: "Project co-development",
    body: "Early-stage infrastructure and institutional projects that need feasibility, structure and a contractor willing to carry delivery risk alongside the sponsor.",
    fit: "A promoter with land, a mandate or a concession, and a concept that has not yet been tested.",
  },
  {
    number: "02",
    title: "Project finance",
    body: "Debt and equity partners for mandates that can be modelled, documented and drawn down against milestones.",
    fit: "A transaction with a defined sponsor and a bankable revenue route.",
  },
  {
    number: "03",
    title: "Agro offtake & processing",
    body: "Buyers, processors and operators across the four estates — coffee, cotton, palm oil, rice, sesame and spices.",
    fit: "A buyer of volume, or an operator who can add processing capacity on site.",
  },
  {
    number: "04",
    title: "Supply & distribution",
    body: "Regional distributors and mills for cement, bitumen, reinforcement bar, aluminium profiles and seed oils.",
    fit: "A supplier who can hold specification and schedule across three markets.",
  },
];

export interface GovernanceRow {
  registration: string;
  jurisdiction: string;
  status: string;
}

export const governance: GovernanceRow[] = [
  {
    registration: "Company registration",
    jurisdiction: "Uganda",
    status: "Available on request",
  },
  {
    registration: "Company registration",
    jurisdiction: "South Sudan",
    status: "Available on request",
  },
  {
    registration: "Grade I general contractor",
    jurisdiction: "Ethiopia",
    status: "Licensed",
  },
  {
    registration: "Trade licences & tax clearance",
    jurisdiction: "Ethiopia · Uganda · South Sudan",
    status: "Renewed annually",
  },
  {
    registration: "COMESA membership",
    jurisdiction: "Regional",
    status: "Member",
  },
  {
    registration: "AGOA market access",
    jurisdiction: "United States",
    status: "Qualifying access",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "First conversation",
    body: "Scope, counterparties and the stage the project has reached.",
  },
  {
    number: "02",
    title: "Qualification & NDA",
    body: "What can be shared, with whom, and on what terms.",
  },
  {
    number: "03",
    title: "Feasibility & structuring",
    body: "The technical and financial test, before anyone commits capital.",
  },
  {
    number: "04",
    title: "Agreement & mobilisation",
    body: "Terms, programme and site mobilisation, with one accountable team.",
  },
];

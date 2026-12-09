export interface EnquiryGuidance {
  type: string;
  /** Which desk the enquiry lands on, phrased to follow "This goes to". */
  desk: string;
  /** What the desk needs to answer the message in one reply. */
  include: string;
  /** Placeholder shown inside the message field for this type. */
  placeholder: string;
}

export const enquiryGuidance: EnquiryGuidance[] = [
  {
    type: "General enquiry",
    desk: "the group office",
    include: "What you need, who you are and when you need it by.",
    placeholder: "Tell us what you need, in your own words.",
  },
  {
    type: "Engineering & construction",
    desk: "the engineering desk",
    include:
      "So the engineering desk can answer in one reply, include: scope of works, site location, target start and funding status.",
    placeholder: "Scope of works, site location, target start, funding status.",
  },
  {
    type: "Project financing",
    desk: "the finance desk",
    include:
      "So the finance desk can answer in one reply, include: the project, the capital required, the stage reached and any security or offtake in place.",
    placeholder: "Project, capital required, stage, security or offtake.",
  },
  {
    type: "Project study & research",
    desk: "the studies desk",
    include:
      "So the studies desk can answer in one reply, include: the project, its location, the decision the study has to support and when you need the report.",
    placeholder:
      "Project, location, the decision the study supports, deadline.",
  },
  {
    type: "Agro-industry",
    desk: "the agro desk",
    include:
      "So the agro desk can answer in one reply, include: crop, hectares or tonnage, location, and whether you are buying, selling or operating.",
    placeholder: "Crop, hectares or tonnage, location, your role.",
  },
  {
    type: "Import & export",
    desk: "the import and export desk",
    include:
      "So the import and export desk can answer in one reply, include: the product, quantity, origin and destination, the delivery terms you work to and the window you need it in.",
    placeholder:
      "Product, quantity, origin and destination, delivery terms, window.",
  },
  {
    type: "Partnership",
    desk: "the partnerships desk",
    include:
      "So the partnerships desk can answer in one reply, include: the counterparties, the stage of the project and what you need from us.",
    placeholder: "Counterparties, stage, and what you need from us.",
  },
];

export interface Channel {
  label: string;
  detail: string;
  lines: { text: string; href: string }[];
  note?: string;
}

export const channels: Channel[] = [
  {
    label: "Telephone",
    detail: "For anything urgent, or already under discussion.",
    lines: [
      { text: "+1 (431) 668-2854", href: "tel:+14316682854" },
      { text: "+251 93 499 6020", href: "tel:+251934996020" },
      { text: "+1 (416) 274-3264", href: "tel:+14162743264" },
    ],
    note: "Ethiopian and North American lines — the Kampala office answers through them.",
  },
  {
    label: "WhatsApp",
    detail: "For site photographs, drawings and quick coordination.",
    lines: [
      { text: "+251 93 499 6020", href: "https://wa.me/251934996020" },
    ],
    note: "Opens WhatsApp in a new window.",
  },
  {
    label: "Email",
    detail: "For anything that needs a record and attachments.",
    lines: [
      {
        text: "weyrainvest@gmail.com",
        href: "mailto:weyrainvest@gmail.com",
      },
      {
        text: "canbeblessed@gmail.com",
        href: "mailto:canbeblessed@gmail.com",
      },
      {
        text: "sintayehutesfaye27@gmail.com",
        href: "mailto:sintayehutesfaye27@gmail.com",
      },
    ],
    note: "The office reads all three mailboxes and routes each message to the right desk.",
  },
];

export const findingUs = [
  "South Point Mall stands on Gabba Road in Kabalagala, on the Ggaba Road corridor south-east of Kampala's centre.",
  "Give the driver the mall name and Gabba Road; the office is listed under Weyra.",
];

export const visits =
  "Site and office visits are by arrangement — write first and we will send directions and a contact on the ground.";

export const countries = ["Ethiopia", "Uganda", "South Sudan"];

export interface ChecklistItem {
  number: string;
  title: string;
  body: string;
}

export const checklist: ChecklistItem[] = [
  {
    number: "01",
    title: "What it is",
    body: "A project, a mandate, a supply requirement or a partnership — named plainly, without the pitch.",
  },
  {
    number: "02",
    title: "Where it is",
    body: "Country, town or site. A place name changes how we answer: registrations, logistics and labour all depend on it.",
  },
  {
    number: "03",
    title: "What stage",
    body: "Concept, feasibility, tender, contract or already under way. We answer differently at each.",
  },
  {
    number: "04",
    title: "What you need from us",
    body: "A contractor, capital, a partner or materials. Say which, and say what a good outcome looks like.",
  },
];

export interface ResponseStep {
  number: string;
  title: string;
  body: string;
}

export const responseSteps: ResponseStep[] = [
  {
    number: "01",
    title: "Read",
    body: "Every message is read by a person, not sorted by a form handler.",
  },
  {
    number: "02",
    title: "Routed",
    body: "It goes to the desk that can answer it — engineering, finance, agro or commercial.",
  },
  {
    number: "03",
    title: "Answered",
    body: "A named person replies. Where the answer needs a document, the document is sent with it.",
  },
  {
    number: "04",
    title: "Or declined",
    body: "If the work sits outside what we can carry, we say so — plainly, and early.",
  },
];

export interface DeskRow {
  enquiry: string;
  desk: string;
  href: string;
  linkLabel: string;
}

export const desks: DeskRow[] = [
  {
    enquiry: "Engineering & construction",
    desk: "Projects & engineering",
    href: "/services#engineering",
    linkLabel: "What we deliver",
  },
  {
    enquiry: "Project financing & structuring",
    desk: "Finance & administration",
    href: "/services#financing",
    linkLabel: "Financing",
  },
  {
    enquiry: "Project studies & research",
    desk: "Projects & engineering",
    href: "/services#research",
    linkLabel: "Studies",
  },
  {
    enquiry: "Agro-industry & estates",
    desk: "Commercial & agro-industry",
    href: "/services#agro",
    linkLabel: "Agro",
  },
  {
    enquiry: "Import & export",
    desk: "Commercial & trading",
    href: "/services#import-export",
    linkLabel: "Import & export",
  },
  {
    enquiry: "Partnerships & institutional",
    desk: "Managing Director's office",
    href: "/partnerships",
    linkLabel: "Partnerships",
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  /** Left empty until the group supplies captions; the viewer says so. */
  caption?: string;
}

export interface Occasion {
  slug: string;
  number: string;
  /** Working title, pending confirmation from the group. */
  name: string;
  date: string;
  place: string;
  summary: string;
  /** First entry is the lead frame, shown at full width. */
  photos: GalleryPhoto[];
}

const base = "/images/gallery";

export const galleryIntro = {
  eyebrow: "Gallery · Occasions",
  title: "The work, and the rooms it is agreed in.",
  body: "Site inspections, engineering walk-throughs, delegations and hosted meetings — the occasions behind the group's record, grouped as they happened. Every frame opens full size, with the photographs of that occasion either side of it.",
};

export const occasions: Occasion[] = [
  {
    slug: "plant-inspection",
    number: "01",
    name: "Plant inspection",
    date: "Date to confirm",
    place: "Place to confirm",
    summary:
      "The team walks the plant yard, with the storage tanks, mixing plant and earthmoving equipment in view.",
    photos: [
      {
        src: `${base}/plant-inspection/plant-inspection-01.jpeg`,
        alt: "Five men standing on the plant yard in front of white storage tanks and processing structures, mountains behind them",
      },
      {
        src: `${base}/plant-inspection/plant-inspection-02.jpeg`,
        alt: "The team on the plant yard, with a tipper truck and an excavator parked behind them",
      },
      {
        src: `${base}/plant-inspection/plant-inspection-03.jpeg`,
        alt: "Five colleagues posed in front of a Komatsu excavator at the plant",
      },
    ],
  },
  {
    slug: "site-walkthrough",
    number: "02",
    name: "Site walk-through",
    date: "Date to confirm",
    place: "Place to confirm",
    summary:
      "A walk-through with the engineering team on site, and the table talk that closes these visits.",
    photos: [
      {
        src: `${base}/site-walkthrough/site-walkthrough-01.jpeg`,
        alt: "The team in front of an excavator on the project site",
      },
      {
        src: `${base}/site-walkthrough/site-walkthrough-02.jpeg`,
        alt: "Two colleagues reading a notebook together beside the plant's white tanks",
      },
      {
        src: `${base}/site-walkthrough/site-walkthrough-03.jpeg`,
        alt: "Five colleagues photographed together around a restaurant table",
      },
      {
        src: `${base}/site-walkthrough/site-walkthrough-04.jpeg`,
        alt: "Four colleagues in conversation at a round table",
      },
      {
        src: `${base}/site-walkthrough/site-walkthrough-05.jpeg`,
        alt: "Five colleagues at the table, photographed from one end",
      },
    ],
  },
  {
    slug: "delegation-reception",
    number: "03",
    name: "Delegation reception",
    date: "Date to confirm",
    place: "Place to confirm",
    summary:
      "A visiting delegation received by the group and photographed with the team in the briefing room.",
    photos: [
      {
        src: `${base}/delegation-reception/delegation-reception-01.jpeg`,
        alt: "The delegation and the group's team posed together in front of a projector screen",
      },
      {
        src: `${base}/delegation-reception/delegation-reception-02.jpeg`,
        alt: "Guests standing in the briefing room while a colleague photographs the group",
      },
      {
        src: `${base}/delegation-reception/delegation-reception-03.jpeg`,
        alt: "A wide group photograph of the delegation and staff in the conference room",
      },
      {
        src: `${base}/delegation-reception/delegation-reception-04.jpeg`,
        alt: "Seven attendees standing together in front of the screen",
      },
      {
        src: `${base}/delegation-reception/delegation-reception-05.jpeg`,
        alt: "Eight attendees in front of the screen, two of them shaking hands",
      },
    ],
  },
  {
    slug: "briefing-and-travel",
    number: "04",
    name: "Briefing and travel",
    date: "Date to confirm",
    place: "Place to confirm",
    summary:
      "A briefing around the meeting-room table, and the journey that brought the delegation in.",
    photos: [
      {
        src: `${base}/boardroom-briefing/boardroom-briefing-03.jpeg`,
        alt: "The briefing under way around a U-shaped table, with delegates seated along both sides",
      },
      {
        src: `${base}/boardroom-briefing/boardroom-briefing-01.jpeg`,
        alt: "Delegates standing at the U-shaped meeting table before the briefing begins",
      },
      {
        src: `${base}/boardroom-briefing/boardroom-briefing-02.jpeg`,
        alt: "A group photograph of delegates and staff in the meeting room",
      },
      {
        src: `${base}/boardroom-briefing/boardroom-briefing-04.jpeg`,
        alt: "Four colleagues photographed inside the aircraft cabin during the journey",
      },
      {
        src: `${base}/boardroom-briefing/boardroom-briefing-05.jpeg`,
        alt: "The delegation on the tarmac beside a twin-prop aircraft",
      },
    ],
  },
  {
    slug: "hosted-dinner",
    number: "05",
    name: "Hosted dinner",
    date: "Date to confirm",
    place: "Place to confirm",
    summary:
      "An evening hosted by the group for guests and partners, at tables laid for the occasion.",
    photos: [
      {
        src: `${base}/hosted-dinner/hosted-dinner-05.jpeg`,
        alt: "The dining room, with long tables laid for the hosted dinner and guests taking their seats",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-01.jpeg`,
        alt: "Three guests at a restaurant table, with the buffet and bar behind them",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-02.jpeg`,
        alt: "Guests seated around a round table at the hosted dinner",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-03.jpeg`,
        alt: "Two guests standing at the buffet with plates in hand",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-04.jpeg`,
        alt: "A long dinner table with guests seated, photographed from the near end",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-06.jpeg`,
        alt: "Guests seated along the dinner table, seen from one end of the room",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-07.jpeg`,
        alt: "Guests in conversation at the dinner table, a waiter attending behind them",
      },
      {
        src: `${base}/hosted-dinner/hosted-dinner-08.jpeg`,
        alt: "A long table of guests at the hosted dinner, with the room's coloured chairs and a wall-mounted screen behind",
      },
    ],
  },
];

const photographCount = occasions.reduce(
  (total, occasion) => total + occasion.photos.length,
  0,
);

export const galleryTotals = {
  occasions: `${occasions.length} occasions`,
  photographs: `${photographCount} photographs`,
  period: "dates and places to confirm",
};

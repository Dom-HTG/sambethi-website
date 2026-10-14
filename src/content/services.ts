import { pic } from "./images";

export type Service = {
  id: string;
  no: string;
  title: string;
  short: string;
  body: string[];
  scope: string[];
  image: string;
};

export const services: Service[] = [
  {
    id: "planning",
    no: "01",
    title: "Event planning & coordination",
    short:
      "From the first enquiry to the final setup — concept, budget, vendors, timing and the day itself, held together with calm.",
    body: [
      "We take an occasion from a loose idea to a fully produced date: the concept, the budget, the venue, the vendor list and the hundred small decisions in between. Our job is to make the whole thing feel effortless — so you experience your event instead of running it.",
      "From weddings and traditional engagements to anniversaries and corporate functions, the method is the same: listen carefully, plan backwards from the feeling you want, and leave nothing to the last minute.",
    ],
    scope: [
      "Event planning and coordination",
      "Venue scouting, styling and layout",
      "Budget estimates and spend tracking",
      "Vendor sourcing, briefing and management",
      "Guest logistics, RSVPs and seating",
      "Run-sheets and on-the-day direction",
    ],
    image: pic("svc-planning", 1400, 1750),
  },
  {
    id: "decoration",
    no: "02",
    title: "Event decoration & styling",
    short:
      "Weddings, birthdays, traditional engagements and every celebration in between — composed in florals, balloons, backdrops, tables and light.",
    body: [
      "Decoration is where an event finds its face. We art-direct every visual element — stage backdrops, drapery, florals, balloons, lighting, tablescapes and seating — so nothing shouts and everything belongs.",
      "We work from a single idea of how the room should feel, and every object earns its place against it. We also handle the practical build — canopies, tents, VIP tables and chair dressing — so the picture on the day matches the plan.",
    ],
    scope: [
      "Wedding and traditional engagement decoration",
      "Birthdays, anniversaries and proposals",
      "Baby showers and bridal showers",
      "Balloon, floral and stage-backdrop decoration",
      "Guest tables, VIP tables and chair decoration",
      "Lighting, canopies and tent dressing",
    ],
    image: pic("svc-decoration", 1400, 1750),
  },
  {
    id: "corporate",
    no: "03",
    title: "Corporate & conference events",
    short:
      "Conferences, AGMs and corporate celebrations decorated and coordinated so the brand looks every bit as composed as it is.",
    body: [
      "Corporate occasions ask for a different discipline: consistent branding, tight timing, and a room that reflects the company rather than the party. We decorate and coordinate launches, conferences, AGMs and end-of-year celebrations with that precision.",
      "We also handle the sensitive work — funerals and celebrations of life — with the same care and quiet coordination we bring to every event. Staging, signage, seating and flow are all planned in advance.",
    ],
    scope: [
      "Corporate event decoration",
      "Conference and AGM decoration",
      "Product launches and brand parties",
      "Funeral and celebration-of-life decoration",
      "Stage, backdrop and branded build",
      "On-site coordination crew",
    ],
    image: pic("svc-corporate", 1400, 1750),
  },
  {
    id: "printing",
    no: "04",
    title: "Corporate printing & souvenirs",
    short:
      "Invitation cards, souvenirs, brochures, programmes and promotional items — printed and finished to match the occasion.",
    body: [
      "The business began in printing, and it remains part of everything we do. We produce invitation cards, souvenir programmes, brochures and promotional items, keeping the print language of an event as considered as its decoration.",
      "Alongside print we supply event rentals — tables, chairs, canopies and tents — and the details that complete a room. Design, proofing, printing and delivery are handled in-house, so what you approve is what arrives.",
    ],
    scope: [
      "Invitation cards and programmes",
      "Souvenir printing and promotional items",
      "Brochures and corporate stationery",
      "Banners, signage and branded backdrops",
      "Event rentals — tables, chairs and canopies",
      "Design, proofing and delivery",
    ],
    image: pic("svc-printing", 1400, 1750),
  },
];

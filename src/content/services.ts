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
    title: "Event planning",
    short:
      "From the first sketch to the last guest home — concept, budget, vendors and timing, held together with calm.",
    body: [
      "We take an occasion from a loose idea to a fully produced date: the concept, the budget, the room counts, and the hundred small decisions in between. Our job is to make the whole thing feel inevitable — so you experience the day instead of running it.",
      "Whether it is a wedding with three hundred guests or a dinner for twelve, the method is the same: listen properly, plan backwards from the feeling you want, and leave nothing to the night before.",
    ],
    scope: [
      "Concept, narrative & mood development",
      "Budget architecture and spend tracking",
      "Venue scouting, negotiation & layout planning",
      "Vendor sourcing, briefing and management",
      "Guest logistics, RSVPs, seating & travel",
      "Full run-sheets and on-the-day direction",
    ],
    image: pic("svc-planning", 1400, 1750),
  },
  {
    id: "styling",
    no: "02",
    title: "Event styling",
    short:
      "The visual language of an occasion — art direction, florals, light and tabletop composed into one atmosphere.",
    body: [
      "Styling is where an event finds its face. We art-direct every visual element — structure, drapery, florals, lighting, stationery, tabletop — so nothing shouts and everything belongs.",
      "We work from a single moodline rather than a pile of Pinterest boards: one guiding image of how the room should feel, and every object earns its place against it.",
    ],
    scope: [
      "Art direction & spatial moodlines",
      "Custom set, drapery & structures",
      "Floral design and botanical styling",
      "Lighting design — ambient, accent & practical",
      "Tablescapes, ceramics, linen & stationery",
      "Styling crew on site through the event",
    ],
    image: pic("svc-styling", 1400, 1750),
  },
  {
    id: "interiors",
    no: "03",
    title: "Interior decoration",
    short:
      "Homes and hospitality spaces finished with personality — layout, fabric, objects and art that live well together.",
    body: [
      "We decorate rooms the way we plan occasions: from the life that will be lived in them. Furniture plans, fabric and finish palettes, made-to-measure pieces, art placement and the final styling pass that makes a house feel finished rather than furnished.",
      "We work room by room or house by house, in close step with architects and builders — and we always finish with the small objects that give a home its memory.",
    ],
    scope: [
      "Furniture plans & spatial layout",
      "Fabric, finish & colour palettes",
      "Made-to-measure furniture & joinery",
      "Art sourcing, framing & placement",
      "Lighting, rugs, linen & styling objects",
      "Styled handover, room by room",
    ],
    image: pic("svc-interiors", 1400, 1750),
  },
  {
    id: "production",
    no: "04",
    title: "Event production",
    short:
      "The technical backbone — staging, sound, lighting and operations that make a big occasion run without a seam.",
    body: [
      "Production is the discipline that lets elegance look easy. Staging and structural works, sound and vision, power, access and timing plans — engineered properly so the creative work can breathe.",
      "For launches, conferences and multi-day programmes we run the full technical operation, including permits, crowd flow and the crew who make it all happen on the day.",
    ],
    scope: [
      "Technical & operations direction",
      "Staging, structures & scenic build",
      "Sound, vision & lighting engineering",
      "Power, rigging, access & safety plans",
      "Permits, insurance & logistics",
      "Crew leadership on the day",
    ],
    image: pic("svc-production", 1400, 1750),
  },
];

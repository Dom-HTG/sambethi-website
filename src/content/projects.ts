import { pic } from "./images";

export type Shot = { src: string; caption: string };

export type Project = {
  slug: string;
  no: string;
  title: string;
  subtitle: string;
  client: string;
  occasion: string;
  location: string;
  year: string;
  services: string[];
  cover: Shot;
  blurb: string;
  story: string[];
  quote?: { text: string; who: string };
  gallery: Shot[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "adeyemi-okafor",
    no: "01",
    title: "Adéyẹmí × Okáfor",
    subtitle: "A two-day Lagos wedding",
    client: "Temilade & Seye",
    occasion: "Traditional & white wedding, 320 guests",
    location: "Lekki, Lagos",
    year: "2025",
    services: ["Event planning", "Event decoration"],
    cover: {
      src: pic("adeyemi-okafor-cover", 1600, 1100),
      caption: "Reception tablescape — Lekki, 2025",
    },
    blurb:
      "Two days, two ceremonies, one atmosphere — a traditional rite and a white wedding decorated as a single story.",
    story: [
      "Temilade and Seye married twice in two days — once in the bride's family compound in Ibadan, once before three hundred guests on the Lekki waterfront. We planned and decorated both as one narrative: the same palette of ivory, indigo and bronze carried from the aso-oke of the first day into the florals and candlelight of the second.",
      "The brief was simple and exacting: no guest should ever feel managed. Seating followed real affinities, not table etiquette. The music moved through three generations without a lull. And the reception tablescape — long tables, hand-thrown ceramics, low bronze light — became the photograph everyone kept.",
      "Two ceremonies, two caterers, one hundred and forty vendors, and a bride and groom who were both, by their own account, entirely present for all of it.",
    ],
    quote: {
      text: "We decorated backwards from the one picture they both wanted: a room where their families finally felt like one.",
      who: "Project note, week one",
    },
    gallery: [
      { src: pic("adeyemi-okafor-1", 1400, 1750), caption: "Ceremony arch, day two" },
      { src: pic("adeyemi-okafor-2", 1600, 1200), caption: "Long-table dinner under candlelight" },
      { src: pic("adeyemi-okafor-3", 1400, 1050), caption: "The morning after — garden brunch" },
    ],
    featured: true,
  },
  {
    slug: "olamide-tunde",
    no: "02",
    title: "Ọlá & Túndé",
    subtitle: "A traditional engagement, decorated in full",
    client: "Ọlá & Túndé",
    occasion: "Traditional engagement ceremony, 200 guests",
    location: "Ikeja, Lagos",
    year: "2025",
    services: ["Event decoration", "Event planning"],
    cover: {
      src: pic("olamide-tunde-cover", 1600, 1100),
      caption: "The family compound, dressed — Ikeja, 2025",
    },
    blurb:
      "A traditional engagement where every element — bride's corner, canopy, florals and stage backdrop — was tuned to the family's colours and the couple's story.",
    story: [
      "Ọlá and Túndé's families wanted the engagement to honour tradition without feeling like a museum. We took the colours both families already carried — deep green, gold and cream — and built the compound around them: a dressed bride's corner, a floral arch, draped canopies and a stage backdrop that read clearly in every photograph.",
      "The coordination mattered as much as the decoration. Elder seating, the gift parade, the caterers and the music were all sequenced in advance so the ceremonies could breathe. Nothing was rushed, and no one had to be directed.",
      "It ended the way the best engagements do — with both families still dancing long after the last formalities were over.",
    ],
    gallery: [
      { src: pic("olamide-tunde-1", 1400, 1050), caption: "Long table under the canopies" },
      { src: pic("olamide-tunde-2", 1400, 1750), caption: "Families, mid-celebration" },
    ],
    featured: true,
  },
  {
    slug: "bose-at-seventy",
    no: "03",
    title: "Bose at Seventy",
    subtitle: "A milestone birthday, three generations deep",
    client: "The Adekunle family",
    occasion: "70th birthday soirée, 180 guests",
    location: "Ikeja GRA, Lagos",
    year: "2024",
    services: ["Event planning", "Event decoration"],
    cover: {
      src: pic("bose-at-seventy-cover", 1600, 1100),
      caption: "The garden under string light — Ikeja GRA, 2024",
    },
    blurb:
      "A matriarch's seventieth, planned and decorated so that every generation — from her ninety-year-old sisters to her great-grandchildren — could claim the evening.",
    story: [
      "A celebrant's birthday was the brief, and the word was to be made literal for one night. Three generations of the family arrived with strong opinions about music, seating and cake, and our first job was to host them all.",
      "We built the evening around Bose's own history: her wedding songs, her church choir, the jollof recipe only her eldest sister would trust. Balloon features and florals carried her favourite colours; aunties who had not danced in years danced. The children ran the photo booth and, by eleven, half the guest list.",
      "The family asked for one thing to remain: the string-lit garden stayed up for a month so she could sit in it.",
    ],
    quote: {
      text: "She said it was the first party where she never once felt like the guest of honour had to host.",
      who: "The Adekunle family, in their thank-you note",
    },
    gallery: [
      { src: pic("bose-at-seventy-1", 1400, 1050), caption: "Long table in the garden" },
      { src: pic("bose-at-seventy-2", 1400, 1750), caption: "Aunties, mid-song" },
      { src: pic("bose-at-seventy-3", 1600, 1200), caption: "The dance floor at eleven" },
    ],
    featured: true,
  },
  {
    slug: "aurora-year-end",
    no: "04",
    title: "Aurora Group — End of Year",
    subtitle: "A corporate gala, on brand to the last detail",
    client: "Aurora Group",
    occasion: "Company end-of-year party, 300 staff",
    location: "Victoria Island, Lagos",
    year: "2024",
    services: ["Corporate events", "Event decoration"],
    cover: {
      src: pic("aurora-year-end-cover", 1600, 1100),
      caption: "The main hall, dressed — Victoria Island, 2024",
    },
    blurb:
      "A staff celebration decorated to the company's brand — stage, signage, lighting and tables, plus the printed awards programmes handed out on the night.",
    story: [
      "Aurora wanted its end-of-year party to feel less like a staff meeting and more like a night out — while still looking unmistakably like Aurora. We decorated the hall in the company's brand colours, built the stage and backdrop, and ran the lighting so a room of three hundred people still felt intimate.",
      "Because we print in-house, the awards programmes, place cards and signage arrived matching the room exactly — no last-minute mismatches between what was on the screen and what was on the table.",
      "We handled the build, the flow and the teardown, so the team could spend the evening celebrating instead of directing.",
    ],
    gallery: [
      { src: pic("aurora-year-end-1", 1600, 1200), caption: "Stage and lighting, ready" },
      { src: pic("aurora-year-end-2", 1400, 1750), caption: "The lounge corner" },
    ],
    featured: true,
  },
  {
    slug: "lagos-founders-summit",
    no: "05",
    title: "Lagos Founders' Summit",
    subtitle: "A two-day conference and awards",
    client: "Founders' Circle",
    occasion: "Conference & awards, 400 delegates",
    location: "Eko Hotel, Lagos",
    year: "2024",
    services: ["Corporate events", "Event planning"],
    cover: {
      src: pic("lagos-founders-summit-cover", 1600, 1100),
      caption: "Main hall, set for the keynote — Lagos, 2024",
    },
    blurb:
      "A two-day conference decorated and coordinated top to bottom — stage, branding, delegate flow and a black-tie awards dinner on the final night.",
    story: [
      "Founders' Circle needed a summit that could hold four hundred delegates and shift, within an hour, from a working conference floor into an awards dinner. That demanded real coordination: staging and backdrop builds, signage, branding, seating and a run-sheet that never slipped.",
      "We decorated and managed both days — sponsor backdrops, a branded stage, wayfinding and print — and dressed the hall again for the awards. The transition the organisers feared became a non-event.",
      "The summit closed with a full house, and the plan for next year's edition started before the lights came down.",
    ],
    gallery: [
      { src: pic("lagos-founders-summit-1", 1600, 1200), caption: "Delegates arriving" },
      { src: pic("lagos-founders-summit-2", 1400, 1750), caption: "A session in progress" },
    ],
  },
  {
    slug: "yewande-baby-shower",
    no: "06",
    title: "Yewande's Baby Shower",
    subtitle: "A soft, joyful afternoon",
    client: "Yewande & friends",
    occasion: "Baby shower, 40 guests",
    location: "Lekki, Lagos",
    year: "2023",
    services: ["Event decoration"],
    cover: {
      src: pic("yewande-baby-shower-cover", 1600, 1100),
      caption: "Soft florals and pastel styling — Lekki, 2023",
    },
    blurb:
      "A baby shower decorated in soft pastels — balloon cluster, fresh florals, a dressed dessert table and a photo corner everyone used.",
    story: [
      "Yewande's friends had a clear picture in mind: soft, pretty and full of light, with a backdrop that would make every phone photo look good. We kept the palette deliberately quiet — cream, blush and sage — and let the balloons and flowers do the talking.",
      "The dessert table, the seating and the gift display were all dressed to match, and the print — invitation cards and a small keepsake for every guest — carried the same palette.",
      "It ran for three unhurried hours, which is exactly what a baby shower should be.",
    ],
    gallery: [
      { src: pic("yewande-baby-shower-1", 1400, 1750), caption: "The dressed dessert table" },
      { src: pic("yewande-baby-shower-2", 1600, 1200), caption: "The garden under light" },
    ],
  },
  {
    slug: "celebration-of-life",
    no: "07",
    title: "A Celebration of Life",
    subtitle: "A funeral, held with dignity",
    client: "The Ogundipe family",
    occasion: "Funeral & celebration of life, 250 guests",
    location: "Surulere, Lagos",
    year: "2023",
    services: ["Event decoration", "Event planning"],
    cover: {
      src: pic("celebration-of-life-cover", 1600, 1100),
      caption: "A quiet, dressed hall — Surulere, 2023",
    },
    blurb:
      "A funeral and celebration of life decorated with restraint and held with dignity — from the service hall to the reception that followed.",
    story: [
      "When a family loses someone, the last thing they should be managing is décor and logistics. We worked quietly with the Ogundipes to dress the service hall and the reception in soft whites and greens, and to print the programmes that carried his name and his life.",
      "Seating was arranged for elders and close family; the flow between the service and the reception was planned hour by hour. Our crew stayed discreetly in the background throughout.",
      "The family said the day felt handled — which is the only review that matters for an occasion like this.",
    ],
    gallery: [
      { src: pic("celebration-of-life-1", 1600, 1200), caption: "The service hall" },
      { src: pic("celebration-of-life-2", 1400, 1750), caption: "A moment of reflection" },
    ],
  },
];

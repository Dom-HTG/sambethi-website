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
    services: ["Event planning", "Event styling"],
    cover: {
      src: pic("adeyemi-okafor-cover", 1600, 1100),
      caption: "Reception tablescape — Lekki, 2025",
    },
    blurb:
      "Two days, two ceremonies, one atmosphere — a traditional rite and a white wedding woven together under a single narrative.",
    story: [
      "Temilade and Seye married twice in two days — once in the bride's family compound in Ibadan, once before three hundred guests on the Lekki waterfront. We planned both as one story: the same palette of ivory, indigo and bronze carried from the aso-oke of the first day into the florals and candlelight of the second.",
      "The brief was simple and exacting: no guest should ever feel managed. Seating followed real affinities, not table etiquette. The music moved through three generations without a lull. And the reception tablescape — long tables, hand-thrown ceramics, low bronze light — became the photograph everyone kept.",
      "Two ceremonies, two caterers, one hundred and forty vendors, and a bride and groom who were both, by their own account, entirely present for all of it.",
    ],
    quote: {
      text: "We planned backwards from the one image they both wanted: a room where their families finally felt like one.",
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
    slug: "the-eko-residence",
    no: "02",
    title: "The Eko Residence",
    subtitle: "A family home, finished top to bottom",
    client: "Private family",
    occasion: "Full interior decoration, six rooms + garden",
    location: "Victoria Island, Lagos",
    year: "2024",
    services: ["Interior decoration"],
    cover: {
      src: pic("eko-residence-cover", 1600, 1100),
      caption: "The living room, finished — Victoria Island, 2024",
    },
    blurb:
      "A six-room family house decorated around a single idea: calm that survives three children, two dogs and constant entertaining.",
    story: [
      "The house had been built well and lived in badly — good bones, no point of view. The family wanted it to feel finished, but not like a showroom: sofas you could fall asleep on, surfaces that forgave a juice cup, art that meant something to them.",
      "We began with the objects they already loved — a grandfather's carved chair, a Yoruba map, a very large collection of children's drawings — and built the rooms around them. Everything else was chosen to be lived with: nubby linen, dark timber, brass that will patina rather than shine.",
      "The result is a house that photographs beautifully and, more importantly, survives a Tuesday. The children's drawings earned real frames.",
    ],
    gallery: [
      { src: pic("eko-residence-1", 1400, 1750), caption: "Entry hall & stair" },
      { src: pic("eko-residence-2", 1600, 1200), caption: "Family kitchen corner" },
      { src: pic("eko-residence-3", 1400, 1050), caption: "Garden pavilion at dusk" },
    ],
    featured: true,
  },
  {
    slug: "ona-gallery-summer-salon",
    no: "03",
    title: "Ona Gallery — Summer Salon",
    subtitle: "A collectors' dinner among the work",
    client: "Ona Gallery",
    occasion: "Exhibition dinner, 48 guests",
    location: "Ikoyi, Lagos",
    year: "2025",
    services: ["Event styling", "Event production"],
    cover: {
      src: pic("ona-gallery-cover", 1600, 1100),
      caption: "Dinner beneath the new exhibition — Ikoyi, 2025",
    },
    blurb:
      "An opening dinner designed to defer to the art on the walls — light kept low, tables kept long, conversation given the whole evening.",
    story: [
      "Ona's summer salon launched a group exhibition by four Lagos painters. The director's only instruction: the dinner must never compete with the work. Guests should remember the paintings, and the evening, as one thing.",
      "We staged a single long table through the gallery's central hall, lit the paintings and let the table sit in their reflected light. Service was slow and staggered on purpose — courses arrived between conversations, never during them.",
      "Forty-eight guests, zero speeches, and every painting on the wall sold by the end of the night.",
    ],
    gallery: [
      { src: pic("ona-gallery-1", 1400, 1050), caption: "The single long table" },
      { src: pic("ona-gallery-2", 1400, 1750), caption: "Lighting detail over the hall" },
    ],
    featured: true,
  },
  {
    slug: "ile-iyanu",
    no: "04",
    title: "Ile Iyanu",
    subtitle: "A 70th birthday, three generations deep",
    client: "The Adeleke family",
    occasion: "Birthday soirée, 180 guests",
    location: "Ikeja GRA, Lagos",
    year: "2024",
    services: ["Event planning", "Event styling"],
    cover: {
      src: pic("ile-iyanu-cover", 1600, 1100),
      caption: "The garden under string light — Ikeja GRA, 2024",
    },
    blurb:
      "A matriarch's seventieth, planned so that every generation — from her ninety-year-old sisters to her great-grandchildren — could claim the evening.",
    story: [
      "Iyanu means joy, and the brief was to make the word literal for one night. Three generations of the Adeleke family arrived with strong opinions about music, seating and cake, and our first job was to host them all.",
      "We built the evening around the matriarch's own history: her wedding songs, her church choir, the jollof recipe only her eldest sister would trust. Aunts who had not danced in years danced. The children ran the photo booth and, by eleven, half the guest list.",
      "The family asked for one thing to remain: the string-lit garden stayed up for a month so she could sit in it.",
    ],
    quote: {
      text: "She said it was the first party where she never once felt like the guest of honour had to host.",
      who: "The Adeleke family, in their thank-you note",
    },
    gallery: [
      { src: pic("ile-iyanu-1", 1400, 1050), caption: "Long table in the garden" },
      { src: pic("ile-iyanu-2", 1400, 1750), caption: "Aunties, mid-song" },
      { src: pic("ile-iyanu-3", 1600, 1200), caption: "The dance floor at eleven" },
    ],
    featured: true,
  },
  {
    slug: "mosaic-retreat",
    no: "05",
    title: "Mosaic House Retreat",
    subtitle: "A founders' retreat on the lagoon",
    client: "Mosaic Ventures",
    occasion: "Two-day retreat, 60 founders",
    location: "Epe, Lagos",
    year: "2024",
    services: ["Event planning", "Event production"],
    cover: {
      src: pic("mosaic-retreat-cover", 1600, 1100),
      caption: "Morning session on the lagoon deck — Epe, 2024",
    },
    blurb:
      "Sixty founders, two days off the grid — a programme engineered so tightly that the calm around it felt effortless.",
    story: [
      "Mosaic wanted its annual retreat to feel less like a conference and more like a long good dinner with sixty clever people. That demanded real production: power and connectivity in a remote lagoon house, sound in open-air spaces, and a schedule that knew when to stop.",
      "We ran the technical backbone — staging, audio, lighting, catering logistics across two sites — and planned the pace: sessions in the morning cool, work in the afternoon shade, fireside conversation after dark.",
      "The quietest compliment came from a founder who asked, halfway through day two, when the production team had left. They hadn't.",
    ],
    gallery: [
      { src: pic("mosaic-retreat-1", 1600, 1200), caption: "The main deck, ready" },
      { src: pic("mosaic-retreat-2", 1400, 1750), caption: "Fireside evening" },
    ],
  },
  {
    slug: "tolu-chidera-coast",
    no: "06",
    title: "Tolu & Chidera",
    subtitle: "A coastal celebration at Ilashe",
    client: "Tolu & Chidera",
    occasion: "Beach wedding & weekend, 90 guests",
    location: "Ilashe, Lagos",
    year: "2023",
    services: ["Event planning", "Event styling"],
    cover: {
      src: pic("tolu-chidera-cover", 1600, 1100),
      caption: "The aisle to the sea — Ilashe, 2023",
    },
    blurb:
      "Ninety guests ferried across the lagoon for a weekend that began with a beach ceremony and ended, two days later, with everyone still there.",
    story: [
      "Tolu and Chidera wanted their wedding to feel like a long exhale — a weekend on the Ilashe shoreline with the people they actually loved, no more. Ninety guests became a village: boat schedules, beach houses, a generator that could not be allowed to fail, and one very important cake on a very long boat ride.",
      "The ceremony aisle ran straight toward the sea. The reception was barefoot under a thatched canopy. The whole thing worked because every fragile detail — tide times, ice supply, the sound system on sand — had been solved weeks before.",
      "Two days later, most guests still had not left. We counted that as success.",
    ],
    gallery: [
      { src: pic("tolu-chidera-1", 1400, 1750), caption: "Ceremony at low tide" },
      { src: pic("tolu-chidera-2", 1600, 1200), caption: "Barefoot dinner under thatch" },
    ],
  },
  {
    slug: "kiln-and-palm",
    no: "07",
    title: "Kiln & Palm",
    subtitle: "A furniture showroom, opened properly",
    client: "Kiln & Palm",
    occasion: "Showroom launch, two evenings",
    location: "Ikeja, Lagos",
    year: "2023",
    services: ["Interior decoration", "Event production"],
    cover: {
      src: pic("kiln-palm-cover", 1600, 1100),
      caption: "The showroom staged for its first evening — Ikeja, 2023",
    },
    blurb:
      "A young furniture brand's first showroom, decorated and launched as a single gesture — the stock became the set.",
    story: [
      "Kiln & Palm's pieces are made in small runs by Lagos craftspeople, and the showroom needed to feel like their workshop's front room — not a gallery, not a warehouse. We arranged the stock into liveable vignettes, added the layers a workshop never has (rugs, light, objects), and left the making visible.",
      "The launch ran over two evenings so the design trade and the public never crowded each other. Production handled sound, light and flow across both nights, and the first evening sold out four of the seven collection pieces.",
      "The showroom still stands as we left it — the owners say customers keep asking who 'lives' there.",
    ],
    gallery: [
      { src: pic("kiln-palm-1", 1600, 1200), caption: "Vignette one — the lounge" },
      { src: pic("kiln-palm-2", 1400, 1050), caption: "Launch evening, second night" },
    ],
  },
];

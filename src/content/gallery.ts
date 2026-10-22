export type GalleryShot = {
  src: string;
  alt: string;
  caption: string;
  ratio: string;
  span: string;
  fit?: "cover" | "contain";
};

/**
 * Real Sambethi media, shot on site. Files live in `public/media/`.
 * Add new photographs here and they appear in the homepage "Recent frames" grid.
 */
export const gallery: GalleryShot[] = [
  {
    src: "/media/team.jpg",
    alt: "The Sambethi events crew, in matching blue and white shirts, at a dressed venue",
    caption: "The Sambethi crew — on site, Lagos",
    ratio: "aspect-[16/10]",
    span: "col-span-2 md:col-span-7",
  },
  {
    src: "/media/table-burgundy.jpg",
    alt: "Burgundy and ivory rose centrepiece with gold hoops on a dressed table",
    caption: "Burgundy, ivory & gold — a wedding tablescape",
    ratio: "aspect-square",
    span: "col-span-1 md:col-span-5",
  },
  {
    src: "/media/table-plum.jpg",
    alt: "Plum and white floral centrepiece on a gold stand above a dressed table",
    caption: "Plum & gold — table six, dressed",
    ratio: "aspect-[3/4]",
    span: "col-span-1 md:col-span-4",
  },
  {
    src: "/media/wedding-stage.webp",
    alt: "White wedding stage with a layered floral arch and blush roses",
    caption: "A white-and-gold wedding stage — detail",
    ratio: "aspect-[3/4]",
    span: "col-span-1 md:col-span-4",
  },
  {
    src: "/media/induction.jpg",
    alt: "New members receiving certificates at a corporate induction ceremony",
    caption: "A new-member induction — corporate ceremony",
    ratio: "aspect-[3/4]",
    span: "col-span-1 md:col-span-4",
  },
  {
    src: "/media/celebration-banner.webp",
    alt: "Large-format pink celebration banner designed for a wedding",
    caption: "Large-format celebration banner — 8.5 × 12 ft",
    ratio: "aspect-[8/3]",
    span: "col-span-2 md:col-span-12",
  },
];

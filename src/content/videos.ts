export type VideoClip = { src: string; no: string; caption: string };

/**
 * Homepage video content. Files live in `public/media/`.
 * The feature is a landscape (16:9) edit; the clips are portrait (9:16).
 */
export const videos: {
  feature: { src: string; caption: string };
  clips: VideoClip[];
} = {
  feature: {
    src: "/media/build-feature.mp4",
    caption: "The build, in wide — empty hall to set tables",
  },
  clips: [
    { src: "/media/reel-first-light.mp4", no: "01", caption: "First light, empty hall" },
    { src: "/media/reel-draping.mp4", no: "02", caption: "Draping the ceiling" },
    { src: "/media/reel-3.mp4", no: "03", caption: "The room, dressed" },
  ],
};

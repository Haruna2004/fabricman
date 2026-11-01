// Canvas colours. Keep the CSS twins in src/styles.css in step.
export type RGB = readonly [number, number, number]

export const C = {
  // shading targets: warm, never pure black or white
  shade: [40, 26, 14] as RGB,
  light: [255, 251, 242] as RGB,
  shadowInk: [62, 44, 24] as RGB,

  linen: [232, 229, 218] as RGB,
  cord: [112, 86, 60] as RGB, // maze walls
  couch: [214, 190, 140] as RGB, // the tacks holding the cord down
  basting: [201, 65, 59] as RGB, // pen door

  stitch: [96, 132, 104] as RGB, // pellets
  pearl: [240, 234, 222] as RGB, // power buttons
  pearlThread: [201, 65, 59] as RGB,

  hero: [201, 65, 59] as RGB,
  eye: [42, 34, 28] as RGB,

  moths: [
    [64, 84, 146], // chaser: indigo
    [184, 92, 136], // ambusher: rose
    [52, 132, 138], // flanker: teal
    [208, 146, 44], // shy: ochre
  ] as RGB[],
  fright: [138, 150, 178] as RGB,
  flash: [238, 232, 216] as RGB,
  knot: [246, 240, 226] as RGB,

  wood: [201, 150, 92] as RGB,
  woodLight: [238, 202, 150] as RGB,
  woodDark: [126, 84, 44] as RGB,
  grain: [110, 68, 32] as RGB,
  brass: [196, 156, 78] as RGB,
  brassLight: [250, 228, 166] as RGB,
  brassDark: [116, 84, 30] as RGB,

  felt: [214, 204, 184] as RGB, // d-pad
  feltEdge: [146, 120, 92] as RGB,
} as const

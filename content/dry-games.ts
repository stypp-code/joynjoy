// Dry Games & Adventure: the 17 dry attractions in the park brochure, with the brochure photos.

export type DryGame = { id: string; name: string; photo: string; alt: string };

const photo = (file: string) => `/images/photos/${file}`;

/** The two big adventures, shown first. */
export const dryFeatures: DryGame[] = [
  { id: "zipline", name: "Zipline", photo: photo("220-dry-zipline.jpg"), alt: "A rider on the zipline above green fields" },
  { id: "sky-cycling", name: "Sky Cycling", photo: photo("221-dry-sky-cycling.jpg"), alt: "A rider pedalling a bicycle along a high wire" },
];

export const dryGames: DryGame[] = [
  // TODO(confirm with park): joynjoyy.com still lists the VR theatre as "coming soon"; the brochure lists the 12D Theatre as open.
  { id: "12d-theatre", name: "12D Theatre", photo: photo("200-dry-12d-theatre.jpg"), alt: "An audience watching a dinosaur film in the 12D theatre" },
  { id: "bouncee", name: "Bouncee", photo: photo("201-dry-bouncee.jpg"), alt: "A colourful inflatable bouncy castle" },
  { id: "melt-down", name: "Melt Down", photo: photo("202-dry-melt-down.jpg"), alt: "The round inflatable Melt Down arena with its sweeping arms" },
  { id: "buzz-wire", name: "Buzz Wire", photo: photo("203-dry-buzz-wire.jpg"), alt: "A player guiding a loop along the buzz wire" },
  { id: "stick-catcher", name: "Stick Catcher", photo: photo("204-dry-stick-catcher.jpg"), alt: "A player reaching to catch falling sticks" },
  { id: "maze-runner", name: "Maze Runner", photo: photo("205-dry-maze-runner.jpg"), alt: "The red Maze Runner puzzle board" },
  { id: "kids-trampoline", name: "Kids Trampoline", photo: photo("206-dry-kids-trampoline.jpg"), alt: "Children jumping on a netted trampoline" },
  { id: "360-cycle", name: "360° Cycle", photo: photo("207-dry-360-cycle.jpg"), alt: "A rider on the 360 degree cycle loop" },
  { id: "wall-climbing", name: "Wall Climbing", photo: photo("208-dry-wall-climbing.jpg"), alt: "A climber on the climbing wall" },
  { id: "tyre-climbing", name: "Tyre Climbing", photo: photo("209-dry-tyre-climbing.jpg"), alt: "A tower of coloured tyres to climb" },
  { id: "zorbing", name: "Zorbing", photo: photo("210-dry-zorbing.jpg"), alt: "A person rolling inside a clear zorb ball on water" },
  { id: "land-zorbing", name: "Land Zorbing", photo: photo("211-dry-land-zorbing.jpg"), alt: "Two people inside a clear zorb ball on grass" },
  { id: "kids-low-rope", name: "Kids Low Rope Activities", photo: photo("212-dry-kids-low-rope.jpg"), alt: "A child in a harness on the low rope course" },
  { id: "massage-chair", name: "Massage Chair", photo: photo("213-dry-massage-chair.jpg"), alt: "A reclining massage chair" },
  { id: "express-train", name: "Joy n Joyy Express Train", photo: photo("214-dry-joynjoyy-express-train.jpg"), alt: "The red Joy n Joyy Express toy train" },
];

export const dryGamesCount = dryFeatures.length + dryGames.length;

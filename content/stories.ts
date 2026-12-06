// Guest quotes. These four are the real quotes on the current site, written before opening.
// They are marked "Pre-opening quote" until real visitor quotes replace them.

export const preOpeningQuotes = [
  {
    title: "Anticipation beyond words",
    quote:
      "We've heard whispers about Joy n Joyy, and the excitement is real! A waterpark by the serene Sharavati River sounds like the perfect mix of fun and nature. Our kids can't wait to dive into the wave pool and lazy river at Joy n Joyy!",
    name: "Jagadeesh S",
    place: "Karwar",
  },
  {
    title: "A game-changer for Honnavar",
    quote:
      "As a resident of Honnavara, I'm thrilled to see such a world-class destination opening here. Joy n Joyy will be a hotspot for adventure and tourism, putting Honnavar on the map. Can't wait to experience the thrill firsthand!",
    name: "Sadanand",
    place: "Honnavar",
  },
  {
    title: "Perfect for team outings",
    quote:
      "We're already planning our team outing at Joy n Joyy. With adventure sports, amazing attractions, and serene landscapes, it's bound to be a day of fun and bonding for our colleagues. Looking forward to the launch!",
    name: "Anvith, Business Manager",
    place: "Siddapur",
  },
  {
    title: "Adventure meets nature",
    quote:
      "The idea of combining water sport activities with the natural beauty of Honnavar is genius! I'm especially excited about the virtual reality theatre and dashing cars. Joy n Joyy is about to become my go-to escape for weekend adventures!",
    name: "Vinayak Naik",
    place: "Student",
  },
];

export const reels = [
  { id: "01", title: "First drop on the slide" },
  { id: "02", title: "Wave pool at noon" },
  { id: "03", title: "Rain dance" },
  { id: "04", title: "Lazy river" },
  { id: "05", title: "Little ones at play" },
].map((r) => ({ ...r, video: `VIDEO-reel-${r.id}`, poster: `ART-reel-poster-${r.id}` }));

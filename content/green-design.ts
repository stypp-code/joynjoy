/** Green design: the text of the previous website's "Green and Eco-Friendly Design" page, unchanged apart from the park's name. */
export type GreenTopic = { id: string; title: string; intro?: string[]; points?: { title: string; text: string }[]; list?: string[] };

export const greenDesign = {
  title: "Green and eco-friendly design",
  intro:
    "At Joy n Joyy, we believe in creating a fun and exciting environment while taking care of our planet. Our commitment to sustainability goes hand in hand with providing a world-class water park experience. From energy efficiency to water conservation, we have thoughtfully designed our park to reduce our environmental impact and protect the natural surroundings.",
  contact: "For more information about our sustainability efforts or to learn how you can get involved, please contact us.",
};

export const greenTopics: GreenTopic[] = [
  {
    id: "commitment",
    title: "Our commitment to sustainability",
    intro: [
      "Joy n Joyy is dedicated to being an eco-friendly destination. We understand the importance of preserving the environment for future generations and have implemented several green initiatives to reduce our carbon footprint. Our goal is to create a park that balances entertainment with environmental responsibility.",
    ],
  },
  {
    id: "water",
    title: "Water conservation and recycling",
    intro: ["As a water park, we know how crucial water is to our operations, and we take special care to use this precious resource responsibly."],
    points: [
      { title: "Advanced water filtration systems", text: "We utilize state-of-the-art water filtration and recycling systems that allow us to reuse up to 80% of the water in our pools and attractions. By filtering and treating the water, we reduce the amount of fresh water required and maintain high standards of water cleanliness and hygiene." },
      { title: "Low-flow water features", text: "Our park is equipped with low-flow water features in certain attractions, such as splash pads and interactive play areas. These water features minimize water waste while still providing an exciting experience for our guests." },
    ],
  },
  {
    id: "energy",
    title: "Energy efficiency",
    intro: ["At Joy n Joyy, we have taken several steps to ensure our park is energy efficient, reducing our reliance on non-renewable resources."],
    points: [
      { title: "Solar power integration", text: "We have installed solar panels in key areas of the park, which provide clean, renewable energy for park operations. Solar energy helps power our lighting, heating, and operational systems, significantly reducing our carbon emissions." },
      { title: "Energy-efficient lighting", text: "Throughout the park, we use energy-efficient LED lighting, which consumes less power while providing bright, clear illumination. Motion sensors and timers ensure that lights are only used when needed, further conserving energy." },
      { title: "Energy-saving equipment", text: "Our rides and attractions use energy-efficient motors and systems that are designed to minimize electricity consumption without compromising the fun and excitement." },
    ],
  },
  {
    id: "waste",
    title: "Waste management and recycling",
    points: [
      { title: "Recycling stations", text: "Joy n Joyy is equipped with clearly marked recycling stations throughout the park, encouraging guests to dispose of waste responsibly. We recycle plastic, paper, and glass to ensure that waste is minimized and properly managed." },
      { title: "Composting organic waste", text: "Our park restaurants and food outlets participate in composting programs that process organic waste such as food scraps and biodegradable materials. This helps reduce landfill waste and turns organic materials into nutrient-rich compost for local farming and landscaping." },
      { title: "Eco-friendly materials", text: "Wherever possible, we use eco-friendly materials, such as biodegradable utensils and plates in our food courts, reducing the environmental impact of single-use plastics." },
    ],
  },
  {
    id: "landscaping",
    title: "Sustainable landscaping",
    points: [
      { title: "Native and drought-resistant plants", text: "Our park is beautifully landscaped using a variety of native and drought-resistant plants. These plants require less water and are well-suited to the local climate, reducing the need for excessive irrigation." },
      { title: "Water-efficient irrigation", text: "Our irrigation system is designed with water efficiency in mind. We use drip irrigation and timed sprinklers to ensure that our gardens and green spaces are well-maintained without wasting water." },
    ],
  },
  {
    id: "construction",
    title: "Eco-friendly construction",
    intro: ["Joy n Joyy was built with sustainability at the forefront of our design."],
    points: [
      { title: "Sustainable building materials", text: "During construction, we used sustainable building materials like recycled steel, eco-friendly concrete, and locally sourced materials to reduce the environmental impact of building the park." },
      { title: "Green roofing", text: "Some of our buildings and pavilions feature green roofs, which are covered with vegetation. These green roofs provide natural insulation, reduce energy use, and help to improve air quality by absorbing CO2." },
    ],
  },
  {
    id: "education",
    title: "Environmental education and awareness",
    intro: ["We believe in not only implementing green practices but also educating our guests on how they can contribute to a more sustainable world."],
    points: [
      { title: "Green tours and eco-learning programs", text: "Joy n Joyy offers guided green tours that provide insights into our eco-friendly initiatives. These tours help guests learn about water conservation, recycling, and how they can apply these practices in their daily lives." },
      { title: "Eco-friendly signage and awareness campaigns", text: "Throughout the park, eco-friendly signage provides information on recycling, energy use, and water conservation. We actively promote environmental awareness through campaigns, events, and partnerships with local environmental organizations." },
    ],
  },
  {
    id: "community",
    title: "Supporting the local community",
    intro: ["At Joy n Joyy, sustainability also means supporting the local economy and community."],
    points: [
      { title: "Local partnerships", text: "We partner with local suppliers and vendors to source fresh, locally grown produce for our restaurants. By doing this, we reduce transportation-related emissions and support small businesses in the community." },
      { title: "Community engagement", text: "We are committed to helping protect the environment through local outreach programs. We regularly host community clean-up events and collaborate with environmental organizations to promote conservation efforts in and around the Honnavar region." },
    ],
  },
  {
    id: "goals",
    title: "Future sustainability goals",
    intro: ["Our journey towards sustainability is ongoing. In the coming years, we plan to:"],
    list: [
      "Increase our use of renewable energy sources.",
      "Further reduce water usage through innovative technologies.",
      "Expand our waste reduction programs to include zero-waste initiatives.",
      "Continue educating our guests about sustainable practices and encourage their participation in preserving the environment.",
    ],
  },
  {
    id: "join",
    title: "Join us in making a difference",
    intro: [
      "We invite all of our guests to join us in our efforts to protect the environment. Together, we can make a positive impact on the planet while enjoying a day full of fun and adventure at Joy n Joyy.",
      "Thank you for supporting our commitment to a greener, more eco-friendly future!",
    ],
  },
];

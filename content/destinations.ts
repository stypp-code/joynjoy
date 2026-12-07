// Ten nearby places, with distances from the park. Photos only where the park has one;
// the others show a navy card with an icon (no stock or AI images).

export type Destination = { id: string; name: string; km: number; note?: string; photo?: string };

export const destinations: Destination[] = [
  { id: "kandla-walk", name: "Kandla Walk", km: 5, note: "A calm shoreline walk with sea views", photo: "/images/nearby/n_mangrove.jpg" },
  { id: "apsarakonda", name: "Apsarakonda", km: 6, note: "Waterfall and beach", photo: "/images/nearby/n_apsara.jpg" },
  { id: "idagunji-temple", name: "Idagunji Temple", km: 15, note: "Ganesha temple", photo: "/images/nearby/n_idagunji.jpg" },
  { id: "haigunda-islands", name: "Haigunda Islands", km: 22, note: "Islands on the Sharavati" },
  { id: "mirjan-fort", name: "Mirjan Fort", km: 25, note: "Old laterite fort" },
  { id: "murudeshwara", name: "Murudeshwara", km: 30, note: "Temple town by the sea", photo: "/images/nearby/n_shiva.jpg" },
  { id: "chaturmukha-basadi", name: "Chaturmukha Basadi", km: 30, note: "Four-faced Jain temple" },
  { id: "om-beach", name: "OM Beach, Gokarna", km: 35, note: "Beach on the Gokarna coast", photo: "/images/nearby/n_om.jpg" },
  { id: "yana-caves", name: "Yana Caves", km: 40, note: "Rock towers in the forest" },
  { id: "basavarayana-durga", name: "Basavarayana Durga", km: 40, note: "Island fort" },
];

// Getting here
export const address = "Door No 75, Angadihitlu, PO Mavinakurva, Honnavara, North Kanara, Karnataka 581335";
export const fromHonnavar = "2.5 km from Honnavar";
export const mapEmbed = "https://www.google.com/maps?q=14.2720495,74.4605375&z=15&output=embed";
export const directionsHref = "https://www.google.com/maps/dir/?api=1&destination=14.2720495,74.4605375";

export const byTrain = {
  line: "Take the train to Honnavar Railway Station, then the park's shuttle, or a taxi or auto.",
  routes: [
    { from: "Goa", km: 120, time: "~3 h" },
    { from: "Mangaluru", km: 200, time: "~5 h" },
    { from: "Mysuru", km: 456, time: "~13 h" },
    { from: "Bengaluru", km: 520, time: "~9 h" },
  ],
};
export const byCar = [
  { from: "Shivamogga", km: 130, time: "~3 h" },
  { from: "Goa", km: 150, time: "~3 h" },
  { from: "Haveri", km: 176, time: "~3.5 h" },
  { from: "Mangaluru", km: 180, time: "~4 h" },
  { from: "Hubballi", km: 184, time: "~3.5 h" },
];
export const parking = "Spacious parking for cars and bikes.";

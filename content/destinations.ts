// Ten nearby places. Distances from the park are not in the brief, so they stay as [XX] km.
// The one-line notes are short descriptions for the park to check.

export const destinations = [
  { id: "apsarakonda", name: "Apsarakonda", note: "Waterfall and beach", photo: "PHOTO-dest-01" },
  { id: "kandla-walk", name: "Kandla Walk", note: "[ONE-LINE NOTE]", photo: "PHOTO-dest-02" },
  { id: "murudeshwara", name: "Murudeshwara", note: "Temple town by the sea", photo: "PHOTO-dest-03" },
  { id: "yana-caves", name: "Yana Caves", note: "Rock towers in the forest", photo: "PHOTO-dest-04" },
  { id: "chaturmukha-basadi", name: "Chaturmukha Basadi", note: "Four-faced Jain temple", photo: "PHOTO-dest-05" },
  { id: "idagunji-temple", name: "Idagunji Temple", note: "Ganesha temple", photo: "PHOTO-dest-06" },
  { id: "basavarayana-durga", name: "Basavarayana Durga", note: "Island fort", photo: "PHOTO-dest-07" },
  { id: "haigunda-islands", name: "Haigunda Islands", note: "Islands on the Sharavati", photo: "PHOTO-dest-08" },
  { id: "om-beach", name: "OM Beach, Gokarna", note: "Beach on the Gokarna coast", photo: "PHOTO-dest-09" },
  { id: "mirjan-fort", name: "Mirjan Fort", note: "Old laterite fort", photo: "PHOTO-dest-10" },
].map((d) => ({ ...d, distance: "[XX] km" }));

// Getting here (section 6)
export const busRoutes = [
  { from: "Shivamogga", km: 130 },
  { from: "Goa", km: 150 },
  { from: "Haveri", km: 176 },
  { from: "Mangaluru", km: 180 },
  { from: "Hubli", km: 184 },
  { from: "Bengaluru", km: 450 },
];

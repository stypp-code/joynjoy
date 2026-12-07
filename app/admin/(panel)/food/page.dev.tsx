import type { Metadata } from "next";
import { ItemsScreen } from "@/components/admin/ItemsScreen";
import { foodGroups, foodItems } from "@/content/admin-sample";

export const metadata: Metadata = { title: "Staff: Food items", description: "Joy n Joyy staff panel, food items. Preview with sample data." };

export default function Page() {
  return (
    <ItemsScreen
      kind="food"
      title="Food items"
      icon="admin-fork-knife"
      line="Meals guests can add at booking step 3. Switch an item off when it runs out."
      groups={foodGroups}
      items={foodItems}
      photoSlot="ART-dining-veg"
    />
  );
}

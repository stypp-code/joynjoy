import type { Metadata } from "next";
import { ItemsScreen } from "@/components/admin/ItemsScreen";
import { shopGroupNames, shopItems } from "@/content/admin-sample";

export const metadata: Metadata = { title: "Staff: Shop items", description: "Joy n Joyy staff panel, shop items. Preview with sample data." };

export default function Page() {
  return (
    <ItemsScreen
      kind="shop"
      title="Shop items"
      icon="admin-bag"
      line="Items guests order online and collect at the park. There is no home delivery."
      groups={shopGroupNames}
      items={shopItems}
      photoSlot="ART-shop-clothing"
    />
  );
}

import { getItems } from "../lib/api";
import ItemCard from "../../components/ItemCard";

export default async function ItemsPage() {
  const items = await getItems();

  return (
    <div className="container mx-auto py-10 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

import { useMemo, useState } from "react";
import { products, categories } from "../data/products";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/ProductCard";

export default function Products() {
  const { addItem } = useCart();
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const categoryOk = category === "All" || p.category === category;
      const queryOk = !query || p.title.toLowerCase().includes(query.toLowerCase());
      return categoryOk && queryOk;
    });
  }, [category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">All Products</h1>
        <div className="flex gap-2">
          <select className="select select-bordered" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>All</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input className="input input-bordered" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={(prod) => addItem(prod, 1)} />
        ))}
      </div>
    </div>
  );
}

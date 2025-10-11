import { Heart, Star } from "lucide-react";
import type { Product } from "../types";
import { Link } from "react-router-dom";

export function ProductCard({ product, onAdd }: { product: Product; onAdd?: (p: Product) => void }) {
  return (
    <div className="card bg-base-200 hover:shadow-xl transition-shadow">
      <figure className="aspect-[4/3] overflow-hidden">
        <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
      </figure>
      <div className="card-body">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <Link to={`/product/${product.id}`} className="card-title text-base hover:underline">
              {product.title}
            </Link>
            <div className="text-sm opacity-70">{product.category}</div>
          </div>
          <button className="btn btn-ghost btn-square" aria-label="Save">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="font-semibold">${product.price.toFixed(2)}</div>
          {product.rating && (
            <div className="badge badge-ghost gap-1"><Star className="w-3 h-3" /> {product.rating}</div>
          )}
        </div>
        <div className="card-actions justify-end">
          <button className="btn btn-primary" onClick={() => onAdd?.(product)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

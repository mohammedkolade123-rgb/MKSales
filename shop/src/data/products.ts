import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "p-aurora-hoodie",
    title: "Aurora Fleece Hoodie",
    description: "Cozy, premium fleece with minimalist embroidery.",
    price: 64.0,
    imageUrl:
      "https://images.unsplash.com/photo-1520975954732-35dd22f475ae?q=80&w=1200&auto=format&fit=crop",
    category: "Apparel",
    rating: 4.7,
  },
  {
    id: "p-lumen-tee",
    title: "Lumen Cotton Tee",
    description: "Ultra-soft, breathable everyday tee.",
    price: 24.0,
    imageUrl:
      "https://images.unsplash.com/photo-1520975661595-6453be3f7070?q=80&w=1200&auto=format&fit=crop",
    category: "Apparel",
    rating: 4.5,
  },
  {
    id: "p-journey-backpack",
    title: "Journey Backpack",
    description: "Water-resistant with laptop sleeve and quick-access pockets.",
    price: 98.0,
    imageUrl:
      "https://images.unsplash.com/photo-1514477917009-389c76a86b68?q=80&w=1200&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.8,
  },
  {
    id: "p-eclipse-watch",
    title: "Eclipse Watch",
    description: "Matte steel, sapphire glass, minimalist dial.",
    price: 149.0,
    imageUrl:
      "https://images.unsplash.com/photo-1511388583755-9a2a7a7d3f56?q=80&w=1200&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.6,
  },
  {
    id: "p-studio-headphones",
    title: "Studio Headphones",
    description: "Balanced sound with plush over-ear comfort.",
    price: 199.0,
    imageUrl:
      "https://images.unsplash.com/photo-1518443781150-85a2f9d2e7cc?q=80&w=1200&auto=format&fit=crop",
    category: "Electronics",
    rating: 4.4,
  },
  {
    id: "p-peak-sneakers",
    title: "Peak Knit Sneakers",
    description: "Featherlight knit with responsive cushioning.",
    price: 89.0,
    imageUrl:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop",
    category: "Apparel",
    rating: 4.3,
  },
  {
    id: "p-candela-lamp",
    title: "Candela Desk Lamp",
    description: "Dimmable LED with flexible arm.",
    price: 59.0,
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
    category: "Home & Living",
    rating: 4.2,
  },
  {
    id: "p-brew-kettle",
    title: "Brew Kettle Pro",
    description: "Precision temperature control electric kettle.",
    price: 129.0,
    imageUrl:
      "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=1200&auto=format&fit=crop",
    category: "Home & Living",
    rating: 4.6,
  },
  {
    id: "p-silk-scarf",
    title: "Silk Scarf",
    description: "Hand-rolled edges, lustrous finish.",
    price: 45.0,
    imageUrl:
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.1,
  },
  {
    id: "p-amber-candle",
    title: "Amber Scented Candle",
    description: "Warm amber, cedarwood, vanilla blend.",
    price: 22.0,
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
    category: "Home & Living",
    rating: 4.0,
  },
  {
    id: "p-smart-speaker",
    title: "Smart Speaker Mini",
    description: "Room-filling sound with voice assistant.",
    price: 79.0,
    imageUrl:
      "https://images.unsplash.com/photo-1580026773982-2c0b17fc2c76?q=80&w=1200&auto=format&fit=crop",
    category: "Electronics",
    rating: 4.5,
  },
  {
    id: "p-skin-serum",
    title: "Radiance Skin Serum",
    description: "Vitamin C + HA glow formula.",
    price: 39.0,
    imageUrl:
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1200&auto=format&fit=crop",
    category: "Beauty",
    rating: 4.3,
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const categories = Array.from(
  new Set(products.map((p) => p.category))
).sort();

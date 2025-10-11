import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/ProductCard";

export default function Home() {
  const { addItem } = useCart();
  const featured = products.slice(0, 4);

  return (
    <div>
      <section className="relative">
        <div className="hero min-h-[60vh]" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto=format&fit=crop')` }}>
          <div className="hero-overlay bg-black/40" />
          <div className="hero-content text-center text-neutral-content">
            <div className="max-w-2xl">
              <h1 className="mb-2 text-5xl font-extrabold tracking-tight">Elevate the Everyday</h1>
              <p className="mb-6 opacity-90">Design-forward essentials made with premium materials and a planet-first mindset.</p>
              <div className="flex justify-center gap-3">
                <Link className="btn btn-primary" to="/products">Shop now</Link>
                <a className="btn btn-ghost" href="#featured">Explore</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured</h2>
          <Link to="/products" className="link link-hover">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={(prod) => addItem(prod, 1)} />
          ))}
        </div>
      </section>

      <section className="bg-base-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-10 items-center">
          <img className="rounded-xl object-cover w-full h-80" src="https://images.unsplash.com/photo-1513267048331-5611cad62e41?q=80&w=1200&auto=format&fit=crop" alt="Editorial" />
          <div>
            <h3 className="text-2xl font-bold mb-2">Craft without compromise</h3>
            <p className="opacity-80 mb-4">We obsess over details so you do not have to. From fabric to finish, every piece is built to last and designed to be loved.</p>
            <Link to="/about" className="btn btn-outline">Learn more</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

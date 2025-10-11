import { useState } from "react";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { itemCount, subtotal, items, updateQuantity, removeItem } = useCart();
  const [open, setOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-full flex flex-col bg-base-100 text-base-content">
      <header className="sticky top-0 z-40 backdrop-blur border-b border-base-300 bg-base-100/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="btn btn-ghost btn-square lg:hidden" onClick={() => setMobileNavOpen((v) => !v)} aria-label="Toggle menu">
                {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <Link to="/" className="font-extrabold text-xl tracking-tight">
                Aurora
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-6">
              <Link className="link link-hover" to="/products">Products</Link>
              <Link className="link link-hover" to="/about">About</Link>
              <Link className="link link-hover" to="/contact">Contact</Link>
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2">
                <div className="join">
                  <input className="input input-bordered join-item w-48" placeholder="Search" />
                  <button className="btn btn-primary join-item"><Search className="w-4 h-4" /></button>
                </div>
              </div>
              <button className="btn btn-ghost btn-square" onClick={() => setOpen(true)} aria-label="Open cart">
                <div className="indicator">
                  <ShoppingCart className="w-5 h-5" />
                  {itemCount > 0 && (
                    <span className="badge badge-primary badge-sm indicator-item">{itemCount}</span>
                  )}
                </div>
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <div className="lg:hidden pb-4">
              <div className="flex flex-col gap-2">
                <Link className="btn btn-ghost justify-start" to="/products" onClick={() => setMobileNavOpen(false)}>Products</Link>
                <Link className="btn btn-ghost justify-start" to="/about" onClick={() => setMobileNavOpen(false)}>About</Link>
                <Link className="btn btn-ghost justify-start" to="/contact" onClick={() => setMobileNavOpen(false)}>Contact</Link>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-base-300 bg-base-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="font-extrabold text-xl mb-2">Aurora</div>
              <p className="text-sm opacity-70">Design-forward essentials, crafted to last.</p>
            </div>
            <div>
              <div className="font-semibold mb-2">Shop</div>
              <ul className="space-y-1 text-sm opacity-80">
                <li><Link to="/products">All Products</Link></li>
                <li><a>New Arrivals</a></li>
                <li><a>Best Sellers</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Company</div>
              <ul className="space-y-1 text-sm opacity-80">
                <li><Link to="/about">About</Link></li>
                <li><a>Careers</a></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-2">Newsletter</div>
              <div className="join">
                <input className="input input-bordered join-item" placeholder="Your email" />
                <button className="btn btn-primary join-item">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-xs opacity-60">© {new Date().getFullYear()} Aurora Co.</div>
        </div>
      </footer>

      <dialog className={`modal ${open ? "modal-open" : ""}`} onClose={() => setOpen(false)}>
        <div className="modal-box max-w-2xl">
          <h3 className="font-bold text-lg">Your Cart</h3>
          <div className="py-4 space-y-4">
            {items.length === 0 ? (
              <div className="text-sm opacity-70">Your cart is empty.</div>
            ) : (
              items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-4">
                  <img src={product.imageUrl} alt={product.title} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium flex items-center gap-2">
                      {product.title}
                      <span className="badge badge-ghost badge-sm">{product.category}</span>
                    </div>
                    <div className="text-sm opacity-70">${product.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      max={99}
                      value={quantity}
                      className="input input-bordered w-16"
                      onChange={(e) => updateQuantity(product.id, Number(e.target.value))}
                    />
                    <button className="btn btn-ghost" onClick={() => removeItem(product.id)}>Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="modal-action items-center">
            <div className="flex-1" />
            <div className="font-semibold">Subtotal: ${subtotal.toFixed(2)}</div>
            <Link to="/checkout" className="btn btn-primary" onClick={() => setOpen(false)}>Checkout</Link>
            <button className="btn" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop" onClick={() => setOpen(false)}>
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}

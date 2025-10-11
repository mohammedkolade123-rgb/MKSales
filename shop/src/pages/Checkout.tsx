import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const shipping = subtotal > 100 ? 0 : 8;
  const total = Number((subtotal + shipping).toFixed(2));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-2xl font-bold">Checkout</h1>
        {items.length === 0 ? (
          <div className="alert">Your cart is empty.</div>
        ) : (
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-4">
                <img src={product.imageUrl} alt={product.title} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-medium">{product.title}</div>
                  <div className="text-sm opacity-70">${product.price.toFixed(2)}</div>
                </div>
                <input
                  type="number"
                  min={0}
                  max={99}
                  value={quantity}
                  className="input input-bordered w-20"
                  onChange={(e) => updateQuantity(product.id, Number(e.target.value))}
                />
                <button className="btn btn-ghost" onClick={() => removeItem(product.id)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card bg-base-200">
        <div className="card-body">
          <div className="font-semibold">Order Summary</div>
          <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
          <div className="divider" />
          <div className="flex justify-between font-semibold"><span>Total</span><span>${total.toFixed(2)}</span></div>
          <button className="btn btn-primary mt-4" disabled={items.length === 0} onClick={clearCart}>Place order</button>
        </div>
      </div>
    </div>
  );
}

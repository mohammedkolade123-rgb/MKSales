import { useParams, Link } from "react-router-dom";
import { getProductById, products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = id ? getProductById(id) : undefined;
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="alert alert-warning">Product not found.</div>
        <Link to="/products" className="btn mt-4">Back to products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <img src={product.imageUrl} alt={product.title} className="w-full h-[480px] object-cover rounded-xl" />
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <div className="opacity-70 mb-4">{product.category}</div>
          <div className="prose max-w-none mb-6">{product.description}</div>
          <div className="text-2xl font-semibold mb-6">${product.price.toFixed(2)}</div>
          <div className="flex gap-3">
            <button className="btn btn-primary" onClick={() => addItem(product, 1)}>Add to cart</button>
            <Link to="/products" className="btn">Back</Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="card bg-base-200 hover:shadow-md">
                <figure className="aspect-[4/3] overflow-hidden">
                  <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body">
                  <div className="font-medium">{p.title}</div>
                  <div className="opacity-70">${p.price.toFixed(2)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

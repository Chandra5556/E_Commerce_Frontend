import { useState, useEffect } from 'react';
import { getProducts, addToCart } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(null);
  const { token } = useAuth();
  const navigate = useNavigate();

    useEffect(() => {
        getProducts().then(data => { setProducts(data); setLoading(false); });
    }, []);

  const handleAddToCart = async (product_id) => {
    if (!token) { navigate('/login'); return; }
    setAdding(product_id);
    const res = await addToCart({ product_id, quantity: 1 }, token);
    setAdding(null);
    alert(res.message || res.error);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-pink-50">
      <div className="text-center">
        <div className="text-6xl animate-bounce mb-4">🛍️</div>
        <p className="text-fuchsia-600 font-black text-xl">Loading products...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-orange-50">
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white py-12 px-6 text-center">
        <h1 className="text-4xl font-black mb-2">🛍️ Our Products</h1>
        <p className="text-white/80">Best deals, best quality!</p>
      </div>
      <div className="p-8 max-w-6xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😢</div>
            <p className="text-gray-500 font-bold text-xl">Products levu ra! Admin products add cheyyli.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <div key={product.id}
                className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden border border-gray-100 group">
                <div className={`h-48 flex items-center justify-center text-6xl bg-gradient-to-br ${
                  ['from-violet-100 to-fuchsia-100','from-pink-100 to-orange-100','from-cyan-100 to-blue-100'][i%3]
                }`}>
                  {product.image_url && product.image_url !== 'https://example.com/iphone.jpg'
                    ? <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
                    : '📦'}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black text-gray-800 mb-1">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-fuchsia-600">₹{product.price.toLocaleString()}</span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      product.stock > 5 ? 'bg-green-100 text-green-600' : product.stock > 0 ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                    </span>
                  </div>
                  <button onClick={() => handleAddToCart(product.id)}
                    disabled={product.stock === 0 || adding === product.id}
                    className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white py-3 rounded-2xl font-black hover:opacity-90 hover:scale-[1.02] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
                    {adding === product.id ? '⏳ Adding...' : '🛒 Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
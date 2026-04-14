import { useState, useEffect } from 'react';
import { getCart, placeOrder } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

    useEffect(() => {
        getCart(token).then(data => { setCart(data); setLoading(false); });
    }, []);

  const handlePlaceOrder = async () => {
    setPlacing(true);
    const res = await placeOrder(token);
    setPlacing(false);
    if (res.order_id) {
      alert(`🎉 Order placed! ID: ${res.order_id} | Total: ₹${res.total}`);
      navigate('/orders');
    } else alert(res.error);
  };

  const total = cart.reduce((sum, item) => sum + item.total, 0);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-pink-50">
      <div className="text-center"><div className="text-6xl animate-bounce mb-4">🛒</div>
        <p className="text-fuchsia-600 font-black text-xl">Loading cart...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-orange-50">
      <div className="bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white py-12 px-6 text-center">
        <h1 className="text-4xl font-black mb-2">🛒 My Cart</h1>
        <p className="text-white/80">{cart.length} items waiting for you!</p>
      </div>
      <div className="p-8 max-w-4xl mx-auto">
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-md">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-500 font-black text-xl mb-6">Cart empty ra!</p>
            <button onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-8 py-3 rounded-2xl font-black hover:opacity-90 transition-all">
              Products chuddu →
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-3xl shadow-md overflow-hidden">
              {cart.map((item, i) => (
                <div key={item.cart_id}
                  className={`flex items-center gap-4 p-5 ${i !== cart.length-1 ? 'border-b border-gray-100' : ''}`}>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-2xl font-black text-fuchsia-500 flex-shrink-0">
                    {item.product_name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-gray-800">{item.product_name}</p>
                    <p className="text-gray-500 text-sm">₹{item.price} × {item.quantity}</p>
                  </div>
                  <span className="text-fuchsia-600 font-black text-lg">₹{item.total.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-black text-gray-700">Grand Total</span>
                <span className="text-3xl font-black text-fuchsia-600">₹{total.toLocaleString()}</span>
              </div>
              <button onClick={handlePlaceOrder} disabled={placing}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-2xl font-black text-xl hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg disabled:opacity-60">
                {placing ? '⏳ Placing...' : '🎉 Place Order'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
import { useState, useEffect } from 'react';
import { getOrders } from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const statusConfig = {
  pending:    { color: 'bg-yellow-100 text-yellow-700', icon: '⏳' },
  processing: { color: 'bg-blue-100 text-blue-700',    icon: '⚙️' },
  shipped:    { color: 'bg-violet-100 text-violet-700', icon: '🚚' },
  delivered:  { color: 'bg-green-100 text-green-700',  icon: '✅' },
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const navigate = useNavigate();

    useEffect(() => {
        getOrders(token).then(data => { setOrders(data); setLoading(false); });
    }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-pink-50">
      <div className="text-center"><div className="text-6xl animate-bounce mb-4">📦</div>
        <p className="text-fuchsia-600 font-black text-xl">Loading orders...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-orange-50">
      <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white py-12 px-6 text-center">
        <h1 className="text-4xl font-black mb-2">📦 My Orders</h1>
        <p className="text-white/80">{orders.length} orders total</p>
      </div>
      <div className="p-8 max-w-3xl mx-auto">
        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-md">
            <div className="text-6xl mb-4">📦</div>
            <p className="text-gray-500 font-black text-xl mb-6">Orders levu ra!</p>
            <button onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-3 rounded-2xl font-black hover:opacity-90 transition-all">
              Shopping cheyyi →
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => {
              const s = statusConfig[order.status] || statusConfig.pending;
              return (
                <div key={order.order_id} className="bg-white rounded-3xl shadow-md p-6 hover:shadow-lg transition-all border border-gray-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl font-black text-gray-800">Order #{order.order_id}</span>
                        <span className={`${s.color} text-xs font-black px-3 py-1 rounded-full`}>
                          {s.icon} {order.status}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">{order.created_at}</p>
                    </div>
                    <span className="text-2xl font-black text-fuchsia-600">₹{order.total.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
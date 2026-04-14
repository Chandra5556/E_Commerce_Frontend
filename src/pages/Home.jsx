import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Home = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { 
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
    }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-orange-50">

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 text-white py-28 px-6 text-center">
        <div className="absolute inset-0 opacity-20"
          style={{backgroundImage:'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize:'60px 60px'}} />
        <div className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="bg-white/20 text-white text-sm font-bold px-4 py-1 rounded-full mb-4 inline-block">🚀 New Arrivals Every Day</span>
          <h1 className="text-6xl font-black mb-4 drop-shadow-lg">Welcome to <span className="text-yellow-300">ShopZone!</span> 🛒</h1>
          <p className="text-xl mb-8 text-white/90 max-w-xl mx-auto">Discover amazing products at unbeatable prices. Shop smart, shop fast!</p>
          <Link to="/products"
            className="bg-yellow-400 text-gray-900 px-10 py-4 rounded-full font-black text-lg hover:bg-yellow-300 hover:scale-105 transition-all shadow-xl inline-block">
            Shop Now →
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto -mt-8 px-6 relative z-10">
        {[
          { num: '10K+', label: 'Products' },
          { num: '50K+', label: 'Happy Customers' },
          { num: '24hr', label: 'Fast Delivery' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-4 text-center border border-gray-100">
            <div className="text-2xl font-black text-fuchsia-600">{s.num}</div>
            <div className="text-gray-500 text-sm font-semibold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="py-20 px-6">
        <h2 className="text-4xl font-black text-center mb-3 text-gray-800">Why ShopZone? 🤔</h2>
        <p className="text-center text-gray-500 mb-12">Everything you need, nothing you don't</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: '🚀', title: 'Fast Delivery', desc: '24 hours lo delivery guaranteed! Hyderabad lo same day possible!', color: 'from-violet-500 to-fuchsia-500' },
            { icon: '💰', title: 'Best Prices', desc: 'Market lo anni kante cheap! Daily deals and offers!', color: 'from-fuchsia-500 to-pink-500' },
            { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions. Razorpay & UPI supported!', color: 'from-pink-500 to-orange-400' },
          ].map((f, i) => (
            <div key={i} className="group bg-white rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 overflow-hidden border border-gray-100">
              <div className={`bg-gradient-to-r ${f.color} p-6 text-center`}>
                <span className="text-5xl">{f.icon}</span>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-black mb-2 text-gray-800">{f.title}</h3>
                <p className="text-gray-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-orange-400 via-pink-500 to-violet-600 py-16 px-6 text-center text-white mx-6 rounded-3xl mb-16 max-w-5xl md:mx-auto">
        <h2 className="text-4xl font-black mb-3">Ready to Shop? 🛍️</h2>
        <p className="mb-8 text-white/90 text-lg">Register cheyyi and exclusive deals access cheyyi!</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/register" className="bg-white text-fuchsia-600 px-8 py-3 rounded-full font-black hover:scale-105 transition-all shadow-lg">
            Register Now
          </Link>
          <Link to="/products" className="bg-white/20 text-white border-2 border-white px-8 py-3 rounded-full font-black hover:bg-white/30 transition-all">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
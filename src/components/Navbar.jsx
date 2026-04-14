import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 text-white px-6 py-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tight flex items-center gap-2">
          🛒 <span className="text-yellow-300">Shop</span>Zone
        </Link>
        <div className="flex gap-2 items-center">
          {[
            { path: '/products', label: '🛍️ Products' },
            ...(token ? [
              { path: '/cart', label: '🛒 Cart' },
              { path: '/orders', label: '📦 Orders' },
            ] : [])
          ].map(({ path, label }) => (
            <Link key={path} to={path}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${
                isActive(path) ? 'bg-white text-fuchsia-600' : 'hover:bg-white/20'
              }`}>
              {label}
            </Link>
          ))}
          {token ? (
            <button onClick={handleLogout}
              className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full font-bold text-sm transition-all ml-2">
              Logout 👋
            </button>
          ) : (
            <>
              <Link to="/login" className="hover:bg-white/20 px-4 py-2 rounded-full font-bold text-sm transition-all">Login</Link>
              <Link to="/register" className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-black text-sm hover:bg-yellow-300 transition-all">
                Register ✨
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
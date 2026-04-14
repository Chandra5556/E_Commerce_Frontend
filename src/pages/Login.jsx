import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await loginUser(form);
    setLoading(false);
    if (res.token) { login(res.token); navigate('/products'); }
    else setError(res.error || 'Login failed!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-fuchsia-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-violet-600 to-fuchsia-500 p-8 text-center text-white">
          <div className="text-5xl mb-3">👋</div>
          <h2 className="text-3xl font-black">Welcome Back!</h2>
          <p className="text-white/80 mt-1">Login cheyyi and shop cheyyi!</p>
        </div>
        <div className="p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-3 mb-4 text-sm font-semibold">
              ❌ {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-600 mb-1 block">Email</label>
              <input type="email" placeholder="your@email.com"
                className="w-full border-2 border-gray-200 focus:border-fuchsia-400 p-3 rounded-2xl outline-none transition-all font-semibold"
                value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-600 mb-1 block">Password</label>
              <input type="password" placeholder="••••••••"
                className="w-full border-2 border-gray-200 focus:border-fuchsia-400 p-3 rounded-2xl outline-none transition-all font-semibold"
                value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white py-3 rounded-2xl font-black text-lg hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg disabled:opacity-60">
              {loading ? '⏳ Logging in...' : 'Login →'}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-500">
            Account leada?{' '}
            <Link to="/register" className="text-fuchsia-600 font-black hover:underline">Register cheyyi ✨</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
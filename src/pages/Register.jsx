import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await registerUser(form);
    setLoading(false);
    if (res.message) {
      setSuccess('🎉 Registered! Login page ki velthunnam...');
      setTimeout(() => navigate('/login'), 2000);
    } else setError(res.error || 'Registration failed!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-fuchsia-50 to-violet-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-pink-500 to-fuchsia-600 p-8 text-center text-white">
          <div className="text-5xl mb-3">✨</div>
          <h2 className="text-3xl font-black">Create Account</h2>
          <p className="text-white/80 mt-1">Join ShopZone family!</p>
        </div>
        <div className="p-8">
          {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-3 mb-4 text-sm font-semibold">❌ {error}</div>}
          {success && <div className="bg-green-50 border border-green-200 text-green-600 rounded-2xl p-3 mb-4 text-sm font-semibold">{success}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Chandra Reddy' },
              { label: 'Email', key: 'email', type: 'email', placeholder: 'your@email.com' },
              { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="text-sm font-bold text-gray-600 mb-1 block">{label}</label>
                <input type={type} placeholder={placeholder}
                  className="w-full border-2 border-gray-200 focus:border-fuchsia-400 p-3 rounded-2xl outline-none transition-all font-semibold"
                  value={form[key]} onChange={(e) => setForm({...form, [key]: e.target.value})} />
              </div>
            ))}
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white py-3 rounded-2xl font-black text-lg hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg disabled:opacity-60">
              {loading ? '⏳ Creating...' : 'Register ✨'}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-500">
            Account unda?{' '}
            <Link to="/login" className="text-fuchsia-600 font-black hover:underline">Login cheyyi →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
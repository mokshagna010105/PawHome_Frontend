import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import { PawPrint, Mail, Lock, ShieldAlert } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  // Get redirect path (default to home)
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setToast({ message: 'Please fill out all fields', type: 'warning' });
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      setToast({ message: 'Login successful!', type: 'success' });
      // Redirect after a short delay for UX
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 500);
    } else {
      setToast({ message: result.error, type: 'error' });
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-gray-50/50 animate-fade-in-up">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        {/* Header logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary-50 text-primary-600 mb-2">
            <PawPrint className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome Back</h2>
          <p className="text-gray-400 text-sm">Sign in to your PawHome account to manage listings or apply to adopt.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="email-address" className="text-xs font-bold text-gray-500">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
                  placeholder="e.g. user@pawhome.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="password-input" className="text-xs font-bold text-gray-500">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password-input"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
                  placeholder="Password"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-2xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-sm transition disabled:opacity-50"
              id="login-submit-btn"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>

        {/* Register redirect link */}
        <div className="text-center text-xs font-semibold text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-700 transition" id="register-redirect">
            Sign up now
          </Link>
        </div>

        {/* Seed Info Alert */}
        <div className="mt-6 p-4 bg-gray-50 border border-gray-100 rounded-2xl text-[11px] text-gray-400 space-y-1 leading-relaxed">
          <div className="flex items-center gap-1 text-gray-600 font-bold uppercase tracking-wider mb-1">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
            <span>Developer Note</span>
          </div>
          <p>For testing, you can use these seeded credentials:</p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>Admin: <code className="bg-gray-150 px-1 py-0.5 rounded font-mono">admin@pawhome.com</code> / <code className="bg-gray-150 px-1 py-0.5 rounded font-mono">adminpassword</code></li>
            <li>User: <code className="bg-gray-150 px-1 py-0.5 rounded font-mono">user@pawhome.com</code> / <code className="bg-gray-150 px-1 py-0.5 rounded font-mono">userpassword</code></li>
          </ul>
        </div>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />
    </div>
  );
};

export default Login;

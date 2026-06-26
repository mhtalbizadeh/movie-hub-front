import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const { setUser, setToken, setError } = useAuthStore();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    bio: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login(loginData);
      setToken(res.data.access_token);
      setUser(res.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'خطا در ورود');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.register(registerData);
      setToken(res.data.access_token);
      setUser(res.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'خطا در ثبت نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="glass-panel rounded-xl p-8 w-full max-w-md">
        <h1 className="font-headline-lg text-headline-lg font-black bg-gradient-to-r from-secondary-container to-primary-container bg-clip-text text-transparent text-center mb-8">
          موی‌هاب
        </h1>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-2 rounded-lg font-label-sm transition-all ${
              tab === 'login'
                ? 'primary-gradient text-on-primary-container'
                : 'text-on-surface-variant'
            }`}
          >
            ورود
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-2 rounded-lg font-label-sm transition-all ${
              tab === 'register'
                ? 'primary-gradient text-on-primary-container'
                : 'text-on-surface-variant'
            }`}
          >
            ثبت نام
          </button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                ایمیل
              </label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                رمز عبور
              </label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full primary-gradient text-on-primary-container font-label-sm py-2 rounded-full font-bold neon-glow transition-all disabled:opacity-50"
            >
              {loading ? 'درحال ورود...' : 'ورود'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                نام کاربری
              </label>
              <input
                type="text"
                value={registerData.username}
                onChange={(e) =>
                  setRegisterData({ ...registerData, username: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                ایمیل
              </label>
              <input
                type="email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                رمز عبور
              </label>
              <input
                type="password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-on-surface-variant mb-2">
                درباره (اختیاری)
              </label>
              <textarea
                value={registerData.bio}
                onChange={(e) =>
                  setRegisterData({ ...registerData, bio: e.target.value })
                }
                className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full primary-gradient text-on-primary-container font-label-sm py-2 rounded-full font-bold neon-glow transition-all disabled:opacity-50"
            >
              {loading ? 'درحال ثبت نام...' : 'ثبت نام'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

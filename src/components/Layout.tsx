import { Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 shadow-xl">
        <div className="max-w-container-max mx-auto px-gutter py-4 flex flex-row-reverse justify-between items-center">
          <h1 className="font-headline-lg text-headline-lg font-black bg-gradient-to-r from-secondary-container to-primary-container bg-clip-text text-transparent">
            موی‌هاب
          </h1>

          <div className="hidden md:flex flex-row-reverse items-center gap-8">
            <a
              onClick={() => navigate('/')}
              className="text-primary border-b-2 border-primary-container pb-1 font-label-sm text-label-sm cursor-pointer"
            >
              خانه
            </a>
            <a
              onClick={() => navigate('/movies')}
              className="text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
            >
              فیلم‌ها
            </a>
            <a
              onClick={() => navigate('/actors')}
              className="text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
            >
              بازیگران
            </a>
            <a
              onClick={() => navigate('/lists')}
              className="text-on-surface-variant hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
            >
              لیست‌ها
            </a>
          </div>

          <div className="flex flex-row-reverse items-center gap-4">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <input
                className="bg-surface-container-lowest border-none rounded-full py-2 pr-10 pl-4 w-64 focus:ring-2 focus:ring-primary-container transition-all text-right text-sm"
                placeholder="جستجوی فیلم، هنرمند..."
                type="text"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                search
              </span>
            </div>

            {/* Notifications */}
            <button className="p-2 rounded-full hover:bg-surface-variant/50 transition-all">
              <span className="material-symbols-outlined text-on-surface-variant">
                notifications
              </span>
            </button>

            {/* User Menu */}
            <div className="relative group">
              <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer">
                <img
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                  src={user?.avatar_url || 'https://via.placeholder.com/40'}
                />
              </div>
              <div className="absolute left-0 top-full mt-2 bg-surface-container rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all w-48 p-2 z-50">
                <div className="px-4 py-2 border-b border-outline-variant/20 mb-2">
                  <p className="text-sm font-bold text-on-surface">{user?.username}</p>
                  <p className="text-xs text-on-surface-variant">{user?.email}</p>
                </div>
                <button
                  onClick={() => navigate('/profile')}
                  className="w-full text-right px-4 py-2 text-on-surface hover:bg-surface-variant/30 rounded-lg transition-all text-sm"
                >
                  <span className="material-symbols-outlined align-middle mr-2 text-xs">
                    person
                  </span>
                  پروفایل
                </button>
                <button
                  onClick={() => navigate('/settings')}
                  className="w-full text-right px-4 py-2 text-on-surface hover:bg-surface-variant/30 rounded-lg transition-all text-sm"
                >
                  <span className="material-symbols-outlined align-middle mr-2 text-xs">
                    settings
                  </span>
                  تنظیمات
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-right px-4 py-2 text-error hover:bg-error/10 rounded-lg transition-all text-sm"
                >
                  <span className="material-symbols-outlined align-middle mr-2 text-xs">
                    logout
                  </span>
                  خروج
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        <Outlet />
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-outline-variant/10 z-50 flex justify-around items-center py-3">
        <button
          onClick={() => navigate('/')}
          className="flex flex-col items-center gap-1 text-primary"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            home
          </span>
          <span className="text-[10px]">خانه</span>
        </button>
        <button
          onClick={() => navigate('/movies')}
          className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary"
        >
          <span className="material-symbols-outlined">movie</span>
          <span className="text-[10px]">فیلم‌ها</span>
        </button>
        <button
          onClick={() => navigate('/actors')}
          className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px]">بازیگران</span>
        </button>
        <button
          onClick={() => navigate('/lists')}
          className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary"
        >
          <span className="material-symbols-outlined">list_alt</span>
          <span className="text-[10px]">لیست‌ها</span>
        </button>
      </nav>
    </div>
  );
}

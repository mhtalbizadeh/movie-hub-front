import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { userService } from '../services/users';

export default function AccountSettings() {
  const { user, setUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('account');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    username: user?.username ?? '',
    email: user?.email ?? '',
    bio: user?.bio ?? '',
    avatar_url: user?.avatar_url ?? '',
    password: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const updateData: Record<string, string> = {};
      if (formData.username !== user?.username) updateData.username = formData.username;
      if (formData.email !== user?.email) updateData.email = formData.email;
      if (formData.bio !== (user?.bio ?? '')) updateData.bio = formData.bio;
      if (formData.avatar_url !== (user?.avatar_url ?? ''))
        updateData.avatar_url = formData.avatar_url;
      if (formData.password) updateData.password = formData.password;

      const updatedUser = await userService.update(updateData);
      setUser(updatedUser);
      setSuccess('تغییرات با موفقیت ذخیره شد');
      setFormData((prev) => ({ ...prev, password: '' }));
    } catch (err: any) {
      setError(err.response?.data?.detail ?? 'خطا در ذخیره تغییرات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <h1 className="font-headline-xl text-headline-xl text-on-surface mb-8">تنظیمات حساب</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('account')}
            className={`p-4 text-right rounded-lg ${
              activeTab === 'account'
                ? 'bg-primary/20 text-primary border-r-4 border-secondary'
                : 'text-on-surface-variant'
            }`}
          >
            حساب
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`p-4 text-right rounded-lg ${
              activeTab === 'privacy'
                ? 'bg-primary/20 text-primary border-r-4 border-secondary'
                : 'text-on-surface-variant'
            }`}
          >
            حریم
          </button>
        </div>

        <div className="md:col-span-3">
          <div className="bg-surface/80 backdrop-blur-md rounded-xl p-8">
            {activeTab === 'account' && (
              <form onSubmit={handleSave} className="space-y-6">
                {error && (
                  <div className="p-3 bg-error/20 border border-error/30 rounded-lg text-error text-sm">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="p-3 bg-primary/20 border border-primary/30 rounded-lg text-primary text-sm">
                    {success}
                  </div>
                )}

                <div>
                  <label className="block text-sm text-on-surface-variant mb-2">نام کاربری</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface"
                  />
                </div>

                <div>
                  <label className="block text-sm text-on-surface-variant mb-2">ایمیل</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface"
                  />
                </div>

                <div>
                  <label className="block text-sm text-on-surface-variant mb-2">بیوگرافی</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="درباره خودت بنویس..."
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface h-24 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-on-surface-variant mb-2">
                    آدرس تصویر پروفایل
                  </label>
                  <input
                    type="text"
                    name="avatar_url"
                    value={formData.avatar_url}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface"
                  />
                </div>

                <div>
                  <label className="block text-sm text-on-surface-variant mb-2">
                    رمز عبور جدید (اختیاری)
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="برای تغییر رمز پر کنید"
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-secondary-container to-primary-container text-on-primary-container font-bold py-2 px-6 rounded-lg disabled:opacity-60"
                >
                  {loading ? 'درحال ذخیره...' : 'ذخیره'}
                </button>
              </form>
            )}

            {activeTab === 'privacy' && (
              <div className="text-on-surface-variant text-sm">
                تنظیمات حریم خصوصی در حال توسعه است.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

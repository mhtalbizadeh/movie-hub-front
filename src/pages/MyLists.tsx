import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { listService } from '../services/lists';

export default function MyLists() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [lists, setLists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListDesc, setNewListDesc] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchLists = async () => {
      try {
        const data = await listService.getAll(0, 100);
        setLists(
          (Array.isArray(data) ? data : []).filter((l: any) => l.user_id === user.id)
        );
      } catch (err) {
        console.error('Error fetching lists:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLists();
  }, [user]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newListName.trim()) return;
    setCreating(true);
    try {
      const newList = await listService.create({
        user_id: user.id,
        name: newListName.trim(),
        description: newListDesc.trim() || undefined,
        visibility: 'PUBLIC',
      });
      setLists((prev) => [newList, ...prev]);
      setNewListName('');
      setNewListDesc('');
      setShowCreate(false);
    } catch (err) {
      console.error('Error creating list:', err);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (listId: string) => {
    if (!confirm('آیا از حذف این لیست مطمئنید؟')) return;
    try {
      await listService.delete(listId);
      setLists((prev) => prev.filter((l) => l.id !== listId));
    } catch (err) {
      console.error('Error deleting list:', err);
    }
  };

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <h1 className="font-headline-xl text-headline-xl text-on-surface mb-6">لیست های من</h1>

      <button
        onClick={() => setShowCreate(!showCreate)}
        className="mb-6 bg-gradient-to-r from-secondary-container to-primary-container text-on-primary-container font-bold py-3 px-6 rounded-xl"
      >
        ایجاد لیست
      </button>

      {showCreate && (
        <form onSubmit={handleCreate} className="mb-8 bg-surface/80 backdrop-blur-md rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-sm text-on-surface-variant mb-1">نام لیست</label>
            <input
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              required
              placeholder="نام لیست را وارد کنید"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface"
            />
          </div>
          <div>
            <label className="block text-sm text-on-surface-variant mb-1">
              توضیحات (اختیاری)
            </label>
            <textarea
              value={newListDesc}
              onChange={(e) => setNewListDesc(e.target.value)}
              placeholder="توضیحاتی درباره لیست"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 text-on-surface h-20 resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={creating}
              className="bg-primary text-on-primary font-bold py-2 px-6 rounded-lg disabled:opacity-60"
            >
              {creating ? 'درحال ایجاد...' : 'ایجاد'}
            </button>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="bg-surface-container text-on-surface py-2 px-6 rounded-lg"
            >
              انصراف
            </button>
          </div>
        </form>
      )}

      {lists.length === 0 && (
        <p className="text-center text-on-surface-variant py-8">لیستی ندارید</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lists.map((list: any) => (
          <div key={list.id} className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden">
            {list.cover_image ? (
              <img alt={list.name} className="w-full h-32 object-cover" src={list.cover_image} />
            ) : (
              <div className="h-32 bg-gradient-to-r from-secondary-container to-primary-container"></div>
            )}
            <div className="p-4">
              <h3 className="font-title-md text-title-md text-on-surface">{list.name}</h3>
              {list.description && (
                <p className="text-sm text-on-surface-variant mt-1 mb-3">{list.description}</p>
              )}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => navigate(`/lists/${list.id}`)}
                  className="flex-1 bg-primary/20 text-primary text-sm py-2 rounded-lg hover:bg-primary/30 transition-colors"
                >
                  مشاهده
                </button>
                <button
                  onClick={() => handleDelete(list.id)}
                  className="bg-error/20 text-error text-sm px-4 py-2 rounded-lg hover:bg-error/30 transition-colors"
                >
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

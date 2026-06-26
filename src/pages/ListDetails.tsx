import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { listService, listLikeService } from '../services/lists';
import { useAuthStore } from '../store/authStore';

export default function ListDetails() {
  const { listId } = useParams();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [list, setList] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    if (!listId) return;
    const fetchList = async () => {
      try {
        const data = await listService.getById(listId);
        setList(data);
      } catch (err) {
        console.error('Error fetching list:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [listId]);

  const handleLike = async () => {
    if (!user || !listId) return;
    setLikeLoading(true);
    try {
      if (liked) {
        await listLikeService.delete(user.id, listId);
        setLiked(false);
      } else {
        await listLikeService.create(user.id, listId);
        setLiked(true);
      }
    } catch (err) {
      console.error('Error toggling like:', err);
    } finally {
      setLikeLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;
  if (!list) return <div className="p-8 text-center pt-24">لیست یافت نشد</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      {list.cover_image ? (
        <img
          alt={list.name}
          className="w-full rounded-xl h-40 object-cover mb-8"
          src={list.cover_image}
        />
      ) : (
        <div className="bg-gradient-to-r from-secondary-container to-primary-container rounded-xl h-40 mb-8"></div>
      )}

      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-2">{list.name}</h1>
          {list.description && (
            <p className="text-on-surface-variant">{list.description}</p>
          )}
          <p className="text-xs text-on-surface-variant mt-2">
            {new Date(list.created_at).toLocaleDateString('fa-IR')}
          </p>
        </div>
        <button
          onClick={handleLike}
          disabled={likeLoading}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors disabled:opacity-60 ${
            liked
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container border border-outline-variant text-on-surface'
          }`}
        >
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: liked ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
          {liked ? 'پسندیده شد' : 'پسندیدن'}
        </button>
      </div>

      {(!list.items || list.items.length === 0) && (
        <p className="text-center text-on-surface-variant py-8">این لیست خالی است</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.items?.map((item: any) => (
          <div
            key={item.movie_id ?? item.id}
            className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
            onClick={() => item.movie_id && navigate(`/movies/${item.movie_id}`)}
          >
            <img
              alt={item.movie?.title ?? 'فیلم'}
              className="w-full h-48 object-cover"
              src={item.movie?.poster_url ?? 'https://via.placeholder.com/200x300'}
            />
            <div className="p-2">
              <p className="text-sm text-on-surface truncate">{item.movie?.title ?? 'فیلم'}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

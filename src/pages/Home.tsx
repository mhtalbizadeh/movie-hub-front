import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { activityFeedService, userMovieService, followService } from '../services/users';
import { movieService } from '../services/movies';
import { listService } from '../services/lists';

export default function Home() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [activities, setActivities] = useState<any[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [stats, setStats] = useState({ movies: 0, lists: 0, followers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const [activityData, movieData, userMovieData, listData, followData] = await Promise.all([
          activityFeedService.getAll(0, 20),
          movieService.getAll(0, 5),
          userMovieService.getAll(0, 100),
          listService.getAll(0, 100),
          followService.getAll(0, 100),
        ]);

        setActivities(Array.isArray(activityData) ? activityData : []);
        setTrendingMovies(Array.isArray(movieData) ? movieData : []);

        const myMovies = (Array.isArray(userMovieData) ? userMovieData : []).filter(
          (um: any) => um.user_id === user.id
        );
        const myLists = (Array.isArray(listData) ? listData : []).filter(
          (l: any) => l.user_id === user.id
        );
        const myFollowers = (Array.isArray(followData) ? followData : []).filter(
          (f: any) => f.following_id === user.id
        );

        setStats({
          movies: myMovies.length,
          lists: myLists.length,
          followers: myFollowers.length,
        });
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return <div className="p-8 text-center text-on-surface pt-24">درحال بارگذاری...</div>;
  }

  return (
    <main className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter px-gutter py-8 pt-24">
      <aside className="hidden md:block md:col-span-3">
        <div className="bg-surface/80 backdrop-blur-md rounded-xl p-6 sticky top-24">
          <div className="flex flex-col items-center text-center">
            <div className="h-24 w-24 rounded-full border-4 border-secondary-container mb-4 overflow-hidden">
              {user?.avatar_url ? (
                <img alt="Profile" className="w-full h-full object-cover" src={user.avatar_url} />
              ) : (
                <div className="w-full h-full bg-surface-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-on-surface-variant">person</span>
                </div>
              )}
            </div>
            <h2 className="font-title-md text-title-md text-on-surface">{user?.username}</h2>
            <p className="text-on-surface-variant font-label-sm text-label-sm mb-6">
              {user?.bio || 'کاربر سایت'}
            </p>
            <div className="grid grid-cols-3 w-full gap-2 border-t border-outline-variant/20 pt-6">
              <div>
                <span className="block font-bold text-primary">{stats.movies}</span>
                <span className="text-xs text-on-surface-variant">فیلم</span>
              </div>
              <div className="border-x border-outline-variant/20">
                <span className="block font-bold text-primary">{stats.lists}</span>
                <span className="text-xs text-on-surface-variant">لیست</span>
              </div>
              <div>
                <span className="block font-bold text-primary">{stats.followers}</span>
                <span className="text-xs text-on-surface-variant">دنبال</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <section className="md:col-span-9 lg:col-span-6 flex flex-col gap-6">
        <div className="bg-surface/80 backdrop-blur-md rounded-xl p-4 flex gap-4">
          <textarea
            className="w-full bg-surface-container-lowest border-none rounded-lg p-3 text-right text-sm focus:ring-2 focus:ring-primary-container h-24 resize-none"
            placeholder="امروز چی دیدی?"
          />
        </div>

        <div className="flex flex-col gap-4">
          {activities.length === 0 ? (
            <div className="bg-surface/80 backdrop-blur-md rounded-xl p-4">
              <p className="text-on-surface-variant">فعالیت جدیدی برای نمایش وجود ندارد</p>
            </div>
          ) : (
            activities.map((activity: any) => (
              <div key={activity.id} className="bg-surface/80 backdrop-blur-md rounded-xl p-4">
                <p className="text-sm text-on-surface">{activity.activity_type}</p>
                <p className="text-xs text-on-surface-variant mt-1">
                  {new Date(activity.created_at).toLocaleDateString('fa-IR')}
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      <aside className="hidden lg:block lg:col-span-3">
        <div className="bg-surface/80 backdrop-blur-md rounded-xl p-4 sticky top-24">
          <h3 className="font-title-md text-title-md text-on-surface mb-4">ترندها</h3>
          <div className="space-y-2">
            {trendingMovies.length === 0 ? (
              <p className="text-xs text-on-surface-variant">فیلمی یافت نشد</p>
            ) : (
              trendingMovies.map((movie: any) => (
                <div
                  key={movie.id}
                  className="p-2 hover:bg-surface-variant/30 rounded cursor-pointer"
                  onClick={() => navigate(`/movies/${movie.id}`)}
                >
                  <h4 className="text-sm font-bold text-on-surface truncate">{movie.title}</h4>
                  <p className="text-xs text-on-surface-variant">
                    {movie.average_rating ? `امتیاز: ${movie.average_rating}` : 'بدون امتیاز'}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </main>
  );
}

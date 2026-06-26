import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { userMovieService, activityFeedService, followService } from '../services/users';
import { listService } from '../services/lists';

export default function Profile() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ movies: 0, lists: 0, followers: 0 });
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      try {
        const [userMovieData, listData, followData, activityData] = await Promise.all([
          userMovieService.getAll(0, 100),
          listService.getAll(0, 100),
          followService.getAll(0, 100),
          activityFeedService.getAll(0, 20),
        ]);

        const myMovies = (Array.isArray(userMovieData) ? userMovieData : []).filter(
          (um: any) => um.user_id === user.id
        );
        const myLists = (Array.isArray(listData) ? listData : []).filter(
          (l: any) => l.user_id === user.id
        );
        const myFollowers = (Array.isArray(followData) ? followData : []).filter(
          (f: any) => f.following_id === user.id
        );
        const myActivities = (Array.isArray(activityData) ? activityData : []).filter(
          (a: any) => a.user_id === user.id
        );

        setStats({
          movies: myMovies.length,
          lists: myLists.length,
          followers: myFollowers.length,
        });
        setActivities(myActivities);
      } catch (err) {
        console.error('Error fetching profile data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <div className="bg-gradient-to-r from-secondary-container to-primary-container rounded-xl h-40 mb-8"></div>
      <div className="flex gap-8 flex-wrap">
        <div className="flex-shrink-0 -mt-20">
          {user?.avatar_url ? (
            <img
              alt="Profile"
              className="w-40 h-40 rounded-full border-4 border-background object-cover"
              src={user.avatar_url}
            />
          ) : (
            <div className="w-40 h-40 rounded-full border-4 border-background bg-surface-container flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant">person</span>
            </div>
          )}
        </div>
        <div className="flex-grow">
          <h1 className="font-headline-lg text-headline-lg text-on-surface">{user?.username}</h1>
          {user?.bio && <p className="text-on-surface-variant mt-1">{user.bio}</p>}
          <div className="flex gap-8 mt-6 text-on-surface">
            <div>
              <span className="font-bold text-primary">{stats.movies}</span>{' '}
              <span>فیلم</span>
            </div>
            <div>
              <span className="font-bold text-primary">{stats.lists}</span>{' '}
              <span>لیست</span>
            </div>
            <div>
              <span className="font-bold text-primary">{stats.followers}</span>{' '}
              <span>دنبال‌کننده</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/settings')}
            className="mt-4 bg-surface-container border border-outline-variant text-on-surface px-6 py-2 rounded-full text-sm hover:opacity-80 transition-opacity"
          >
            ویرایش پروفایل
          </button>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">فعالیت اخیر</h2>
        {activities.length === 0 ? (
          <div className="bg-surface/80 backdrop-blur-md rounded-xl p-6 text-center text-on-surface-variant">
            فعالیتی ندارد
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {activities.map((activity: any) => (
              <div key={activity.id} className="bg-surface/80 backdrop-blur-md rounded-xl p-4">
                <p className="text-sm text-on-surface">{activity.activity_type}</p>
                <p className="text-xs text-on-surface-variant mt-1">
                  {new Date(activity.created_at).toLocaleDateString('fa-IR')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userService, followService } from '../services/users';
import { useAuthStore } from '../store/authStore';

export default function OtherUserProfile() {
  const { userId } = useParams();
  const { user: currentUser } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    if (!userId) return;
    const fetchData = async () => {
      try {
        const [userData, followData] = await Promise.all([
          userService.getById(userId),
          followService.getAll(0, 100),
        ]);
        setProfile(userData);
        if (currentUser) {
          const alreadyFollowing = (Array.isArray(followData) ? followData : []).some(
            (f: any) => f.follower_id === currentUser.id && f.following_id === userId
          );
          setIsFollowing(alreadyFollowing);
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userId, currentUser]);

  const handleFollow = async () => {
    if (!currentUser || !userId) return;
    setFollowLoading(true);
    try {
      if (isFollowing) {
        await followService.delete(currentUser.id, userId);
        setIsFollowing(false);
      } else {
        await followService.create(userId);
        setIsFollowing(true);
      }
    } catch (err) {
      console.error('Error toggling follow:', err);
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;
  if (!profile) return <div className="p-8 text-center pt-24">کاربر یافت نشد</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <div className="bg-gradient-to-r from-secondary-container to-primary-container rounded-xl h-40 mb-8"></div>
      <div className="flex gap-8 flex-wrap">
        <div className="flex-shrink-0 -mt-20">
          {profile.avatar_url ? (
            <img
              alt="Profile"
              className="w-40 h-40 rounded-full border-4 border-background object-cover"
              src={profile.avatar_url}
            />
          ) : (
            <div className="w-40 h-40 rounded-full border-4 border-background bg-surface-container flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant">
                person
              </span>
            </div>
          )}
        </div>
        <div className="flex-grow">
          <h1 className="font-headline-lg text-headline-lg text-on-surface">{profile.username}</h1>
          {profile.bio && <p className="text-on-surface-variant mt-1">{profile.bio}</p>}
          {currentUser && currentUser.id !== userId && (
            <button
              onClick={handleFollow}
              disabled={followLoading}
              className={`mt-4 px-6 py-2 rounded-full font-bold disabled:opacity-60 transition-colors ${
                isFollowing
                  ? 'bg-surface-container border border-outline-variant text-on-surface hover:bg-error/20 hover:text-error'
                  : 'bg-primary text-on-primary hover:opacity-90'
              }`}
            >
              {followLoading ? '...' : isFollowing ? 'دنبال می‌کنید' : 'دنبال کن'}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

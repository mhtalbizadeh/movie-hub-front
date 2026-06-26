import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieService, ratingService } from '../services/movies';
import { useAuthStore } from '../store/authStore';

export default function MovieDetails() {
  const { id } = useParams();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState<number>(0);
  const [ratingId, setRatingId] = useState<string | null>(null);
  const [submittingRating, setSubmittingRating] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchMovie = async () => {
      try {
        const data = await movieService.getById(id);
        setMovie(data);
        if (user && Array.isArray(data.ratings)) {
          const myRating = data.ratings.find((r: any) => r.user_id === user.id);
          if (myRating) {
            setUserRating(myRating.rating);
            setRatingId(myRating.id);
          }
        }
      } catch (err) {
        console.error('Error fetching movie:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id, user]);

  const handleRating = async (rating: number) => {
    if (!user || !id) return;
    setSubmittingRating(true);
    try {
      if (ratingId) {
        await ratingService.update(ratingId, rating);
      } else {
        const result = await ratingService.create(user.id, id, rating);
        setRatingId(result.id);
      }
      setUserRating(rating);
    } catch (err) {
      console.error('Error submitting rating:', err);
    } finally {
      setSubmittingRating(false);
    }
  };

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;
  if (!movie) return <div className="p-8 text-center pt-24">فیلم یافت نشد</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img
            alt={movie.title}
            className="w-full rounded-xl shadow-lg"
            src={movie.poster_url || 'https://via.placeholder.com/300x450'}
          />

          <div className="mt-4 bg-surface/80 backdrop-blur-md rounded-xl p-4">
            <p className="text-sm text-on-surface-variant mb-2 text-center">امتیاز شما:</p>
            <div className="flex gap-1 justify-center flex-wrap">
              {[...Array(10)].map((_, i) => (
                <button
                  key={i}
                  disabled={submittingRating}
                  onClick={() => handleRating(i + 1)}
                  className={`text-xl transition-colors disabled:opacity-50 ${
                    i < userRating ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {i < userRating ? '★' : '☆'}
                </button>
              ))}
            </div>
            {userRating > 0 && (
              <p className="text-center text-sm text-primary mt-1">{userRating}/10</p>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-3">{movie.title}</h1>

          {Array.isArray(movie.genres) && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((genre: any) => (
                <span
                  key={genre.id ?? genre.genre_id}
                  className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs"
                >
                  {genre.name ?? genre.genre_id}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-4 text-on-surface-variant">
            {movie.overview && (
              <div>
                <p className="font-title-md text-on-surface mb-1">خلاصه</p>
                <p>{movie.overview}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {movie.release_date && (
                <div>
                  <p className="font-title-md text-on-surface">تاریخ انتشار</p>
                  <p>{movie.release_date}</p>
                </div>
              )}
              {movie.runtime && (
                <div>
                  <p className="font-title-md text-on-surface">مدت زمان</p>
                  <p>{movie.runtime} دقیقه</p>
                </div>
              )}
            </div>

            {movie.average_rating != null && (
              <div>
                <p className="font-title-md text-on-surface">میانگین امتیاز</p>
                <p>{movie.average_rating}/10</p>
              </div>
            )}

            {Array.isArray(movie.directors) && movie.directors.length > 0 && (
              <div>
                <p className="font-title-md text-on-surface">کارگردان</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {movie.directors.map((d: any) => (
                    <span
                      key={d.person_id}
                      className="text-sm text-primary cursor-pointer hover:underline"
                      onClick={() => navigate('/actors')}
                    >
                      {d.person?.name ?? d.person_id}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {Array.isArray(movie.casts) && movie.casts.length > 0 && (
        <div className="mt-12">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">بازیگران</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movie.casts.map((cast: any) => (
              <div
                key={cast.person_id}
                className="bg-surface/80 backdrop-blur-md rounded-xl p-3 text-center"
              >
                <img
                  alt={cast.person?.name ?? 'بازیگر'}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                  src={cast.person?.profile_image ?? 'https://via.placeholder.com/150x150'}
                />
                <p className="font-title-sm text-on-surface text-sm truncate">
                  {cast.person?.name ?? '-'}
                </p>
                {cast.character_name && (
                  <p className="text-xs text-on-surface-variant truncate">{cast.character_name}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {Array.isArray(movie.reviews) && movie.reviews.length > 0 && (
        <div className="mt-12">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">نقدها</h2>
          <div className="flex flex-col gap-4">
            {movie.reviews.slice(0, 5).map((review: any) => (
              <div key={review.id} className="bg-surface/80 backdrop-blur-md rounded-xl p-4">
                {review.title && (
                  <h3 className="font-title-md text-on-surface mb-2">{review.title}</h3>
                )}
                {review.content && (
                  <p className="text-on-surface-variant text-sm">{review.content}</p>
                )}
                <div className="flex gap-4 mt-2 text-xs text-on-surface-variant">
                  <span>{review.likes_count ?? 0} لایک</span>
                  <span>{review.comments_count ?? 0} نظر</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

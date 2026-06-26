import { useState, useEffect } from 'react';
import { movieService } from '../services/movies';

export default function MovieCatalog() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieService.getAll(0, 20);
        setMovies(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <h1 className="font-headline-xl text-headline-xl text-on-surface mb-8">آرشیو فیلم ها</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {movies.map((movie: any) => (
          <div key={movie.id} className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer">
            <img alt={movie.title} className="w-full h-64 object-cover" src={movie.poster_url || 'https://via.placeholder.com/300x400'} />
            <div className="p-4">
              <h3 className="font-title-md text-title-md text-on-surface truncate">{movie.title}</h3>
              <p className="text-sm text-on-surface-variant">{movie.release_date}</p>
            </div>
          </div>
        ))}
      </div>
      {movies.length === 0 && <p className="text-center text-on-surface-variant py-8">فیلمی یافت نشد</p>}
    </main>
  );
}

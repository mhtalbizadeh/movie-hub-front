import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieService, personService } from '../services/movies';

export default function SearchResults() {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<any[]>([]);
  const [persons, setPersons] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchQuery.trim()) {
      setMovies([]);
      setPersons([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const [movieData, personData] = await Promise.all([
          movieService.getAll(0, 100),
          personService.getAll(0, 100),
        ]);
        const q = searchQuery.toLowerCase();
        setMovies(
          (Array.isArray(movieData) ? movieData : []).filter((m: any) =>
            m.title?.toLowerCase().includes(q)
          )
        );
        setPersons(
          (Array.isArray(personData) ? personData : []).filter((p: any) =>
            p.name?.toLowerCase().includes(q)
          )
        );
      } catch (err) {
        console.error('Error searching:', err);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <h1 className="font-headline-xl text-headline-xl text-on-surface mb-8">جستجو</h1>
      <input
        type="text"
        placeholder="فیلم، بازیگر..."
        className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface mb-8"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {loading && (
        <div className="text-center text-on-surface-variant py-4">درحال جستجو...</div>
      )}

      {!loading && searchQuery && movies.length === 0 && persons.length === 0 && (
        <div className="text-center text-on-surface-variant py-8">نتیجه‌ای یافت نشد</div>
      )}

      {!searchQuery && (
        <div className="text-center text-on-surface-variant py-8">برای شروع جستجو کنید</div>
      )}

      {movies.length > 0 && (
        <div className="mb-8">
          <h2 className="font-title-lg text-on-surface mb-4">فیلم‌ها ({movies.length})</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {movies.map((movie: any) => (
              <div
                key={movie.id}
                onClick={() => navigate(`/movies/${movie.id}`)}
                className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  alt={movie.title}
                  className="w-full h-48 object-cover"
                  src={movie.poster_url ?? 'https://via.placeholder.com/200x300'}
                />
                <div className="p-3">
                  <p className="text-sm font-bold text-on-surface truncate">{movie.title}</p>
                  <p className="text-xs text-on-surface-variant">{movie.release_date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {persons.length > 0 && (
        <div>
          <h2 className="font-title-lg text-on-surface mb-4">هنرمندان ({persons.length})</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {persons.map((person: any) => (
              <div
                key={person.id}
                className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden"
              >
                <img
                  alt={person.name}
                  className="w-full h-48 object-cover"
                  src={person.profile_image ?? 'https://via.placeholder.com/200x300'}
                />
                <div className="p-3">
                  <p className="text-sm font-bold text-on-surface truncate">{person.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

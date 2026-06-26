import { useState, useEffect } from 'react';
import { personService } from '../services/movies';

export default function ActorsDirectory() {
  const [persons, setPersons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPersons = async () => {
      try {
        const data = await personService.getAll(0, 50);
        setPersons(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching persons:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPersons();
  }, []);

  if (loading) return <div className="p-8 text-center pt-24">درحال بارگذاری...</div>;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-8 pt-24">
      <h1 className="font-headline-xl text-headline-xl text-on-surface mb-8">
        کاوش در دنیای هنرمندان
      </h1>

      {persons.length === 0 && (
        <p className="text-center text-on-surface-variant py-8">هنرمندی یافت نشد</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {persons.map((person: any) => (
          <div
            key={person.id}
            className="bg-surface/80 backdrop-blur-md rounded-xl overflow-hidden text-center hover:scale-105 transition-transform cursor-pointer"
          >
            <img
              alt={person.name}
              className="w-full h-48 object-cover"
              src={person.profile_image ?? 'https://via.placeholder.com/200x300'}
            />
            <div className="p-4">
              <h3 className="font-title-md text-title-md text-on-surface">{person.name}</h3>
              {person.biography && (
                <p className="text-xs text-on-surface-variant mt-2 line-clamp-2">
                  {person.biography}
                </p>
              )}
              {person.birth_date && (
                <p className="text-xs text-on-surface-variant mt-1">{person.birth_date}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

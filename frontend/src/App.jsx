import { useEffect, useMemo, useState } from 'react';

const API_URL = 'http://localhost:5000/api/movies';

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error('Failed to load movies', err));
  }, []);

  const featuredMovie = useMemo(() => movies.find((movie) => movie.featured) || movies[0], [movies]);

  const filteredMovies = useMemo(() => {
    const value = search.toLowerCase().trim();
    if (!value) return movies;
    return movies.filter((movie) => {
      const haystack = `${movie.title} ${movie.genre.join(' ')} ${movie.description}`.toLowerCase();
      return haystack.includes(value);
    });
  }, [movies, search]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-2xl font-semibold tracking-[0.3em] text-rose-500">STREAMSPHERE</div>
          <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#" className="transition hover:text-white">Home</a>
            <a href="#" className="transition hover:text-white">Discover</a>
            <a href="#" className="transition hover:text-white">My List</a>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies"
            className="w-40 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm outline-none ring-0 placeholder:text-slate-500"
          />
        </div>
      </nav>

      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
          <div className="relative flex min-h-[420px] flex-col justify-end bg-cover bg-center p-8 sm:p-10 lg:p-12" style={{ backgroundImage: `linear-gradient(90deg, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.55) 45%, rgba(2,6,23,0.2) 100%), url(${featuredMovie?.poster || featuredMovie?.image || '/images/featured.svg'})` }}>
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-rose-400">Featured Movie</p>
              <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{featuredMovie?.title || 'Loading...'}</h1>
              <p className="mb-5 text-base text-slate-300 sm:text-lg">{featuredMovie?.description || 'Discover a curated collection of cinematic stories.'}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {(featuredMovie?.genre || []).map((genre) => (
                  <span key={genre} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200">{genre}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-full bg-rose-600 px-5 py-2.5 font-semibold text-white transition hover:bg-rose-500">Play Now</button>
                <button className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 font-semibold text-white transition hover:bg-white/20">+ My List</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Trending Now</h2>
            <p className="text-sm text-slate-400">{filteredMovies.length} titles</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMovies.map((movie) => (
              <article key={movie.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-950/40">
                <div className="overflow-hidden">
                  <img
                    src={movie.poster || movie.image}
                    alt={movie.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{movie.title}</h3>
                    <span className="rounded-full bg-rose-500/15 px-2.5 py-1 text-sm font-medium text-rose-300">★ {movie.rating}</span>
                  </div>
                  <p className="text-sm text-slate-400">{movie.year}</p>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300">{tag}</span>
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-slate-400">{movie.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

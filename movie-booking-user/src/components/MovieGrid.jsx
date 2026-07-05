import React from 'react';
import { Star, Film, Ticket, Calendar } from 'lucide-react';

const MovieGrid = ({ movies, categories, onBookClick, onViewDetails }) => {
  // Group movies by category
  const getMoviesByCategory = (categoryName) => {
    return movies.filter(m => m.category === categoryName);
  };

  // Filter categories that actually have movies to avoid blank headings
  const activeCategories = categories.filter(cat => getMoviesByCategory(cat.name).length > 0);

  if (activeCategories.length === 0) {
    return (
      <div id="explore" className="py-20 flex flex-col items-center justify-center text-zinc-500 max-w-7xl mx-auto px-4">
        <Film size={48} className="mb-4 text-zinc-800 animate-pulse" />
        <h3 className="text-lg font-bold text-zinc-400">Catalog is Empty</h3>
        <p className="text-zinc-600 text-xs mt-1 text-center">Check back later or add movies via the Admin Portal.</p>
      </div>
    );
  }

  return (
    <div id="explore" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {activeCategories.map((category) => {
        const categoryMovies = getMoviesByCategory(category.name);

        return (
          <section key={category.id} className="space-y-6">
            {/* Category Heading */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase border-l-4 border-rose-600 pl-3">
                {category.name}
              </h3>
              <span className="text-xs font-semibold text-rose-500">{categoryMovies.length} Movies</span>
            </div>

            {/* Movies Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {categoryMovies.map((movie) => (
                <div
                  key={movie.id}
                  className="group relative bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Poster Area */}
                  <div className="relative aspect-[2/3] bg-zinc-950 overflow-hidden">
                    {movie.poster ? (
                      <img
                        src={movie.poster}
                        alt={movie.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : movie.heroImage ? (
                      <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                        <img
                          src={movie.heroImage}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover blur-md opacity-35 scale-110"
                        />
                        <img
                          src={movie.heroImage}
                          alt={movie.name}
                          className="w-full object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-800">
                        <Film size={24} />
                      </div>
                    )}

                    {/* IMDb rating badge */}
                    {movie.imdbRating && (
                      <span className="absolute top-2 left-2 bg-zinc-950/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-cinemaGold border border-yellow-500/10 rounded-md flex items-center gap-1 z-20">
                        <Star size={10} className="fill-cinemaGold" />
                        <span>{movie.imdbRating}</span>
                      </span>
                    )}

                    {/* Booking overlay on desktop */}
                    <div className="absolute inset-0 bg-zinc-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 gap-3 z-20">
                      <button
                        onClick={() => onBookClick(movie)}
                        className="w-full max-w-[130px] py-2.5 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white text-[11px] font-bold uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Ticket size={13} />
                        <span>Book Seats</span>
                      </button>
                      <button
                        onClick={() => onViewDetails(movie)}
                        className="w-full max-w-[130px] py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-bold uppercase tracking-wider border border-zinc-800 rounded-xl transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm line-clamp-1 group-hover:text-rose-500 transition-colors">
                        {movie.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">
                        {movie.genre}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                      <span>{movie.language}</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        <span>{movie.releaseDate?.split('-')[0] || 'TBD'}</span>
                      </span>
                    </div>

                    {/* Mobile Only Quick Actions */}
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                      <button
                        onClick={() => onBookClick(movie)}
                        className="py-2 bg-rose-600 text-white text-[10px] font-bold uppercase rounded-lg flex items-center justify-center gap-1"
                      >
                        <Ticket size={11} />
                        <span>Book</span>
                      </button>
                      <button
                        onClick={() => onViewDetails(movie)}
                        className="py-2 bg-zinc-900 text-zinc-300 text-[10px] font-bold uppercase border border-zinc-800 rounded-lg"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default MovieGrid;

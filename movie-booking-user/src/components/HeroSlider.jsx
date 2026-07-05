import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Calendar, Play } from 'lucide-react';

const HeroSlider = ({ movies, onBookClick, onViewDetails }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (movies.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [movies]);

  if (movies.length === 0) {
    return (
      <div className="relative h-[480px] bg-zinc-950 flex items-center justify-center border-b border-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent"></div>
        <div className="text-center relative z-10 space-y-3 px-4">
          <h2 className="text-2xl font-bold text-zinc-400">Welcome to CineTickets</h2>
          <p className="text-zinc-600 text-sm max-w-md mx-auto">Explore movie showtimes, details, trailers, and book reservations instantly.</p>
        </div>
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const currentMovie = movies[currentIndex];

  // Helper to format release date
  const formatReleaseDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="relative h-[550px] w-full bg-zinc-950 overflow-hidden border-b border-zinc-900 group">
      {/* Slides */}
      {movies.map((movie, index) => (
        <div
          key={movie.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={movie.heroImage || movie.poster}
              alt={movie.name}
              className="w-full h-full object-cover object-center scale-105"
            />
            {/* Dark Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent"></div>
          </div>

          {/* Slide Details */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl space-y-5">
                {/* Release Date Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600/20 border border-rose-500/30 text-rose-400 rounded-lg text-xs font-bold uppercase tracking-wider">
                  <Calendar size={13} />
                  <span>Releasing: {formatReleaseDate(movie.releaseDate) || 'Coming Soon'}</span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight uppercase">
                  {movie.name}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-300">
                  {movie.imdbRating && (
                    <span className="flex items-center gap-1.5 text-zinc-100 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-lg">
                      <Star size={14} className="fill-cinemaGold text-cinemaGold" />
                      <span>{movie.imdbRating} IMDb</span>
                    </span>
                  )}
                  <span>•</span>
                  <span>{movie.genre}</span>
                  <span>•</span>
                  <span>{movie.language}</span>
                </div>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed line-clamp-3">
                  {movie.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <button
                    onClick={() => onBookClick(movie)}
                    className="px-6 py-3.5 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2"
                  >
                    <span>Book Tickets</span>
                  </button>
                  <button
                    onClick={() => onViewDetails(movie)}
                    className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all flex items-center gap-2"
                  >
                    <Play size={13} className="fill-white" />
                    <span>Watch Trailer</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {movies.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-zinc-900/60 hover:bg-rose-600 text-white border border-zinc-800/40 hover:border-rose-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-zinc-900/60 hover:bg-rose-600 text-white border border-zinc-800/40 hover:border-rose-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {movies.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-350 ${
                  idx === currentIndex ? 'w-6 bg-rose-600' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;

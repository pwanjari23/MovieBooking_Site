import React from 'react';
import { X, Play, Calendar, Star, Languages, User2, Clapperboard, Ticket } from 'lucide-react';

const MovieDetailModal = ({ movie, onClose, onBookClick }) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl relative my-8 overflow-hidden">
        {/* Glowing visual accent */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-rose-600/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white p-2 rounded-xl bg-zinc-950/50 hover:bg-zinc-800 transition-colors z-20"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          {/* Left Column: Poster & Quick Details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-4">
            <div className="w-full max-w-[240px] aspect-[2/3] bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg">
              <img
                src={movie.poster}
                alt={movie.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full space-y-3">
              {movie.imdbRating && (
                <div className="flex items-center justify-between text-xs py-2 px-3 bg-zinc-950/50 border border-zinc-850/80 rounded-xl">
                  <span className="text-zinc-500 font-bold uppercase tracking-wider">IMDb Score</span>
                  <span className="flex items-center gap-1 text-cinemaGold font-bold">
                    <Star size={13} className="fill-cinemaGold text-cinemaGold" />
                    <span>{movie.imdbRating}/10</span>
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-xs py-2 px-3 bg-zinc-950/50 border border-zinc-850/80 rounded-xl">
                <span className="text-zinc-500 font-bold uppercase tracking-wider">Language</span>
                <span className="text-white font-semibold flex items-center gap-1">
                  <Languages size={12} className="text-rose-500" />
                  <span>{movie.language}</span>
                </span>
              </div>

              <div className="flex items-center justify-between text-xs py-2 px-3 bg-zinc-950/50 border border-zinc-850/80 rounded-xl">
                <span className="text-zinc-500 font-bold uppercase tracking-wider">Director</span>
                <span className="text-white font-semibold flex items-center gap-1">
                  <User2 size={12} className="text-rose-500" />
                  <span>{movie.director || 'N/A'}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Trailer, Description (8 cols) */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Genre and release details */}
              <div className="flex flex-wrap items-center gap-2">
                {movie.genre.split(',').map((g, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 text-zinc-400 font-medium text-[10px] uppercase tracking-wider rounded-md"
                  >
                    {g.trim()}
                  </span>
                ))}
              </div>

              <h2 className="text-3xl font-black text-white uppercase tracking-tight leading-none">
                {movie.name}
              </h2>

              <div className="flex items-center gap-1.5 text-xs text-rose-400 font-bold uppercase tracking-wider">
                <Calendar size={13} />
                <span>Releasing: {formatReleaseDate(movie.releaseDate) || 'Coming Soon'}</span>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Youtube Trailer Iframe */}
            {movie.trailerLink ? (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Clapperboard size={12} className="text-rose-500" />
                  <span>Official Trailer</span>
                </h3>
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-950 rounded-2xl border border-zinc-800">
                  <iframe
                    src={movie.trailerLink}
                    title={`${movie.name} Trailer`}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ) : (
              <div className="h-24 bg-zinc-950/40 border border-zinc-850 rounded-2xl flex items-center justify-center text-xs text-zinc-500">
                No official trailer preview available.
              </div>
            )}

            {/* CTA action buttons */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-850">
              <button
                onClick={() => onBookClick(movie)}
                className="flex-1 min-w-[200px] py-4 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider rounded-2xl shadow-lg shadow-rose-600/10 transition-all flex items-center justify-center gap-2"
              >
                <Ticket size={16} />
                <span>Book Tickets Now</span>
              </button>
              <button
                onClick={onClose}
                className="py-4 px-6 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-bold uppercase tracking-wider rounded-2xl transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailModal;

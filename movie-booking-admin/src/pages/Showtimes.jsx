import React, { useState, useEffect } from 'react';
import { firebaseService } from '../services/firebase';
import { Calendar, Plus, Trash2, Clock, Loader, Film } from 'lucide-react';

const Showtimes = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovieId, setSelectedMovieId] = useState('');
  const [newShowtime, setNewShowtime] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await firebaseService.getMovies();
      const list = Object.keys(data).map(key => ({
        id: key,
        ...data[key],
        showtimes: data[key].showtimes || []
      }));
      setMovies(list);
      if (list.length > 0 && !selectedMovieId) {
        setSelectedMovieId(list[0].id);
      }
    } catch (err) {
      setError('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const selectedMovie = movies.find(m => m.id === selectedMovieId);

  const handleAddShowtime = async (e) => {
    e.preventDefault();
    if (!selectedMovieId || !newShowtime) return;

    if (selectedMovie.showtimes.includes(newShowtime)) {
      setError('This showtime is already scheduled for this movie.');
      return;
    }

    setSubmitting(true);
    setError('');

    const updatedShowtimes = [...selectedMovie.showtimes, newShowtime].sort();

    try {
      await firebaseService.updateMovie(selectedMovieId, {
        showtimes: updatedShowtimes
      });
      
      // Update local state
      setMovies(movies.map(m => {
        if (m.id === selectedMovieId) {
          return { ...m, showtimes: updatedShowtimes };
        }
        return m;
      }));

      setNewShowtime('');
    } catch (err) {
      setError('Failed to save showtime');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteShowtime = async (showtimeToDelete) => {
    if (!window.confirm('Are you sure you want to delete this showtime?')) return;
    
    setError('');
    const updatedShowtimes = selectedMovie.showtimes.filter(st => st !== showtimeToDelete);

    try {
      await firebaseService.updateMovie(selectedMovieId, {
        showtimes: updatedShowtimes
      });

      // Update local state
      setMovies(movies.map(m => {
        if (m.id === selectedMovieId) {
          return { ...m, showtimes: updatedShowtimes };
        }
        return m;
      }));
    } catch (err) {
      setError('Failed to delete showtime');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">Showtime Management</h1>
        <p className="text-slate-400 text-sm mt-1">Select a movie to schedule, view, or remove available movie screening sessions.</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-blue-500">
          <Loader className="animate-spin mb-3" size={32} />
          <span className="text-slate-400">Loading movie schedules...</span>
        </div>
      ) : movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] border border-dashed border-slate-800 rounded-2xl text-slate-500">
          <Film size={48} className="mb-4 text-slate-700" />
          <p className="font-semibold text-slate-400">No movies found</p>
          <p className="text-xs text-slate-600 mt-1">Please create a movie first before managing showtimes</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Panel: Selector and Form */}
          <div className="md:col-span-1 space-y-6">
            {/* Selector */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Select Movie
              </label>
              <select
                value={selectedMovieId}
                onChange={(e) => {
                  setSelectedMovieId(e.target.value);
                  setError('');
                }}
                className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                {movies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.language})
                  </option>
                ))}
              </select>
            </div>

            {/* Form */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-sm font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                <Clock size={16} className="text-blue-500" />
                Add New Showtime
              </h2>

              {error && (
                <div className="p-3 mb-4 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs">
                  {error}
                </div>
              )}

              <form onSubmit={handleAddShowtime} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Date and Time
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={newShowtime}
                    onChange={(e) => setNewShowtime(e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || !newShowtime}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/10 text-sm"
                >
                  {submitting ? (
                    <Loader size={18} className="animate-spin" />
                  ) : (
                    <>
                      <Plus size={18} />
                      <span>Add Session</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Panel: Showtime List */}
          <div className="md:col-span-2">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl min-h-[400px]">
              {selectedMovie ? (
                <>
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                    {selectedMovie.poster && (
                      <img
                        src={selectedMovie.poster}
                        alt={selectedMovie.name}
                        className="w-12 h-16 object-cover rounded-lg border border-slate-800"
                      />
                    )}
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight">{selectedMovie.name}</h2>
                      <span className="text-xs text-slate-500">{selectedMovie.genre} | IMDB {selectedMovie.imdbRating}</span>
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Calendar size={14} className="text-blue-500" />
                    Scheduled Screenings ({selectedMovie.showtimes.length})
                  </h3>

                  {selectedMovie.showtimes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 border border-dashed border-slate-800 rounded-xl text-slate-500">
                      <Clock size={28} className="mb-2 text-slate-700" />
                      <p className="text-sm">No showtimes scheduled</p>
                      <p className="text-xs text-slate-600 mt-1">Use the panel on the left to add a showtime session</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedMovie.showtimes.map((st, index) => {
                        const dateObj = new Date(st);
                        const formattedDate = dateObj.toLocaleDateString(undefined, {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        });
                        const formattedTime = dateObj.toLocaleTimeString(undefined, {
                          hour: '2-digit',
                          minute: '2-digit'
                        });

                        return (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-slate-850/50 border border-slate-800/80 rounded-xl group hover:border-slate-700/80 transition-colors"
                          >
                            <div className="space-y-0.5">
                              <p className="text-xs text-slate-400 font-medium">{formattedDate}</p>
                              <p className="text-sm font-bold text-white">{formattedTime}</p>
                            </div>
                            <button
                              onClick={() => handleDeleteShowtime(st)}
                              className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-950/30 rounded-lg transition-colors"
                              title="Delete Showtime"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500">
                  Select a movie to manage its showtimes
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Showtimes;

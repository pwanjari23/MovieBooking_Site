import React, { useState, useEffect } from 'react';
import { firebaseService } from '../services/firebase';
import { Plus, Trash2, Edit3, Image, Film, Star, Loader, X } from 'lucide-react';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingMovieId, setEditingMovieId] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    director: '',
    genre: '',
    releaseDate: '',
    language: '',
    imdbRating: '',
    poster: '',
    heroImage: '',
    trailerLink: '',
    category: '',
    showtimes: []
  });

  const [newShowtime, setNewShowtime] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setFetching(true);
      const [moviesData, categoriesData] = await Promise.all([
        firebaseService.getMovies(),
        firebaseService.getCategories()
      ]);

      const moviesList = Object.keys(moviesData).map(key => ({
        id: key,
        ...moviesData[key],
        showtimes: moviesData[key].showtimes || []
      }));
      setMovies(moviesList);

      const categoriesList = Object.keys(categoriesData).map(key => ({
        id: key,
        name: categoriesData[key].name
      }));
      setCategories(categoriesList);
    } catch (err) {
      setError('Failed to fetch movies or categories');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditingMovieId(null);
    setFormData({
      name: '',
      description: '',
      director: '',
      genre: '',
      releaseDate: '',
      language: '',
      imdbRating: '',
      poster: '',
      heroImage: '',
      trailerLink: '',
      category: categories[0]?.name || '',
      showtimes: []
    });
    setError('');
    setShowModal(true);
  };

  const handleOpenEdit = (movie) => {
    setEditingMovieId(movie.id);
    setFormData({
      name: movie.name || '',
      description: movie.description || '',
      director: movie.director || '',
      genre: movie.genre || '',
      releaseDate: movie.releaseDate || '',
      language: movie.language || '',
      imdbRating: movie.imdbRating || '',
      poster: movie.poster || '',
      heroImage: movie.heroImage || '',
      trailerLink: movie.trailerLink || '',
      category: movie.category || categories[0]?.name || '',
      showtimes: movie.showtimes || []
    });
    setError('');
    setShowModal(true);
  };

  const handleAddShowtime = () => {
    if (!newShowtime) return;
    if (formData.showtimes.includes(newShowtime)) return;
    setFormData({
      ...formData,
      showtimes: [...formData.showtimes, newShowtime].sort()
    });
    setNewShowtime('');
  };

  const handleRemoveShowtime = (indexToRemove) => {
    setFormData({
      ...formData,
      showtimes: formData.showtimes.filter((_, idx) => idx !== indexToRemove)
    });
  };

  // Convert standard watch links to embed links if possible
  const cleanTrailerLink = (url) => {
    if (!url) return '';
    try {
      if (url.includes('youtube.com/watch?v=')) {
        const videoId = new URL(url).searchParams.get('v');
        return `https://www.youtube.com/embed/${videoId}`;
      }
      if (url.includes('youtu.be/')) {
        const videoId = url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${videoId}`;
      }
      return url;
    } catch {
      return url;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const formattedData = {
      ...formData,
      trailerLink: cleanTrailerLink(formData.trailerLink)
    };

    try {
      if (editingMovieId) {
        await firebaseService.updateMovie(editingMovieId, formattedData);
      } else {
        await firebaseService.addMovie(formattedData);
      }
      await fetchData();
      setShowModal(false);
    } catch (err) {
      setError('Failed to save movie details');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    try {
      await firebaseService.deleteMovie(id);
      setMovies(movies.filter(m => m.id !== id));
    } catch (err) {
      alert('Failed to delete movie');
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Movie Management</h1>
          <p className="text-slate-400 text-sm mt-1">Manage, add, or update available films, ratings, and media links.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/10 transition-all text-sm shrink-0"
        >
          <Plus size={18} />
          <span>Add Movie</span>
        </button>
      </div>

      {fetching ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between animate-pulse">
              <div className="aspect-video w-full bg-slate-950"></div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="h-5 bg-slate-800 rounded-lg w-2/3 mb-2"></div>
                  <div className="h-3 bg-slate-800 rounded-lg w-1/2 mb-4"></div>
                  <div className="h-3 bg-slate-800 rounded-lg w-full mb-2"></div>
                  <div className="h-3 bg-slate-800 rounded-lg w-4/5"></div>
                </div>
                <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
                  <div className="space-y-1 w-1/3">
                    <div className="h-2 bg-slate-800 rounded w-full"></div>
                    <div className="h-2 bg-slate-800 rounded w-3/4"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
                    <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] border border-dashed border-slate-800 rounded-2xl text-slate-500">
          <Film size={48} className="mb-4 text-slate-700" />
          <p className="font-semibold text-slate-400">No movies found</p>
          <p className="text-xs text-slate-600 mt-1">Start by adding your first movie selection</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group">
              <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                {movie.heroImage ? (
                  <img
                    src={movie.heroImage}
                    alt={movie.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : movie.poster ? (
                  <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                    <img
                      src={movie.poster}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover blur-md opacity-30 scale-110"
                    />
                    <img
                      src={movie.poster}
                      alt={movie.name}
                      className="h-full object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-700">
                    <Image size={32} />
                  </div>
                )}
                {movie.imdbRating && (
                  <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 text-xs font-bold text-yellow-500 border border-yellow-500/20 rounded-lg flex items-center gap-1 z-20">
                    <Star size={12} className="fill-yellow-500" />
                    <span>{movie.imdbRating}</span>
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white rounded-lg z-20">
                  {movie.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 tracking-tight">{movie.name}</h3>
                  <p className="text-slate-500 text-xs mb-3">Dir: {movie.director} | {movie.genre}</p>
                  <p className="text-slate-300 text-xs line-clamp-2 mb-4 leading-relaxed">{movie.description}</p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 font-semibold space-y-0.5">
                    <div>Release: <span className="text-slate-300">{movie.releaseDate || 'N/A'}</span></div>
                    <div>Showtimes: <span className="text-blue-400">{movie.showtimes.length} scheduled</span></div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEdit(movie)}
                      className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-950/20 border border-slate-800 hover:border-blue-950/30 rounded-lg transition-colors"
                      title="Edit Movie"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(movie.id)}
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-950/20 border border-slate-800 hover:border-red-950/30 rounded-lg transition-colors"
                      title="Delete Movie"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-out/Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-4">
          <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative my-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white p-1 rounded-lg"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">
              {editingMovieId ? 'Edit Movie Details' : 'Add New Movie'}
            </h2>

            {error && (
              <div className="p-3 mb-6 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Movie Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="e.g. Interstellar"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    {categories.length === 0 && (
                      <option value="">No categories. Please create one first.</option>
                    )}
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Director</label>
                  <input
                    type="text"
                    value={formData.director}
                    onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Christopher Nolan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Genre (comma separated)</label>
                  <input
                    type="text"
                    value={formData.genre}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Sci-Fi, Adventure"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Release Date</label>
                  <input
                    type="date"
                    value={formData.releaseDate}
                    onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Language</label>
                  <input
                    type="text"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="English"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">IMDB Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={formData.imdbRating}
                    onChange={(e) => setFormData({ ...formData, imdbRating: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="8.7"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Trailer Link (Youtube watch or embed url)</label>
                  <input
                    type="text"
                    value={formData.trailerLink}
                    onChange={(e) => setFormData({ ...formData, trailerLink: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="e.g. https://www.youtube.com/watch?v=zSWdZVtXT7E"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</label>
                  <textarea
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Write a brief overview of the movie..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Poster URL</label>
                  <input
                    type="text"
                    value={formData.poster}
                    onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Hero Banner Image URL (For "Hero Section" Slider)</label>
                  <input
                    type="text"
                    value={formData.heroImage}
                    onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
                    className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>
              </div>

              {/* Showtimes Tag Editor */}
              <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Movie Showtimes</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.showtimes.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">No showtimes scheduled. Manage them here or via the Showtimes screen.</span>
                  ) : (
                    formData.showtimes.map((st, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-950/50 border border-blue-800/50 text-blue-300 rounded-lg text-xs">
                        <span>{new Date(st).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}</span>
                        <button type="button" onClick={() => handleRemoveShowtime(idx)} className="text-blue-500 hover:text-red-400">
                          <X size={12} />
                        </button>
                      </span>
                    ))
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="datetime-local"
                    value={newShowtime}
                    onChange={(e) => setNewShowtime(e.target.value)}
                    className="bg-slate-800/50 border border-slate-700/80 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddShowtime}
                    className="px-4 py-2 bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold rounded-xl transition-colors"
                  >
                    Add Showtime
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 border border-slate-700 text-slate-300 font-semibold rounded-xl hover:bg-slate-800 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/10 transition-colors text-sm"
                >
                  {submitting ? 'Saving...' : 'Save Movie'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movies;

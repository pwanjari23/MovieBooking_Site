import React, { useState, useEffect } from 'react';
import { firebaseService } from '../services/firebase';
import { Plus, Trash2, Tag, Loader } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  const fetchCategories = async () => {
    try {
      setFetching(true);
      const data = await firebaseService.getCategories();
      const list = Object.keys(data).map(key => ({
        id: key,
        name: data[key].name
      }));
      setCategories(list);
    } catch (err) {
      setError('Failed to load categories');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;

    // Avoid duplicate names (case insensitive)
    const isDup = categories.some(cat => cat.name.toLowerCase() === newCategory.trim().toLowerCase());
    if (isDup) {
      setError('Category already exists');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const generatedId = await firebaseService.addCategory(newCategory.trim());
      setCategories([...categories, { id: generatedId, name: newCategory.trim() }]);
      setNewCategory('');
    } catch (err) {
      setError('Failed to add category');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    
    setError('');
    try {
      await firebaseService.deleteCategory(id);
      setCategories(categories.filter(cat => cat.id !== id));
    } catch (err) {
      setError('Failed to delete category');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Movie Categories</h1>
          <p className="text-slate-400 text-sm mt-1">Add, structure, and organize different categories for your movie selections.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Form */}
        <div className="md:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl sticky top-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Tag size={18} className="text-blue-500" />
              Add Category
            </h2>

            {error && (
              <div className="p-3 mb-4 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Now Playing"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700/80 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <p className="text-[10px] text-slate-500 mt-2">
                  Tip: Use standard names like "Now Playing", "Top Movies in Theaters", "Top Rated", or "Hero Section" to match user page categories.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/10"
              >
                {loading ? (
                  <Loader size={18} className="animate-spin" />
                ) : (
                  <>
                    <Plus size={18} />
                    <span>Create Category</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: List */}
        <div className="md:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl min-h-[300px]">
            <h2 className="text-lg font-bold text-white mb-6">Current Categories</h2>

            {fetching ? (
              <div className="flex flex-col items-center justify-center h-48 text-blue-500">
                <Loader className="animate-spin mb-2" size={24} />
                <span className="text-slate-400 text-xs">Fetching categories...</span>
              </div>
            ) : categories.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 border border-dashed border-slate-800 rounded-xl text-slate-500">
                <p className="text-sm">No categories found</p>
                <p className="text-xs text-slate-600 mt-1">Create one using the form on the left</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {categories.map((cat) => (
                  <div key={cat.id} className="py-4 flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-sm font-semibold text-slate-200">{cat.name}</span>
                    </div>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-950/30 rounded-lg transition-colors"
                      title="Delete Category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;

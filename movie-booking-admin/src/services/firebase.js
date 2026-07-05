// Firebase REST API client with local storage mock fallback

const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
const PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL;

const isConfigured = !!(API_KEY && DATABASE_URL);

// Helper to get formatted DB URL
const getDbUrl = (path, token = '') => {
  let url = DATABASE_URL;
  if (!url.endsWith('/')) url += '/';
  const authParam = token ? `?auth=${token}` : '';
  return `${url}${path}.json${authParam}`;
};

// Local storage mocks
const getLocalData = (key, defaultVal) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultVal;
};

const setLocalData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initial mock data
const initMockData = () => {
  if (!localStorage.getItem('mb_categories')) {
    setLocalData('mb_categories', {
      'cat-1': { name: 'Hero Section' },
      'cat-2': { name: 'Now Playing' },
      'cat-3': { name: 'Top Movies in Theaters' },
      'cat-4': { name: 'Top Rated' }
    });
  }
  if (!localStorage.getItem('mb_movies')) {
    setLocalData('mb_movies', {
      'movie-1': {
        name: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        director: 'Christopher Nolan',
        genre: 'Sci-Fi, Adventure',
        releaseDate: '2014-11-07',
        language: 'English',
        imdbRating: '8.7',
        showtimes: ['2026-07-06T14:00', '2026-07-06T18:00', '2026-07-07T20:30'],
        poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
        heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
        trailerLink: 'https://www.youtube.com/embed/zSWdZVtXT7E',
        category: 'Hero Section'
      },
      'movie-2': {
        name: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        director: 'Christopher Nolan',
        genre: 'Action, Crime, Drama',
        releaseDate: '2008-07-18',
        language: 'English',
        imdbRating: '9.0',
        showtimes: ['2026-07-06T15:30', '2026-07-06T21:00'],
        poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/LDG9bisJEaI',
        category: 'Now Playing'
      },
      'movie-3': {
        name: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        director: 'Christopher Nolan',
        genre: 'Action, Sci-Fi, Adventure',
        releaseDate: '2010-07-16',
        language: 'English',
        imdbRating: '8.8',
        showtimes: ['2026-07-07T12:00', '2026-07-07T17:00'],
        poster: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/YoHD9XEInc0',
        category: 'Top Rated'
      }
    });
  }
  if (!localStorage.getItem('mb_bookings')) {
    setLocalData('mb_bookings', {
      'booking-1': {
        userName: 'John Doe',
        userEmail: 'john@example.com',
        userPhone: '1234567890',
        movieName: 'Interstellar',
        showtime: '2026-07-06T18:00',
        timestamp: Date.now()
      }
    });
  }
};

initMockData();

export const firebaseService = {
  isMock: !isConfigured,

  // ADMIN AUTHENTICATION
  async login(email, password) {
    if (!isConfigured) {
      // Mock login check
      if (email === 'admin@moviebooking.com' && password === 'password123') {
        const mockUser = {
          email,
          localId: 'mock-admin-id',
          idToken: 'mock-id-token-' + Date.now(),
          expiresIn: '3600'
        };
        localStorage.setItem('mb_admin_user', JSON.stringify(mockUser));
        return mockUser;
      } else {
        throw new Error('Invalid mock admin credentials. Use admin@moviebooking.com and password123');
      }
    }

    // Real Firebase Auth REST API
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || 'Authentication failed');
    }

    localStorage.setItem('mb_admin_user', JSON.stringify(data));
    return data;
  },

  logout() {
    localStorage.removeItem('mb_admin_user');
  },

  getStoredUser() {
    const userStr = localStorage.getItem('mb_admin_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  // CATEGORIES
  async getCategories() {
    if (!isConfigured) {
      return getLocalData('mb_categories', {});
    }

    const response = await fetch(getDbUrl('categories'));
    if (!response.ok) throw new Error('Failed to fetch categories');
    return (await response.json()) || {};
  },

  async addCategory(name) {
    if (!isConfigured) {
      const categories = getLocalData('mb_categories', {});
      const id = 'cat-' + Date.now();
      categories[id] = { name };
      setLocalData('mb_categories', categories);
      return id;
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl('categories', token), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    if (!response.ok) throw new Error('Failed to add category');
    const data = await response.json();
    return data.name; // returns generated Firebase ID
  },

  async deleteCategory(id) {
    if (!isConfigured) {
      const categories = getLocalData('mb_categories', {});
      delete categories[id];
      setLocalData('mb_categories', categories);
      return true;
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl(`categories/${id}`, token), {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete category');
    return true;
  },

  // MOVIES
  async getMovies() {
    if (!isConfigured) {
      return getLocalData('mb_movies', {});
    }

    const response = await fetch(getDbUrl('movies'));
    if (!response.ok) throw new Error('Failed to fetch movies');
    return (await response.json()) || {};
  },

  async addMovie(movieData) {
    if (!isConfigured) {
      const movies = getLocalData('mb_movies', {});
      const id = 'movie-' + Date.now();
      movies[id] = movieData;
      setLocalData('mb_movies', movies);
      return id;
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl('movies', token), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movieData)
    });
    if (!response.ok) throw new Error('Failed to add movie');
    const data = await response.json();
    return data.name;
  },

  async updateMovie(id, movieData) {
    if (!isConfigured) {
      const movies = getLocalData('mb_movies', {});
      movies[id] = { ...movies[id], ...movieData };
      setLocalData('mb_movies', movies);
      return true;
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl(`movies/${id}`, token), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movieData)
    });
    if (!response.ok) throw new Error('Failed to update movie');
    return true;
  },

  async deleteMovie(id) {
    if (!isConfigured) {
      const movies = getLocalData('mb_movies', {});
      delete movies[id];
      setLocalData('mb_movies', movies);
      return true;
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl(`movies/${id}`, token), {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete movie');
    return true;
  },

  // BOOKINGS
  async getBookings() {
    if (!isConfigured) {
      return getLocalData('mb_bookings', {});
    }

    const user = this.getStoredUser();
    const token = user?.idToken || '';
    const response = await fetch(getDbUrl('bookings', token));
    if (!response.ok) throw new Error('Failed to fetch bookings');
    return (await response.json()) || {};
  },

  async addBooking(bookingData) {
    if (!isConfigured) {
      const bookings = getLocalData('mb_bookings', {});
      const id = 'booking-' + Date.now();
      bookings[id] = { ...bookingData, timestamp: Date.now() };
      setLocalData('mb_bookings', bookings);
      return id;
    }

    const response = await fetch(getDbUrl('bookings'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...bookingData, timestamp: Date.now() })
    });
    if (!response.ok) throw new Error('Failed to create booking');
    const data = await response.json();
    return data.name;
  }
};

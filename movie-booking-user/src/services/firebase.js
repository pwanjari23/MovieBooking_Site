// Firebase REST API client with local storage mock fallback

const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
const PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL;

const isConfigured = !!(API_KEY && DATABASE_URL);

// Helper to get formatted DB URL
const getDbUrl = (path) => {
  let url = DATABASE_URL;
  if (!url.endsWith('/')) url += '/';
  return `${url}${path}.json`;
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

  // CATEGORIES
  async getCategories() {
    if (!isConfigured) {
      return getLocalData('mb_categories', {});
    }

    const response = await fetch(getDbUrl('categories'));
    if (!response.ok) throw new Error('Failed to fetch categories');
    return (await response.json()) || {};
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

  // BOOKINGS (User can add a booking)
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

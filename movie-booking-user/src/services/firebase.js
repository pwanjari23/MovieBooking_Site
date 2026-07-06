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
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. A gorgeous visual masterpiece exploring space, time, and gravity.',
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
      },
      'movie-4': {
        name: 'Gladiator II',
        description: 'Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius is forced to enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.',
        director: 'Ridley Scott',
        genre: 'Action, Drama, History',
        releaseDate: '2024-11-22',
        language: 'English',
        imdbRating: '7.1',
        showtimes: ['2026-07-06T16:00', '2026-07-07T19:00'],
        poster: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=800&auto=format&fit=crop',
        heroImage: 'https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?q=80&w=1600&auto=format&fit=crop',
        trailerLink: 'https://www.youtube.com/embed/1dQ9a587974',
        category: 'Hero Section'
      },
      'movie-5': {
        name: 'Dune: Part Two',
        description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.',
        director: 'Denis Villeneuve',
        genre: 'Sci-Fi, Adventure, Drama',
        releaseDate: '2024-03-01',
        language: 'English',
        imdbRating: '8.6',
        showtimes: ['2026-07-06T13:00', '2026-07-06T17:30', '2026-07-07T21:00'],
        poster: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/Way9Dexny3w',
        category: 'Top Movies in Theaters'
      },
      'movie-6': {
        name: 'Oppenheimer',
        description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb, illustrating the historical stakes and moral complexity of the Manhattan Project.',
        director: 'Christopher Nolan',
        genre: 'Biography, Drama, History',
        releaseDate: '2023-07-21',
        language: 'English',
        imdbRating: '8.4',
        showtimes: ['2026-07-06T12:00', '2026-07-07T15:00', '2026-07-07T18:30'],
        poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/uYPbbksJxIg',
        category: 'Top Rated'
      },
      'movie-7': {
        name: 'Spider-Man: Across the Spider-Verse',
        description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.',
        director: 'Joaquim Dos Santos',
        genre: 'Animation, Action, Adventure',
        releaseDate: '2023-06-02',
        language: 'English',
        imdbRating: '8.6',
        showtimes: ['2026-07-06T14:30', '2026-07-07T16:00'],
        poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/g8z1c5k2w_0',
        category: 'Now Playing'
      },
      'movie-8': {
        name: 'Avatar: The Way of Water',
        description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Navi race to protect their home.',
        director: 'James Cameron',
        genre: 'Action, Sci-Fi, Adventure',
        releaseDate: '2022-12-16',
        language: 'English',
        imdbRating: '7.6',
        showtimes: ['2026-07-06T15:00', '2026-07-07T19:30'],
        poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/d9MyW72ELq0',
        category: 'Top Movies in Theaters'
      },
      'movie-9': {
        name: 'The Matrix',
        description: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.',
        director: 'Lana Wachowski',
        genre: 'Sci-Fi, Action',
        releaseDate: '1999-03-31',
        language: 'English',
        imdbRating: '8.7',
        showtimes: ['2026-07-06T11:00', '2026-07-07T21:30'],
        poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/vKQi3bBA1y8',
        category: 'Top Rated'
      },
      'movie-10': {
        name: 'The Batman',
        description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption and question his family\'s involvement.',
        director: 'Matt Reeves',
        genre: 'Action, Crime, Drama',
        releaseDate: '2022-03-04',
        language: 'English',
        imdbRating: '7.8',
        showtimes: ['2026-07-06T17:00', '2026-07-06T20:30', '2026-07-07T22:00'],
        poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop',
        heroImage: '',
        trailerLink: 'https://www.youtube.com/embed/mqqft2x_Aa4',
        category: 'Now Playing'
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

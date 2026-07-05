import fs from 'fs';
import path from 'path';

const envPath = './movie-booking-admin/.env';
if (!fs.existsSync(envPath)) {
  console.error('Admin .env file not found!');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, ...valParts] = line.split('=');
  if (key && valParts.length > 0) {
    env[key.trim()] = valParts.join('=').trim();
  }
});

const DATABASE_URL = env.VITE_FIREBASE_DATABASE_URL;
if (!DATABASE_URL || DATABASE_URL.includes('your_firebase_database_url')) {
  console.error('Valid Firebase Database URL not found in .env!');
  process.exit(1);
}

const getDbUrl = (endpoint) => {
  let url = DATABASE_URL;
  if (!url.endsWith('/')) url += '/';
  return `${url}${endpoint}.json`;
};

// Seed Data
const categories = {
  'cat-1': { name: 'Hero Section' },
  'cat-2': { name: 'Now Playing' },
  'cat-3': { name: 'Top Movies in Theaters' },
  'cat-4': { name: 'Top Rated' }
};

const movies = {
  'movie-1': {
    name: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. A gorgeous visual masterpiece exploring space, time, and gravity.',
    director: 'Christopher Nolan',
    genre: 'Sci-Fi, Adventure',
    releaseDate: '2026-07-10',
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
  }
};

const seed = async () => {
  console.log(`Seeding database at: ${DATABASE_URL}`);
  
  try {
    // 1. Upload Categories
    console.log('Uploading categories...');
    const catResponse = await fetch(getDbUrl('categories'), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(categories)
    });
    if (!catResponse.ok) throw new Error('Categories upload failed');

    // 2. Upload Movies
    console.log('Uploading movies...');
    const movieResponse = await fetch(getDbUrl('movies'), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movies)
    });
    if (!movieResponse.ok) throw new Error('Movies upload failed');

    console.log('🎉 Seeding successfully completed! Database initialized with 4 categories and 4 movies.');
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  }
};

seed();

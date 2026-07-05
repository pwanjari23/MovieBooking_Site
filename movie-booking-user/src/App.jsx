import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSlider from './components/HeroSlider';
import MovieGrid from './components/MovieGrid';
import MovieDetailModal from './components/MovieDetailModal';
import BookingModal from './components/BookingModal';
import { firebaseService } from './services/firebase';
import { Loader, Film } from 'lucide-react';

function App() {
  const [movies, setMovies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modals state
  const [detailMovie, setDetailMovie] = useState(null);
  const [bookingMovie, setBookingMovie] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [moviesData, categoriesData] = await Promise.all([
        firebaseService.getMovies(),
        firebaseService.getCategories()
      ]);

      const moviesList = Object.keys(moviesData).map(key => ({
        id: key,
        ...moviesData[key]
      }));
      setMovies(moviesList);

      const categoriesList = Object.keys(categoriesData).map(key => ({
        id: key,
        name: categoriesData[key].name
      }));
      setCategories(categoriesList);
    } catch (err) {
      console.error(err);
      setError('Could not load movie listing database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter movies assigned specifically to the Hero Section
  const heroMovies = movies.filter(m => m.category === 'Hero Section');
  
  // Filter movies that are not in the Hero Section for the grids, or let them render normally based on database structure
  const gridCategories = categories.filter(c => c.name !== 'Hero Section');

  const handleBookClick = (movie) => {
    setDetailMovie(null); // close detail modal if open
    setBookingMovie(movie);
  };

  const handleViewDetails = (movie) => {
    setDetailMovie(movie);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-zinc-950 text-zinc-100">
      <Header />

      <main className="flex-1">
        {loading ? (
          <>
            {/* Shimmer Hero Slider */}
            <div className="relative h-[550px] w-full bg-zinc-900/50 border-b border-zinc-900 animate-pulse flex items-end pb-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-4">
                <div className="h-6 bg-zinc-800 rounded-lg w-1/4"></div>
                <div className="h-12 bg-zinc-800 rounded-lg w-1/2"></div>
                <div className="h-4 bg-zinc-800 rounded-lg w-1/3"></div>
                <div className="h-16 bg-zinc-800 rounded-lg w-2/3"></div>
                <div className="flex gap-4 pt-2">
                  <div className="h-10 bg-zinc-800 rounded-xl w-32"></div>
                  <div className="h-10 bg-zinc-800 rounded-xl w-32"></div>
                </div>
              </div>
            </div>

            {/* Shimmer Movie Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 animate-pulse">
              {[...Array(2)].map((_, catIdx) => (
                <section key={catIdx} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <div className="h-8 bg-zinc-900 rounded-lg w-48"></div>
                    <div className="h-4 bg-zinc-900 rounded-lg w-16"></div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {[...Array(5)].map((_, movieIdx) => (
                      <div key={movieIdx} className="bg-zinc-900/30 border border-zinc-900/80 rounded-2xl overflow-hidden flex flex-col justify-between h-full">
                        <div className="aspect-[2/3] bg-zinc-900/80"></div>
                        <div className="p-4 space-y-3">
                          <div className="h-4 bg-zinc-900/80 rounded-md w-3/4"></div>
                          <div className="h-3 bg-zinc-900/80 rounded-md w-1/2"></div>
                          <div className="border-t border-zinc-900 pt-3 flex justify-between text-xs">
                            <div className="h-3 bg-zinc-900/80 rounded-md w-1/3"></div>
                            <div className="h-3 bg-zinc-900/80 rounded-md w-1/4"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Dynamic Hero Slider */}
            <HeroSlider 
              movies={heroMovies} 
              onBookClick={handleBookClick} 
              onViewDetails={handleViewDetails}
            />

            {/* Dynamic Movie Grid Categories */}
            <MovieGrid 
              movies={movies} 
              categories={categories} // include all so user can view category titles dynamically
              onBookClick={handleBookClick}
              onViewDetails={handleViewDetails}
            />
          </>
        )}

        {/* Exclusive Offers Section */}
        <section id="offers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-900">
          <div className="space-y-6">
            <div className="border-b border-zinc-900 pb-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase border-l-4 border-rose-600 pl-3">
                Exclusive Offers & Coupons
              </h3>
              <p className="text-zinc-500 text-xs mt-1">Unlock discounts and special rewards for your ticket reservations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Offer 1 */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-zinc-700 p-6 rounded-2xl relative overflow-hidden group shadow-lg">
                <div className="absolute top-0 right-0 w-24 h-24 bg-rose-600/10 rounded-full blur-2xl pointer-events-none group-hover:bg-rose-600/20 transition-all"></div>
                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest bg-rose-950/40 border border-rose-900/30 px-2.5 py-1 rounded-md">BOGO Deal</span>
                <h4 className="text-lg font-bold text-white mt-4">Buy 1 Get 1 Free</h4>
                <p className="text-zinc-400 text-xs mt-2 leading-relaxed">Book a ticket using premium Credit Cards and get the second ticket free. Valid for weekend screenings.</p>
                <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider mt-4">Code: CARDDOUBLE</div>
              </div>

              {/* Offer 2 */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-zinc-700 p-6 rounded-2xl relative overflow-hidden group shadow-lg">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/20 transition-all"></div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-950/40 border border-amber-900/30 px-2.5 py-1 rounded-md">First Booking</span>
                <h4 className="text-lg font-bold text-white mt-4">Flat 15% Cash Discount</h4>
                <p className="text-zinc-400 text-xs mt-2 leading-relaxed">Reserve your first ticket screening session on CineTickets and receive 15% discount. Valid for new users.</p>
                <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider mt-4">Code: FIRSTCINE</div>
              </div>

              {/* Offer 3 */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-zinc-700 p-6 rounded-2xl relative overflow-hidden group shadow-lg">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/20 transition-all"></div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest bg-blue-950/40 border border-blue-900/30 px-2.5 py-1 rounded-md">Matinee Offer</span>
                <h4 className="text-lg font-bold text-white mt-4">Weekday Specials</h4>
                <p className="text-zinc-400 text-xs mt-2 leading-relaxed">Book morning shows on Tuesday & Wednesday and get flat 20% off directly at checkout. No coupon needed.</p>
                <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider mt-4">Discounts Applied Automatically</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs / Help Section */}
        <section id="help" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-zinc-900">
          <div className="space-y-6">
            <div className="border-b border-zinc-900 pb-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase border-l-4 border-rose-600 pl-3">
                Frequently Asked Questions
              </h3>
              <p className="text-zinc-500 text-xs mt-1">Get immediate answers to tickets, payments, showtimes, and booking guides.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* FAQ 1 */}
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                <h4 className="font-bold text-white text-sm">How do I receive my booking confirmation?</h4>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                  A booking receipt and session confirmation details will be sent immediately to the email address you input in the booking form.
                </p>
              </div>

              {/* FAQ 2 */}
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                <h4 className="font-bold text-white text-sm">Do I need to print the email ticket?</h4>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                  No physical printout is necessary. You can show the confirmation email or your Booking ID directly on your mobile phone at the theater counter.
                </p>
              </div>

              {/* FAQ 3 */}
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                <h4 className="font-bold text-white text-sm">Can I cancel my ticket or request a refund?</h4>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                  Currently, ticket purchases are final. For extreme circumstances, reach out to our Customer Help portal at least 2 hours prior to the showtime.
                </p>
              </div>

              {/* FAQ 4 */}
              <div className="p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl">
                <h4 className="font-bold text-white text-sm">How early should I arrive before the showtime?</h4>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                  We recommend arriving at least 15 to 20 minutes before the scheduled time to ensure enough time for security checks and snacks.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Movie Details Modal */}
      {detailMovie && (
        <MovieDetailModal 
          movie={detailMovie} 
          onClose={() => setDetailMovie(null)} 
          onBookClick={handleBookClick}
        />
      )}

      {/* Ticket Booking Modal */}
      {bookingMovie && (
        <BookingModal 
          movie={bookingMovie} 
          onClose={() => setBookingMovie(null)} 
        />
      )}
    </div>
  );
}

export default App;

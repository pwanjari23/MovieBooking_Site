import React, { useState } from 'react';
import { firebaseService } from '../services/firebase';
import { emailService } from '../services/email';
import { X, Calendar, User, Mail, Phone, Ticket, Loader, CheckCircle2, AlertCircle } from 'lucide-react';

const BookingModal = ({ movie, onClose }) => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [showtime, setShowtime] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!showtime) {
      setError('Please select a showtime session.');
      return;
    }

    setLoading(true);
    setError('');

    const bookingPayload = {
      userName,
      userEmail,
      userPhone,
      movieName: movie.name,
      showtime
    };

    try {
      // 1. Save Booking in Firebase RTDB (or localStorage in mock mode)
      const bId = await firebaseService.addBooking(bookingPayload);
      setBookingId(bId);

      // 2. Trigger EmailJS REST API notification (non-blocking)
      try {
        await emailService.sendBookingConfirmation({
          ...bookingPayload,
          bookingId: bId
        });
      } catch (emailErr) {
        console.warn('Booking confirmed, but email notification failed:', emailErr.message);
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to complete booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl relative my-8 overflow-hidden">
        {/* Top Radial Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white p-2 rounded-xl bg-zinc-950/50 hover:bg-zinc-800 transition-colors"
        >
          <X size={18} />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-6 relative z-10">
            <div className="inline-flex p-4 bg-rose-600/10 border border-rose-500/20 text-rose-500 rounded-3xl mb-2">
              <CheckCircle2 size={44} className="stroke-[1.5]" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">Booking Confirmed!</h2>
              <p className="text-zinc-400 text-sm mt-2 max-w-sm mx-auto">
                Your seats for <span className="text-white font-semibold">{movie.name}</span> have been successfully reserved.
              </p>
            </div>

            <div className="bg-zinc-950/50 border border-zinc-850/80 rounded-2xl p-5 text-left max-w-md mx-auto space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 uppercase font-bold tracking-wider">Booking ID</span>
                <span className="text-white font-mono font-semibold">{bookingId}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 uppercase font-bold tracking-wider">Showtime Session</span>
                <span className="text-rose-400 font-semibold">
                  {new Date(showtime).toLocaleString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              <div className="border-t border-zinc-900 pt-3 flex justify-between items-center text-xs">
                <span className="text-zinc-500 uppercase font-bold tracking-wider">Ticket Holder</span>
                <span className="text-white font-semibold">{userName}</span>
              </div>
            </div>

            <div className="text-xs text-zinc-500">
              {emailService.isMock ? (
                <span className="text-amber-500 font-medium">✨ Mock mode active. Email logged to Developer console.</span>
              ) : (
                <span>A confirmation email has been dispatched to {userEmail}.</span>
              )}
            </div>

            <button
              onClick={onClose}
              className="w-full max-w-xs py-3.5 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white font-bold uppercase text-xs tracking-wider rounded-xl shadow-lg shadow-rose-600/10 transition-colors"
            >
              Close Receipt
            </button>
          </div>
        ) : (
          <div className="relative z-10 space-y-6">
            <div>
              <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">Ticket Booking</span>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight mt-1">{movie.name}</h2>
              <p className="text-zinc-500 text-xs mt-1">Fill out the credentials below to secure your screening seats.</p>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-950/40 border border-red-500/20 text-red-400 rounded-2xl text-xs">
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Showtime Selector */}
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Calendar size={12} className="text-rose-500" />
                  <span>Choose Showtime Session</span>
                </label>
                {movie.showtimes && movie.showtimes.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {movie.showtimes.map((st, idx) => {
                      const dateObj = new Date(st);
                      const active = showtime === st;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setShowtime(st);
                            setError('');
                          }}
                          className={`flex flex-col text-left p-3.5 border rounded-2xl transition-all ${
                            active
                              ? 'bg-rose-950/20 border-rose-600 text-rose-300'
                              : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          <span className="text-xs font-semibold">
                            {dateObj.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                          </span>
                          <span className="text-sm font-bold text-white mt-0.5">
                            {dateObj.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 bg-zinc-950/50 border border-zinc-850 rounded-2xl text-center text-xs text-zinc-500">
                    No scheduled sessions are available for this movie yet.
                  </div>
                )}
              </div>

              {/* Name Input */}
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <User size={12} className="text-rose-500" />
                  <span>Your Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-2xl py-3 px-4 text-white placeholder-zinc-650 focus:outline-none focus:border-rose-600 transition-colors text-sm"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Mail size={12} className="text-rose-500" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-2xl py-3 px-4 text-white placeholder-zinc-650 focus:outline-none focus:border-rose-600 transition-colors text-sm"
                />
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Phone size={12} className="text-rose-500" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+1 234 567 890"
                  className="w-full bg-zinc-950/40 border border-zinc-800 rounded-2xl py-3 px-4 text-white placeholder-zinc-650 focus:outline-none focus:border-rose-600 transition-colors text-sm"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading || !showtime}
                className="w-full py-4 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 disabled:opacity-50 text-white font-bold uppercase text-xs tracking-wider rounded-2xl shadow-lg shadow-rose-600/15 flex items-center justify-center gap-2 transition-colors mt-2"
              >
                {loading ? (
                  <Loader size={16} className="animate-spin" />
                ) : (
                  <>
                    <Ticket size={16} />
                    <span>Confirm Ticket Booking</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;

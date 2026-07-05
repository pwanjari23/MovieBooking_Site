import React, { useState, useEffect } from 'react';
import { firebaseService } from '../services/firebase';
import { Search, Calendar, User, Mail, Phone, Clock, Loader, Ticket } from 'lucide-react';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await firebaseService.getBookings();
      const list = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      setBookings(list);
    } catch (err) {
      setError('Failed to fetch bookings data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter(b => {
    const term = search.toLowerCase();
    return (
      (b.userName || '').toLowerCase().includes(term) ||
      (b.userEmail || '').toLowerCase().includes(term) ||
      (b.movieName || '').toLowerCase().includes(term) ||
      (b.userPhone || '').includes(term)
    );
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Ticket Bookings</h1>
          <p className="text-slate-400 text-sm mt-1">Review passenger/viewer names, emails, contacts, and showtime reservations.</p>
        </div>

        <div className="relative max-w-sm w-full shrink-0">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Search by name, email, or movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-blue-500">
          <Loader className="animate-spin mb-3" size={32} />
          <span className="text-slate-400">Loading bookings list...</span>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] bg-slate-900 border border-slate-800 rounded-2xl text-slate-500">
          <Ticket size={48} className="mb-4 text-slate-700" />
          <p className="font-semibold text-slate-400">No bookings found</p>
          <p className="text-xs text-slate-600 mt-1">
            {search ? 'Try adjusting your search criteria' : 'New ticket bookings will appear here'}
          </p>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Viewer</th>
                  <th className="px-6 py-4">Contact Info</th>
                  <th className="px-6 py-4">Movie Reserved</th>
                  <th className="px-6 py-4">Showtime Session</th>
                  <th className="px-6 py-4">Booked On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300 text-sm">
                {filteredBookings.map((b) => {
                  const bookedDate = b.timestamp 
                    ? new Date(b.timestamp).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
                    : 'N/A';
                  
                  const showtimeDate = b.showtime
                    ? new Date(b.showtime).toLocaleString(undefined, {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : 'N/A';

                  return (
                    <tr key={b.id} className="hover:bg-slate-850/30 transition-colors">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                            <User size={16} />
                          </div>
                          <span className="font-semibold text-white">{b.userName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Mail size={12} className="shrink-0" />
                            <span>{b.userEmail}</span>
                          </div>
                          {b.userPhone && (
                            <div className="flex items-center gap-1.5 text-xs text-slate-400">
                              <Phone size={12} className="shrink-0" />
                              <span>{b.userPhone}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-5 font-medium text-white">{b.movieName}</td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 bg-blue-950/40 border border-blue-900/30 px-3 py-1.5 rounded-lg w-fit">
                          <Clock size={12} />
                          <span>{showtimeDate}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-xs text-slate-500">{bookedDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;

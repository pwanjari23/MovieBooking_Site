import React from 'react';
import { Film, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="p-2.5 bg-rose-600 rounded-xl text-white group-hover:bg-rose-500 shadow-md shadow-rose-600/10 transition-colors">
            <Film size={22} />
          </div>
          <div>
            <h1 className="font-extrabold text-white text-xl tracking-tight leading-none">CineTickets</h1>
            <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider">Book Screenings</span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#explore" className="text-sm font-semibold text-white hover:text-rose-500 transition-colors">Movies</a>
          <a href="#explore" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Showtimes</a>
          <a href="#offers" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Offers</a>
          <a href="#help" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">Help</a>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <a 
            href="http://localhost:5174" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl transition-all"
          >
            <User size={14} />
            <span>Admin Portal</span>
          </a>
          <a 
            href="#explore"
            className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 active:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-rose-600/20 transition-all"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

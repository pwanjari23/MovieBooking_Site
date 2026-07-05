import React from 'react';
import { Film } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-rose-600 rounded-xl text-white">
                <Film size={22} />
              </div>
              <div>
                <h1 className="font-extrabold text-white text-xl tracking-tight leading-none">CineTickets</h1>
                <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider">Book Screenings</span>
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Experience movie bookings like never before. Browse showtimes, book seats instantly, and receive immediate verification.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Trending Genres</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-rose-500 transition-colors">Action & Adventure</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Sci-Fi & Fantasy</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Drama & Thriller</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Comedy & Romance</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-rose-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Connect With Us</h4>
            <p className="text-zinc-500 text-sm mb-4">Follow us on social media for the latest movie updates and deals.</p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-xl transition-all" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
              </a>
              <a href="#" className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-xl transition-all" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-xl transition-all" aria-label="Instagram">
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-xl transition-all" aria-label="Youtube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>


        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} CineTickets Ltd. All rights reserved.</p>
          <p>Original designs inspired by sleek, dark cinema interfaces.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

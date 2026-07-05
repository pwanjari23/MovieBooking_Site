import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Film, Calendar, Ticket, LogOut, Clapperboard } from 'lucide-react';

const Sidebar = ({ onLogout, user }) => {
  const links = [
    { to: '/movies', label: 'Movies', icon: Film },
    { to: '/categories', label: 'Categories', icon: LayoutGrid },
    { to: '/showtimes', label: 'Showtimes', icon: Calendar },
    { to: '/bookings', label: 'Booked Movies', icon: Ticket },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between py-6">
      <div>
        <div className="px-6 mb-8 flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Clapperboard size={20} />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg leading-tight">CineAdmin</h1>
            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Dashboard</span>
          </div>
        </div>

        <nav className="px-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`
                }
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="px-4 space-y-4">
        <div className="px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl flex flex-col gap-1">
          <span className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider">Logged In As</span>
          <span className="text-slate-200 text-xs font-semibold truncate">{user?.email}</span>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-950/20 border border-transparent hover:border-red-950/30 transition-all"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

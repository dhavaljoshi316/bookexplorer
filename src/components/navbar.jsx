import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar = React.memo(() => {
  return (
    <nav className="bg-bg-surface border-b border-gray-100 py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <NavLink to="/" className="text-xl font-bold tracking-tight text-text-main">
          book<span className="text-brand">explorer</span>
        </NavLink>
        <div className="flex gap-8">
          <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-brand' : 'text-text-muted hover:text-text-main'}`}>
            Search
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-brand' : 'text-text-muted hover:text-text-main'}`}>
            Saved
          </NavLink>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = 'Navbar';
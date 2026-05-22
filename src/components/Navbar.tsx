import React from 'react';
import { Shield, User, Compass, Calendar, LogIn, Sparkles } from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  currentView: string;
  setView: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRole, setRole, currentView, setView }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      {/* Role Switcher Banner */}
      <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border-b border-border px-4 py-2 text-xs flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
          <span className="font-medium text-textSecondary">Testing Sandbox: Switch roles to experience both sides of the marketplace</span>
        </div>
        <div className="flex gap-1 bg-surface p-0.5 rounded-lg border border-border">
          <button
            onClick={() => { setRole('guest'); setView('browse'); }}
            className={`px-2.5 py-1 rounded-md transition-all ${currentRole === 'guest' ? 'bg-primary text-white font-semibold' : 'text-textSecondary hover:text-white'}`}
          >
            Guest
          </button>
          <button
            onClick={() => { setRole('player'); setView('player-dashboard'); }}
            className={`px-2.5 py-1 rounded-md transition-all ${currentRole === 'player' ? 'bg-primary text-white font-semibold' : 'text-textSecondary hover:text-white'}`}
          >
            Player
          </button>
          <button
            onClick={() => { setRole('gm'); setView('gm-dashboard'); }}
            className={`px-2.5 py-1 rounded-md transition-all ${currentRole === 'gm' ? 'bg-primary text-white font-semibold' : 'text-textSecondary hover:text-white'}`}
          >
            Game Master (GM)
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setView('browse')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <span className="text-xl">🎲</span>
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-text to-textSecondary bg-clip-text text-transparent">
              Start<span className="text-primary">Playing</span>
            </span>
            <span className="block text-[10px] text-textSecondary tracking-widest uppercase font-bold -mt-1">Clone Platform</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => setView('browse')}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${currentView === 'browse' ? 'text-primary' : 'text-textSecondary hover:text-white'}`}
          >
            <Compass className="w-4 h-4" />
            Find Games
          </button>

          {currentRole === 'player' && (
            <button
              onClick={() => setView('player-dashboard')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${currentView === 'player-dashboard' ? 'text-primary' : 'text-textSecondary hover:text-white'}`}
            >
              <Calendar className="w-4 h-4" />
              My Bookings
            </button>
          )}

          {currentRole === 'gm' && (
            <button
              onClick={() => setView('gm-dashboard')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${currentView === 'gm-dashboard' ? 'text-primary' : 'text-textSecondary hover:text-white'}`}
            >
              <Shield className="w-4 h-4" />
              GM Dashboard
            </button>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {currentRole === 'guest' ? (
            <button
              onClick={() => setRole('player')}
              className="flex items-center gap-2 bg-surface hover:bg-surface/80 border border-border px-4 py-2 rounded-xl text-sm font-medium transition-all"
            >
              <LogIn className="w-4 h-4 text-primary" />
              Sign In
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-surface/50 border border-border px-3 py-1.5 rounded-2xl">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                {currentRole === 'gm' ? <Shield className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-secondary" />}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-white">
                  {currentRole === 'gm' ? 'Sylvia Thorne (GM)' : 'Adventurer Player'}
                </p>
                <p className="text-[10px] text-textSecondary capitalize">{currentRole} Account</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

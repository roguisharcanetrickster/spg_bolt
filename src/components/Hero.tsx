import React from 'react';
import { Search, Sparkles, Shield, Users, Calendar } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
  selectedSystem: string;
  setSelectedSystem: (system: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, selectedSystem, setSelectedSystem }) => {
  const systems = ['All Systems', 'D&D 5e', 'Pathfinder 2e', 'Cyberpunk Red', 'Call of Cthulhu'];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-background via-background to-surface/30 py-16 sm:py-24 border-b border-border">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border px-4 py-1.5 rounded-full text-xs font-semibold text-primary mb-6 shadow-glow">
          <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span>Find Your Next Legendary Campaign</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Play TTRPGs with{' '}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Professional Game Masters
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-textSecondary max-w-2xl mx-auto">
          Join live, online tabletop roleplaying games. Perfect for beginners and veterans alike. Safe, inclusive, and
          unforgettable.
        </p>

        <div className="mt-10 max-w-3xl mx-auto bg-surface border border-border p-2 rounded-2xl shadow-glow-lg flex flex-col sm:flex-row gap-2">
          <div className="flex-1 flex items-center gap-3 px-3 py-2">
            <Search className="w-5 h-5 text-textSecondary" />
            <input
              type="text"
              placeholder="Search adventures, GMs, or keywords..."
              onChange={(e) => onSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-white placeholder-textSecondary w-full text-sm"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto py-1 sm:py-0 px-2 items-center border-t sm:border-t-0 sm:border-l border-border">
            {systems.map((sys) => (
              <button
                key={sys}
                type="button"
                onClick={() => setSelectedSystem(sys)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${(sys === 'All Systems' && selectedSystem === '') || selectedSystem === sys
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-textSecondary hover:text-white hover:bg-surface'
                  }`}
              >
                {sys}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-surface/40 border border-border/60 p-6 rounded-2xl flex items-start gap-4 text-left">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">Verified Pro GMs</h3>
              <p className="text-xs text-textSecondary mt-1">Every GM is vetted for safety, quality, and storytelling excellence.</p>
            </div>
          </div>

          <div className="bg-surface/40 border border-border/60 p-6 rounded-2xl flex items-start gap-4 text-left">
            <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">Inclusive Communities</h3>
              <p className="text-xs text-textSecondary mt-1">Safety tools (X-Card, Lines/Veils) integrated into every single game.</p>
            </div>
          </div>

          <div className="bg-surface/40 border border-border/60 p-6 rounded-2xl flex items-start gap-4 text-left">
            <div className="p-3 rounded-xl bg-accent/10 text-accent">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white">Flexible Schedules</h3>
              <p className="text-xs text-textSecondary mt-1">One-shots, short campaigns, or epic multi-year sagas fitting your schedule.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

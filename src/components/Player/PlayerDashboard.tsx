import React from 'react';
import { Calendar, MessageSquare, ExternalLink, Sparkles, User, Clock } from 'lucide-react';
import { Booking } from '../../types';

interface PlayerDashboardProps {
  bookings: Booking[];
}

export const PlayerDashboard: React.FC<PlayerDashboardProps> = ({ bookings }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
          <User className="w-8 h-8 text-secondary" />
          My Player Dashboard
        </h1>
        <p className="text-sm text-textSecondary mt-1">View your upcoming campaigns, character sheets, and join links.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-surface border border-border p-12 rounded-3xl text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-white">No Adventures Booked Yet</h3>
          <p className="text-sm text-textSecondary mt-2 max-w-md mx-auto">
            The multiverse is waiting! Browse our curated list of professional Game Masters and book your first session.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-between shadow-glow">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-primary/10 border border-primary/20 text-primary text-xs font-bold px-2.5 py-1 rounded-lg">
                      Confirmed Seat
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-2">{booking.adventureTitle}</h3>
                  </div>
                </div>

                <div className="bg-background/60 border border-border/60 rounded-2xl p-4 space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-textSecondary">
                    <Calendar className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-semibold text-white">{booking.sessionDate}</p>
                      <p className="text-xs">{booking.sessionTime}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-textSecondary">
                    <Clock className="w-4 h-4 text-secondary" />
                    <div>
                      <p className="font-semibold text-white">Character Concept</p>
                      <p className="text-xs">
                        {booking.characterName} ({booking.characterClass})
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#5865F2]/90 text-white text-xs font-bold py-3 rounded-xl transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  Join Discord
                </a>
                <button
                  type="button"
                  onClick={() => alert('Virtual Tabletop link will be active 15 minutes before game time!')}
                  className="flex items-center justify-center gap-2 bg-surface border border-border hover:border-primary/50 text-white text-xs font-bold py-3 rounded-xl transition-all"
                >
                  <ExternalLink className="w-4 h-4 text-primary" />
                  Launch VTT
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

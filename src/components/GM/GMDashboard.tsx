import React, { useState } from 'react';
import { Plus, Calendar, Users, DollarSign, Shield, Trash2, CheckCircle } from 'lucide-react';
import { Adventure, Booking } from '../../types';
import { AdventureForm } from './AdventureForm';

interface GMDashboardProps {
  adventures: Adventure[];
  bookings: Booking[];
  onCreateAdventure: (adventure: Omit<Adventure, 'id' | 'gmId' | 'gmName' | 'gmAvatar' | 'spotsLeft' | 'sessions'>) => void;
  onDeleteAdventure: (id: string) => void;
}

export const GMDashboard: React.FC<GMDashboardProps> = ({ 
  adventures, 
  bookings, 
  onCreateAdventure, 
  onDeleteAdventure 
}) => {
  const [showForm, setShowForm] = useState(false);

  // Filter adventures belonging to this GM (Sylvia Thorne)
  const gmAdventures = adventures.filter(adv => adv.gmId === 'gm-2');
  
  // Filter bookings for this GM's adventures
  const gmBookings = bookings.filter(b => 
    gmAdventures.some(adv => adv.id === b.adventureId)
  );

  // Calculate stats
  const totalRevenue = gmBookings.reduce((sum, b) => sum + b.pricePaid, 0);
  const activePlayers = gmBookings.length;
  const totalGames = gmAdventures.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            Game Master Dashboard
          </h1>
          <p className="text-sm text-textSecondary mt-1">Manage your campaigns, schedules, and player bookings.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl flex items-center gap-2 shadow-glow transition-all"
        >
          <Plus className="w-5 h-5" />
          Create Adventure
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-surface border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-primary/10 text-primary">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-textSecondary">Total Revenue</p>
            <p className="text-2xl font-extrabold text-white mt-1">${totalRevenue}</p>
          </div>
        </div>

        <div className="bg-surface border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-secondary/10 text-secondary">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-textSecondary">Active Bookings</p>
            <p className="text-2xl font-extrabold text-white mt-1">{activePlayers} Players</p>
          </div>
        </div>

        <div className="bg-surface border border-border p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-accent/10 text-accent">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-textSecondary">Active Campaigns</p>
            <p className="text-2xl font-extrabold text-white mt-1">{totalGames} Listings</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Active Listings */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Your Active Listings
          </h2>

          {gmAdventures.length === 0 ? (
            <div className="bg-surface/40 border border-border/60 p-8 rounded-2xl text-center">
              <p className="text-textSecondary">You haven't created any adventures yet.</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 text-primary font-semibold hover:underline"
              >
                Create your first listing
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {gmAdventures.map((adv) => (
                <div key={adv.id} className="bg-surface border border-border rounded-2xl overflow-hidden flex flex-col justify-between">
                  <div className="relative h-36">
                    <img src={adv.image} alt={adv.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                    <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-md">
                      {adv.system}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-white text-base line-clamp-1">{adv.title}</h3>
                      <p className="text-xs text-textSecondary mt-1 line-clamp-2">{adv.shortDescription}</p>
                    </div>
                    <div className="border-t border-border/60 mt-4 pt-3 flex justify-between items-center">
                      <span className="text-sm font-bold text-primary">${adv.price} / seat</span>
                      <button
                        onClick={() => onDeleteAdventure(adv.id)}
                        className="p-2 rounded-lg bg-background border border-border text-error hover:bg-error/10 transition-colors"
                        title="Delete Listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recent Bookings */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-secondary" />
            Recent Bookings
          </h2>

          {gmBookings.length === 0 ? (
            <div className="bg-surface/40 border border-border/60 p-8 rounded-2xl text-center">
              <p className="text-textSecondary">No bookings yet. Share your listings to get players!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {gmBookings.map((booking) => (
                <div key={booking.id} className="bg-surface border border-border p-4 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-white text-sm">{booking.playerName}</p>
                      <p className="text-xs text-textSecondary">{booking.playerEmail}</p>
                    </div>
                    <span className="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Paid
                    </span>
                  </div>

                  <div className="bg-background p-2.5 rounded-xl text-xs space-y-1">
                    <p className="text-textSecondary">
                      Game: <span className="text-white font-semibold">{booking.adventureTitle}</span>
                    </p>
                    <p className="text-textSecondary">
                      Character: <span className="text-white font-semibold">{booking.characterName} ({booking.characterClass})</span>
                    </p>
                    <p className="text-textSecondary">
                      Session: <span className="text-white font-semibold">{booking.sessionDate} @ {booking.sessionTime}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Adventure Form Modal */}
      {showForm && (
        <AdventureForm 
          onClose={() => setShowForm(false)}
          onSave={(newAdv) => {
            onCreateAdventure(newAdv);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
};

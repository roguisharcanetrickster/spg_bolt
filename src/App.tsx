import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AdventureCard } from './components/AdventureCard';
import { AdventureDetail } from './components/AdventureDetail';
import { BookingModal } from './components/BookingModal';
import { GMDashboard } from './components/GM/GMDashboard';
import { PlayerDashboard } from './components/Player/PlayerDashboard';
import { mockAdventures as initialAdventures } from './mockData';
import { Adventure, Booking, UserRole } from './types';

export default function App() {
  const [role, setRole] = useState<UserRole>('guest');
  const [view, setView] = useState<string>('browse'); // 'browse' | 'detail' | 'gm-dashboard' | 'player-dashboard'
  const [adventures, setAdventures] = useState<Adventure[]>(() => {
    const saved = localStorage.getItem('sp_adventures');
    return saved ? JSON.parse(saved) : initialAdventures;
  });
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('sp_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedAdventure, setSelectedAdventure] = useState<Adventure | null>(null);
  const [bookingSessionId, setBookingSessionId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSystem, setSelectedSystem] = useState('');

  // Persist state
  useEffect(() => {
    localStorage.setItem('sp_adventures', JSON.stringify(adventures));
  }, [adventures]);

  useEffect(() => {
    localStorage.setItem('sp_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleSelectAdventure = (adventure: Adventure) => {
    setSelectedAdventure(adventure);
    setView('detail');
  };

  const handleBookSession = (_adventure: Adventure, sessionId: string) => {
    if (role === 'guest') {
      alert('Please switch to the "Player" role using the sandbox banner at the top to book a seat!');
      return;
    }
    setBookingSessionId(sessionId);
  };

  const handleConfirmBooking = (details: {
    playerName: string;
    playerEmail: string;
    characterName: string;
    characterClass: string;
  }) => {
    if (!selectedAdventure || !bookingSessionId) return;

    const session = selectedAdventure.sessions.find(s => s.id === bookingSessionId);
    if (!session) return;

    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      adventureId: selectedAdventure.id,
      adventureTitle: selectedAdventure.title,
      sessionId: bookingSessionId,
      sessionDate: session.date,
      sessionTime: session.time,
      playerName: details.playerName,
      playerEmail: details.playerEmail,
      characterName: details.characterName,
      characterClass: details.characterClass,
      pricePaid: selectedAdventure.price,
      status: 'confirmed',
      bookedAt: new Date().toISOString()
    };

    // Update bookings
    setBookings([newBooking, ...bookings]);

    // Update adventure spots
    setAdventures(prevAdventures => 
      prevAdventures.map(adv => {
        if (adv.id === selectedAdventure.id) {
          return {
            ...adv,
            spotsLeft: Math.max(0, adv.spotsLeft - 1),
            sessions: adv.sessions.map(sess => 
              sess.id === bookingSessionId 
                ? { ...sess, spotsLeft: Math.max(0, sess.spotsLeft - 1) }
                : sess
            )
          };
        }
        return adv;
      })
    );

    // Update selected adventure state to reflect changes
    setSelectedAdventure(prev => {
      if (!prev) return null;
      return {
        ...prev,
        spotsLeft: Math.max(0, prev.spotsLeft - 1),
        sessions: prev.sessions.map(sess => 
          sess.id === bookingSessionId 
            ? { ...sess, spotsLeft: Math.max(0, sess.spotsLeft - 1) }
            : sess
        )
      };
    });
  };

  const handleCreateAdventure = (newAdvData: Omit<Adventure, 'id' | 'gmId' | 'gmName' | 'gmAvatar' | 'spotsLeft' | 'sessions'>) => {
    const newAdventure: Adventure = {
      ...newAdvData,
      id: `adv-${Date.now()}`,
      gmId: 'gm-2', // Sylvia Thorne
      gmName: 'Sylvia Thorne',
      gmAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      spotsLeft: newAdvData.totalSpots,
      sessions: [
        {
          id: `sess-${Date.now()}-1`,
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: '19:00 EST',
          spotsLeft: newAdvData.totalSpots,
          totalSpots: newAdvData.totalSpots
        },
        {
          id: `sess-${Date.now()}-2`,
          date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: '19:00 EST',
          spotsLeft: newAdvData.totalSpots,
          totalSpots: newAdvData.totalSpots
        }
      ]
    };

    setAdventures([newAdventure, ...adventures]);
  };

  const handleDeleteAdventure = (id: string) => {
    if (confirm('Are you sure you want to delete this adventure listing?')) {
      setAdventures(adventures.filter(adv => adv.id !== id));
    }
  };

  // Filter adventures based on search and system
  const filteredAdventures = adventures.filter(adv => {
    const matchesSearch = adv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adv.system.toLowerCase().includes(searchQuery.toLowerCase()) ||
      adv.gmName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSystem = selectedSystem === '' || adv.system === selectedSystem;

    return matchesSearch && matchesSystem;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar 
        currentRole={role} 
        setRole={setRole} 
        currentView={view} 
        setView={setView} 
      />

      <main className="flex-1">
        {view === 'browse' && (
          <>
            <Hero 
              onSearch={setSearchQuery} 
              selectedSystem={selectedSystem} 
              setSelectedSystem={setSelectedSystem} 
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-extrabold text-white">Available Adventures</h2>
                  <p className="text-sm text-textSecondary mt-1">Explore live campaigns hosted by professional GMs.</p>
                </div>
              </div>

              {filteredAdventures.length === 0 ? (
                <div className="text-center py-12 bg-surface/30 border border-border rounded-3xl">
                  <p className="text-textSecondary">No adventures found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredAdventures.map((adventure) => (
                    <AdventureCard 
                      key={adventure.id} 
                      adventure={adventure} 
                      onSelect={handleSelectAdventure} 
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {view === 'detail' && selectedAdventure && (
          <AdventureDetail 
            adventure={selectedAdventure} 
            onBack={() => setView('browse')} 
            onBook={handleBookSession} 
          />
        )}

        {view === 'gm-dashboard' && (
          <GMDashboard 
            adventures={adventures} 
            bookings={bookings} 
            onCreateAdventure={handleCreateAdventure} 
            onDeleteAdventure={handleDeleteAdventure} 
          />
        )}

        {view === 'player-dashboard' && (
          <PlayerDashboard bookings={bookings} />
        )}
      </main>

      {/* Booking Modal */}
      {bookingSessionId && selectedAdventure && (
        <BookingModal 
          adventure={selectedAdventure} 
          sessionId={bookingSessionId} 
          onClose={() => setBookingSessionId(null)} 
          onConfirm={handleConfirmBooking} 
        />
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-surface/20 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-textSecondary">
          <p>© 2025 StartPlaying Clone. Built for professional Game Masters and passionate players.</p>
        </div>
      </footer>
    </div>
  );
}

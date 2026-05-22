import React, { useState } from 'react';
import { X, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { Adventure } from '../types';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  adventure: Adventure;
  sessionId: string;
  onClose: () => void;
  onConfirm: (bookingDetails: {
    playerName: string;
    playerEmail: string;
    characterName: string;
    characterClass: string;
  }) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ adventure, sessionId, onClose, onConfirm }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [playerName, setPlayerName] = useState('');
  const [playerEmail, setPlayerEmail] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [characterClass, setCharacterClass] = useState('Fighter');

  const session = adventure.sessions.find(s => s.id === sessionId);

  const handleNext = () => {
    if (step === 1 && (!playerName || !playerEmail)) {
      alert('Please fill in your name and email.');
      return;
    }
    setStep((prev) => (prev + 1) as any);
  };

  const handlePayment = () => {
    // Trigger confetti on successful booking
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#9E7FFF', '#38bdf8', '#f472b6']
    });

    onConfirm({
      playerName,
      playerEmail,
      characterName: characterName || 'To Be Decided',
      characterClass
    });
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
      <div className="bg-surface border border-border rounded-3xl w-full max-w-lg overflow-hidden shadow-glow-lg relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-background border border-border hover:text-primary transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Progress Bar */}
        <div className="h-1.5 bg-background w-full">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Step 1 of 3</span>
                <h3 className="text-2xl font-extrabold text-white mt-1">Player Information</h3>
                <p className="text-xs text-textSecondary mt-1">Let the GM know who is joining the table.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Your Name</label>
                  <input 
                    type="text" 
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g., Critical Role Fan"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={playerEmail}
                    onChange={(e) => setPlayerEmail(e.target.value)}
                    placeholder="e.g., player@tabletop.com"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                Continue to Character Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Step 2 of 3</span>
                <h3 className="text-2xl font-extrabold text-white mt-1">Character Concept</h3>
                <p className="text-xs text-textSecondary mt-1">Don't worry, you can change this later!</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Character Name (Optional)</label>
                  <input 
                    type="text" 
                    value={characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                    placeholder="e.g., Elidor Swiftwind"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Class / Archetype</label>
                  <select 
                    value={characterClass}
                    onChange={(e) => setCharacterClass(e.target.value)}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
                  >
                    <option value="Fighter">Fighter / Warrior</option>
                    <option value="Wizard">Wizard / Mage</option>
                    <option value="Rogue">Rogue / Thief</option>
                    <option value="Cleric">Cleric / Healer</option>
                    <option value="Bard">Bard / Storyteller</option>
                    <option value="Other">Other / Custom</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-background border border-border hover:bg-surface text-white font-bold py-3.5 rounded-xl transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handlePayment}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  Proceed to Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-success/10 border border-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Seat Reserved!</h3>
                <p className="text-sm text-textSecondary mt-2">
                  You are officially booked for <span className="text-white font-semibold">{adventure.title}</span>.
                </p>
              </div>

              <div className="bg-background border border-border p-4 rounded-2xl space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Session Date:</span>
                  <span className="font-semibold text-white">{session?.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Session Time:</span>
                  <span className="font-semibold text-white">{session?.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Character:</span>
                  <span className="font-semibold text-white">{characterName || 'TBD'} ({characterClass})</span>
                </div>
                <div className="border-t border-border/60 my-2 pt-2 flex justify-between font-bold text-primary">
                  <span>Total Paid:</span>
                  <span>${adventure.price}</span>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl flex gap-3 items-start">
                <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-textSecondary leading-relaxed">
                  An email confirmation with the Discord linkand virtual tabletop instructions has been sent to your email. Get ready for an epic adventure!
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl transition-all"
              >
                Awesome, Let's Play!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

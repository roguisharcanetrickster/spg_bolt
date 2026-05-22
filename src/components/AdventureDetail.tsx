import React, { useState } from 'react';
import { Users, Shield, BookOpen, Award, CheckCircle, ArrowLeft, Star, Heart, Share2 } from 'lucide-react';
import { Adventure } from '../types';

interface AdventureDetailProps {
  adventure: Adventure;
  onBack: () => void;
  onBook: (adventure: Adventure, sessionId: string) => void;
}

export const AdventureDetail: React.FC<AdventureDetailProps> = ({ adventure, onBack, onBook }) => {
  const [selectedSession, setSelectedSession] = useState<string>(adventure.sessions[0]?.id || '');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-textSecondary hover:text-white mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Adventures
      </button>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Hero Image & Title */}
          <div className="relative h-[350px] rounded-3xl overflow-hidden border border-border">
            <img 
              src={adventure.image} 
              alt={adventure.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-lg">
                {adventure.system}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 leading-tight">
                {adventure.title}
              </h1>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-surface border border-border p-5 rounded-2xl">
            <div className="text-center border-r border-border/60 last:border-none">
              <p className="text-xs text-textSecondary">Level Range</p>
              <p className="text-sm font-bold text-white mt-1">{adventure.levelRange}</p>
            </div>
            <div className="text-center sm:border-r border-border/60 last:border-none">
              <p className="text-xs text-textSecondary">Duration</p>
              <p className="text-sm font-bold text-white mt-1">{adventure.duration}</p>
            </div>
            <div className="text-center border-r border-border/60 last:border-none">
              <p className="text-xs text-textSecondary">Frequency</p>
              <p className="text-sm font-bold text-white mt-1">{adventure.frequency}</p>
            </div>
            <div className="text-center last:border-none">
              <p className="text-xs text-textSecondary">Price per Session</p>
              <p className="text-sm font-bold text-primary mt-1">${adventure.price}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              About This Adventure
            </h2>
            <div className="text-textSecondary text-sm leading-relaxed space-y-4 whitespace-pre-line">
              {adventure.description}
            </div>
          </div>

          {/* Safety Tools */}
          <div className="space-y-4 border-t border-border/60 pt-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-secondary" />
              Safety Tools & Inclusivity
            </h2>
            <p className="text-xs text-textSecondary">
              This Game Master is committed to providing a safe, welcoming, and inclusive space for all players. The following safety tools will be active:
            </p>
            <div className="flex flex-wrap gap-2">
              {adventure.safetyTools.map((tool) => (
                <span key={tool} className="bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold px-3 py-1.5 rounded-xl">
                  🛡️ {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-4 border-t border-border/60 pt-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              What You Need to Play
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {adventure.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-textSecondary">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Character Creation */}
          <div className="space-y-4 border-t border-border/60 pt-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Character Creation Guidelines
            </h2>
            <p className="text-sm text-textSecondary leading-relaxed bg-surface/40 border border-border/60 p-4 rounded-2xl">
              {adventure.characterCreation}
            </p>
          </div>
        </div>

        {/* Right Column: Booking Sidebar */}
        <div className="space-y-6">
          {/* Booking Card */}
          <div className="bg-surface border border-border rounded-3xl p-6 shadow-glow-lg sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-xs text-textSecondary">Price per seat</span>
                <p className="text-3xl font-extrabold text-white">${adventure.price}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2.5 rounded-xl bg-background border border-border hover:text-accent transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-2.5 rounded-xl bg-background border border-border hover:text-primary transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Session Selector */}
            <div className="space-y-3 mb-6">
              <label className="text-xs font-bold text-textSecondary uppercase tracking-wider">Select a Session</label>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {adventure.sessions.map((session) => (
                  <div 
                    key={session.id}
                    onClick={() => setSelectedSession(session.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex justify-between items-center ${
                      selectedSession === session.id 
                        ? 'bg-primary/10 border-primary shadow-glow' 
                        : 'bg-background border-border hover:border-border/80'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{session.date}</p>
                      <p className="text-xs text-textSecondary mt-0.5">{session.time}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                        session.spotsLeft <= 2 ? 'bg-error/10 text-error' : 'bg-success/10 text-success'
                      }`}>
                        {session.spotsLeft} seats left
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={() => onBook(adventure, selectedSession)}
              disabled={!selectedSession}
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold py-4 rounded-2xl shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed text-center block"
            >
              Book Your Seat Now
            </button>

            <p className="text-[11px] text-textSecondary text-center mt-3">
              Instant confirmation. Cancel up to 24 hours before for a full refund.
            </p>

            {/* GM Mini Bio */}
            <div className="border-t border-border/60 mt-6 pt-6">
              <div className="flex items-center gap-3 mb-3">
                <img 
                  src={adventure.gmAvatar} 
                  alt={adventure.gmName} 
                  className="w-12 h-12 rounded-full object-cover border border-border"
                />
                <div>
                  <p className="text-xs text-textSecondary">Your Game Master</p>
                  <p className="font-bold text-white text-sm">{adventure.gmName}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 text-warning fill-warning" />
                    <span className="text-xs font-bold text-white">4.9</span>
                    <span className="text-[10px] text-textSecondary">(142 reviews)</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-textSecondary line-clamp-3 leading-relaxed">
                Professional GM with over 10,000 hours of storytelling experience. Specializing in high-immersion campaigns.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

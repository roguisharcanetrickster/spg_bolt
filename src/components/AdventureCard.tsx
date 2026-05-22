import React from 'react';
import { Calendar, Users, ShieldCheck } from 'lucide-react';
import { Adventure } from '../types';

interface AdventureCardProps {
  adventure: Adventure;
  onSelect: (adventure: Adventure) => void;
}

export const AdventureCard: React.FC<AdventureCardProps> = ({ adventure, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(adventure)}
      className="group bg-surface border border-border hover:border-primary/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-glow flex flex-col h-full"
    >
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={adventure.image} 
          alt={adventure.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        
        {/* System Badge */}
        <span className="absolute top-3 left-3 bg-primary/90 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-md">
          {adventure.system}
        </span>

        {/* Price Badge */}
        <span className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-md text-white text-sm font-extrabold px-3 py-1 rounded-xl border border-border">
          ${adventure.price} <span className="text-xs font-normal text-textSecondary">/ seat</span>
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* GM Info */}
          <div className="flex items-center gap-2 mb-3">
            <img 
              src={adventure.gmAvatar} 
              alt={adventure.gmName} 
              className="w-6 h-6 rounded-full object-cover border border-border"
            />
            <span className="text-xs text-textSecondary font-medium hover:text-white transition-colors flex items-center gap-1">
              {adventure.gmName}
              <ShieldCheck className="w-3 h-3 text-secondary" />
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg text-white group-hover:text-primary transition-colors line-clamp-1">
            {adventure.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-textSecondary mt-2 line-clamp-2 leading-relaxed">
            {adventure.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {adventure.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[10px] bg-background border border-border text-textSecondary px-2 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Stats */}
        <div className="border-t border-border/60 mt-5 pt-4 flex items-center justify-between text-xs text-textSecondary">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary" />
            <span>{adventure.frequency}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-secondary" />
            <span>{adventure.spotsLeft} / {adventure.totalSpots} seats left</span>
          </div>
        </div>
      </div>
    </div>
  );
};

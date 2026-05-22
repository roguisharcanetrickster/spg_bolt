import React, { useState } from 'react';
import { X, Plus, Trash2, Sparkles } from 'lucide-react';
import { Adventure } from '../../types';

interface AdventureFormProps {
  onClose: () => void;
  onSave: (adventure: Omit<Adventure, 'id' | 'gmId' | 'gmName' | 'gmAvatar' | 'spotsLeft' | 'sessions'>) => void;
}

export const AdventureForm: React.FC<AdventureFormProps> = ({ onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [system, setSystem] = useState('D&D 5e');
  const [price, setPrice] = useState(25);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=1200&q=80');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [levelRange, setLevelRange] = useState('Levels 1-5');
  const [duration, setDuration] = useState('3-4 hours');
  const [frequency, setFrequency] = useState('Weekly Campaign');
  const [totalSpots, setTotalSpots] = useState(6);

  // Dynamic lists
  const [safetyTools, setSafetyTools] = useState<string[]>(['Session 0', 'X-Card', 'Lines and Veils']);
  const [newSafetyTool, setNewSafetyTool] = useState('');

  const [requirements, setRequirements] = useState<string[]>(['Discord (for voice)', 'A decent microphone']);
  const [newRequirement, setNewRequirement] = useState('');

  const [characterCreation, setCharacterCreation] = useState('We will build characters together during Session 0.');
  
  const [tags, setTags] = useState<string[]>(['Roleplay Heavy', 'Beginner Friendly']);
  const [newTag, setNewTag] = useState('');

  const handleAddSafetyTool = () => {
    if (newSafetyTool.trim()) {
      setSafetyTools([...safetyTools, newSafetyTool.trim()]);
      setNewSafetyTool('');
    }
  };

  const handleRemoveSafetyTool = (index: number) => {
    setSafetyTools(safetyTools.filter((_, i) => i !== index));
  };

  const handleAddRequirement = () => {
    if (newRequirement.trim()) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement('');
    }
  };

  const handleRemoveRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleAddTag = () => {
    if (newTag.trim()) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (index: number) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !shortDescription || !description) {
      alert('Please fill in all required fields.');
      return;
    }

    onSave({
      title,
      system,
      price,
      image,
      shortDescription,
      description,
      levelRange,
      duration,
      frequency,
      totalSpots,
      safetyTools,
      requirements,
      characterCreation,
      tags
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-surface border border-border rounded-3xl w-full max-w-3xl my-8 overflow-hidden shadow-glow-lg relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-border flex justify-between items-center bg-surface">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-extrabold text-white">Create New Adventure Listing</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-background border border-border hover:text-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Adventure Title *</label>
              <input 
                type="text" 
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Lost Mine of Phandelver"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Game System *</label>
              <select 
                value={system}
                onChange={(e) => setSystem(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              >
                <option value="D&D 5e">D&D 5e</option>
                <option value="Pathfinder 2e">Pathfinder 2e</option>
                <option value="Cyberpunk Red">Cyberpunk Red</option>
                <option value="Call of Cthulhu">Call of Cthulhu</option>
                <option value="Vampire: The Masquerade">Vampire: The Masquerade</option>
              </select>
            </div>
          </div>

          {/* Pricing & Seats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Price per Seat ($) *</label>
              <input 
                type="number" 
                required
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Max Players (Seats) *</label>
              <input 
                type="number" 
                required
                min="1"
                max="10"
                value={totalSpots}
                onChange={(e) => setTotalSpots(Number(e.target.value))}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Level Range</label>
              <input 
                type="text" 
                value={levelRange}
                onChange={(e) => setLevelRange(e.target.value)}
                placeholder="e.g., Levels 1-5"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Cover Image URL</label>
            <input 
              type="url" 
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Unsplash or direct image link"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
            />
          </div>

          {/* Descriptions */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Short Summary *</label>
              <input 
                type="text" 
                required
                maxLength={150}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="A brief, catchy hook for the adventure card (max 150 chars)"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Full Description *</label>
              <textarea 
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the setting, the tone, the stakes, and what makes this campaign special..."
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors resize-none"
              />
            </div>
          </div>

          {/* Logistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Session Duration</label>
              <input 
                type="text" 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 3-4 hours"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Frequency</label>
              <input 
                type="text" 
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="e.g., Weekly Campaign, One-Shot"
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          {/* Character Creation Guidelines */}
          <div>
            <label className="block text-xs font-bold text-textSecondary uppercase mb-2">Character Creation Guidelines</label>
            <textarea 
              rows={3}
              value={characterCreation}
              onChange={(e) => setCharacterCreation(e.target.value)}
              placeholder="How should players prepare their characters?"
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-white focus:border-primary outline-none transition-colors resize-none"
            />
          </div>

          {/* Dynamic Lists: Safety Tools */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-textSecondary uppercase">Safety Tools</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newSafetyTool}
                onChange={(e) => setNewSafetyTool(e.target.value)}
                placeholder="Add safety tool (e.g., X-Card)"
                className="flex-1 bg-background border border-border rounded-xl px-4 py-2 text-sm text-white focus:border-primary outline-none"
              />
              <button 
                type="button"
                onClick={handleAddSafetyTool}
                className="bg-primary hover:bg-primary/90 text-white px-4 rounded-xl flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {safetyTools.map((tool, idx) => (
                <span key={idx} className="bg-surface border border-border text-xs text-white px-3 py-1.5 rounded-xl flex items-center gap-2">
                  {tool}
                  <button type="button" onClick={() => handleRemoveSafetyTool(idx)} className="text-error hover:text-error/80">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Dynamic Lists: Requirements */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-textSecondary uppercase">Player Requirements</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                placeholder="Add requirement (e.g., Discord account)"
                className="flex-1 bg-background border border-border rounded-xl px-4 py-2 text-sm text-white focus:border-primary outline-none"
              />
              <button 
                type="button"
                onClick={handleAddRequirement}
                className="bg-primary hover:bg-primary/90 text-white px-4 rounded-xl flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {requirements.map((req, idx) => (
                <span key={idx} className="bg-surface border border-border text-xs text-white px-3 py-1.5 rounded-xl flex items-center gap-2">
                  {req}
                  <button type="button" onClick={() => handleRemoveRequirement(idx)} className="text-error hover:text-error/80">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Dynamic Lists: Tags */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-textSecondary uppercase">Tags / Genres</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add tag (e.g., Gothic Horror)"
                className="flex-1 bg-background border border-border rounded-xl px-4 py-2 text-sm text-white focus:border-primary outline-none"
              />
              <button 
                type="button"
                onClick={handleAddTag}
                className="bg-primary hover:bg-primary/90 text-white px-4 rounded-xl flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span key={idx} className="bg-surface border border-border text-xs text-white px-3 py-1.5 rounded-xl flex items-center gap-2">
                  {tag}
                  <button type="button" onClick={() => handleRemoveTag(idx)} className="text-error hover:text-error/80">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex gap-4 border-t border-border/60 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-background border border-border hover:bg-surface text-white font-bold py-3.5 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold py-3.5 rounded-xl shadow-glow transition-all"
            >
              Publish Adventure
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

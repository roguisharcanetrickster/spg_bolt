import { Adventure, GM } from './types';

export const mockGMs: GM[] = [
  {
    id: 'gm-1',
    name: 'Mercer "The Weaver" Vance',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    bio: 'Professional GM with over 10,000 hours of storytelling experience. Specializing in high-immersion campaigns, custom soundscapes, and deep character-driven narratives. I welcome players of all experience levels!',
    rating: 4.9,
    reviewsCount: 142,
    systems: ['D&D 5e', 'Pathfinder 2e', 'Cyberpunk Red'],
    yearsExperience: 8,
    verified: true,
    languages: ['English', 'Spanish']
  },
  {
    id: 'gm-2',
    name: 'Sylvia Thorne',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    bio: 'Gothic horror enthusiast and narrative designer. I love building tense, atmospheric worlds where your choices truly shape the cosmos. Safety and fun are my top priorities.',
    rating: 5.0,
    reviewsCount: 89,
    systems: ['Call of Cthulhu', 'D&D 5e', 'Vampire: The Masquerade'],
    yearsExperience: 6,
    verified: true,
    languages: ['English']
  }
];

export const mockAdventures: Adventure[] = [
  {
    id: 'cmpgeta34005gl204qk0uq257',
    title: 'Curse of Strahd: Gothic Horror Masterpiece',
    system: 'D&D 5e',
    gmId: 'gm-2',
    gmName: 'Sylvia Thorne',
    gmAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    shortDescription: 'Unravel the dark mysteries of Barovia and face the legendary vampire Count Strahd von Zarovich in this highly atmospheric, fully voiced campaign.',
    description: 'Under raging storm clouds, the vampire Count Strahd von Zarovich stands silhouetted against the ancient walls of Castle Ravenloft. Rumbling thunder beats against the castle spire. The wind’s howling increases as he turns his gaze down toward the village of Barovia.\n\nA lightning flash rips through the darkness, but Strahd is gone. Only the howling of the wind fills the midnight air. The master of Castle Ravenloft is having guests for dinner. And you are invited.\n\nThis is a premium, fully-voiced campaign featuring custom maps, ambient soundscapes, and a safe, inclusive environment for all players. We will explore the tragic history of Barovia, make difficult moral choices, and attempt to survive the ultimate gothic horror adventure.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=1200&q=80',
    levelRange: 'Levels 1-10',
    duration: '3-4 hours per session',
    frequency: 'Weekly Campaign',
    safetyTools: ['Lines and Veils', 'X-Card', 'Session 0', 'Open Door Policy'],
    requirements: ['Discord (for voice)', 'Roll20 (free account)', 'A decent microphone', 'A positive attitude!'],
    characterCreation: 'We will build characters together during Session 0. Point buy or standard array. All official Wizards of the Coast sourcebooks are allowed. Custom homebrew must be approved beforehand.',
    spotsLeft: 3,
    totalSpots: 6,
    tags: ['Gothic Horror', 'Roleplay Heavy', 'Tactical Combat', 'Beginner Friendly'],
    sessions: [
      { id: 'sess-1', date: '2025-06-15', time: '19:00 EST', spotsLeft: 3, totalSpots: 6 },
      { id: 'sess-2', date: '2025-06-22', time: '19:00 EST', spotsLeft: 5, totalSpots: 6 },
      { id: 'sess-3', date: '2025-06-29', time: '19:00 EST', spotsLeft: 6, totalSpots: 6 }
    ]
  },
  {
    id: 'adv-2',
    title: 'Cyberpunk Red: Neon Nights & Chrome Dreams',
    system: 'Cyberpunk Red',
    gmId: 'gm-1',
    gmName: 'Mercer "The Weaver" Vance',
    gmAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    shortDescription: 'A high-octane, action-packed heist in the neon-drenched streets of Night City. Grab your cyberdeck and load your smartgun.',
    description: 'The Megacorps rule the sky, but the streets belong to you. A mysterious client has offered you and your crew a life-changing payout for a simple data heist from an Arasaka research facility. But in Night City, nothing is ever simple.\n\nExpect high-stakes action, tactical combat, and a killer synthwave soundtrack. This is a fast-paced one-shot designed to introduce players to the brutal and beautiful world of Cyberpunk Red.',
    price: 30,
    image: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=1200&q=80',
    levelRange: 'Starting Characters',
    duration: '4 hours',
    frequency: 'One-Shot',
    safetyTools: ['X-Card', 'Lines and Veils', 'Stars & Wishes'],
    requirements: ['Discord', 'Foundry VTT (no account needed, I host)', 'Webcam optional but encouraged'],
    characterCreation: 'Pre-generated characters will be provided, or you can bring a starting character built using the standard Cyberpunk Red core rulebook.',
    spotsLeft: 4,
    totalSpots: 5,
    tags: ['Sci-Fi', 'Heist', 'Action', 'Rules-Light'],
    sessions: [
      { id: 'sess-4', date: '2025-06-18', time: '20:00 EST', spotsLeft: 4, totalSpots: 5 },
      { id: 'sess-5', date: '2025-06-25', time: '20:00 EST', spotsLeft: 5, totalSpots: 5 }
    ]
  },
  {
    id: 'adv-3',
    title: 'Pathfinder 2e: Abomination Vaults',
    system: 'Pathfinder 2e',
    gmId: 'gm-1',
    gmName: 'Mercer "The Weaver" Vance',
    gmAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    shortDescription: 'Delve into one of the greatest megadungeons ever written. Tactical combat, deadly traps, and ancient secrets await.',
    description: 'When the mysterious lighthouse called Gauntlight glows with eerie blue light, the people of Otari know trouble is brewing. Deep beneath the ruins, an ancient evil stirs. Will you brave the depths of the Abomination Vaults to save the town?\n\nThis campaign is perfect for players who love tactical combat, deep dungeon crawling, and the rich character customization of Pathfinder 2nd Edition.',
    price: 20,
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    levelRange: 'Levels 1-12',
    duration: '3.5 hours per session',
    frequency: 'Weekly Campaign',
    safetyTools: ['Session 0', 'Lines and Veils', 'X-Card'],
    requirements: ['Discord', 'Foundry VTT', 'Pathfinder 2e Core Rules knowledge (basic)'],
    characterCreation: 'Characters will be built using the Free Archetype rule. All official Paizo material is allowed.',
    spotsLeft: 2,
    totalSpots: 5,
    tags: ['Dungeon Crawl', 'Tactical', 'Fantasy', 'Campaign'],
    sessions: [
      { id: 'sess-6', date: '2025-06-16', time: '18:30 EST', spotsLeft: 2, totalSpots: 5 }
    ]
  }
];

export interface GM {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  systems: string[];
  yearsExperience: number;
  verified: boolean;
  languages: string[];
}

export interface Session {
  id: string;
  date: string;
  time: string;
  spotsLeft: number;
  totalSpots: number;
}

export interface Adventure {
  id: string;
  title: string;
  system: string;
  gmId: string;
  gmName: string;
  gmAvatar: string;
  description: string;
  shortDescription: string;
  price: number;
  image: string;
  levelRange: string;
  duration: string; // e.g., "3-4 hours"
  frequency: string; // e.g., "Weekly", "One-Shot"
  safetyTools: string[];
  requirements: string[];
  characterCreation: string;
  spotsLeft: number;
  totalSpots: number;
  sessions: Session[];
  tags: string[];
}

export interface Booking {
  id: string;
  adventureId: string;
  adventureTitle: string;
  sessionId: string;
  sessionDate: string;
  sessionTime: string;
  playerName: string;
  playerEmail: string;
  characterName: string;
  characterClass: string;
  pricePaid: number;
  status: 'confirmed' | 'cancelled';
  bookedAt: string;
}

export type UserRole = 'guest' | 'player' | 'gm';

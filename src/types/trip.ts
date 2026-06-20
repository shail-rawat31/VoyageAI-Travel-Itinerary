export type ActivityCategory =
  | 'Food'
  | 'Sightseeing'
  | 'Adventure'
  | 'Relaxation'
  | 'Nature'
  | 'Shopping'
  | 'Transportation'
  | 'Accommodation'
  | 'Nightlife'
  | 'Culture';

export interface Activity {
  id: string;
  title: string;
  category: ActivityCategory;
  startTime: string; // "HH:MM"
  endTime?: string;  // "HH:MM"
  estimatedCost: number;
  actualCost: number;
  notes?: string;
  location?: string;
  assignedTo?: string; // Simulates traveler assignment
  isFavorite?: boolean;
}

export interface DayPlan {
  id: string; // e.g. "day-1", "day-2"
  date: string; // YYYY-MM-DD
  activities: Activity[];
  notes?: string; // Per-day notes (markdown)
}

export interface Destination {
  id: string;
  city: string;
  country: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  imageUrl?: string;
  notes?: string;
}

export type PackingCategory = 'Clothing' | 'Documents' | 'Electronics' | 'Toiletries' | 'Other';

export interface PackingItem {
  id: string;
  name: string;
  category: PackingCategory;
  packed: boolean;
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  travelersCount: number;
  currency: string;
  budgetLimit: number;
  destinations: Destination[];
  days: DayPlan[];
  packingList: PackingItem[];
  coTravelers: string[];
}

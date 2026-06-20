import type { ActivityCategory } from '../types/trip';

export interface Suggestion {
  id: string;
  title: string;
  category: 'Attraction' | 'Restaurant' | 'Hidden Gem' | 'Experience';
  description: string;
  costEstimate: number;
  activityCategory: ActivityCategory;
  rating: number;
  location: string;
}

export const getAISuggestions = (destination: string): Suggestion[] => {
  const destLower = destination.toLowerCase();

  const tokyoSuggestions: Suggestion[] = [
    {
      id: 'sug-tok-1',
      title: 'Shibuya Sky Observatory',
      category: 'Attraction',
      description: 'Stunning 360-degree open-air views of Tokyo from 229m above Shibuya Crossing. Best at sunset.',
      costEstimate: 18,
      activityCategory: 'Sightseeing',
      rating: 4.9,
      location: 'Shibuya Scramble Square'
    },
    {
      id: 'sug-tok-2',
      title: 'Afuri Ramen (Harajuku)',
      category: 'Restaurant',
      description: 'Famous for its signature light Yuzu Shio Ramen and charcoal-grilled chashu pork.',
      costEstimate: 12,
      activityCategory: 'Food',
      rating: 4.7,
      location: 'Harajuku, Shibuya'
    },
    {
      id: 'sug-tok-3',
      title: 'Yanaka Ginza (Old Tokyo Walk)',
      category: 'Hidden Gem',
      description: 'A charming retro shopping street that preserves the nostalgic atmosphere of mid-20th-century Tokyo.',
      costEstimate: 0,
      activityCategory: 'Culture',
      rating: 4.6,
      location: 'Yanaka, Taito City'
    },
    {
      id: 'sug-tok-4',
      title: 'Traditional Tea Ceremony in Ueno',
      category: 'Experience',
      description: 'Learn the meticulous art of preparing, serving, and drinking matcha green tea from a master.',
      costEstimate: 35,
      activityCategory: 'Culture',
      rating: 4.8,
      location: 'Ueno Park, Taito City'
    },
    {
      id: 'sug-tok-5',
      title: 'Robot Restaurant / Cyber Bar Show',
      category: 'Experience',
      description: 'A wild, colorful, high-energy neon laser show with giant robots and traditional taiko drumming.',
      costEstimate: 75,
      activityCategory: 'Nightlife',
      rating: 4.4,
      location: 'Kabukicho, Shinjuku'
    },
    {
      id: 'sug-tok-6',
      title: 'Hike Mount Mitake',
      category: 'Hidden Gem',
      description: 'A serene mountain sanctuary inside Chichibu-Tama-Kai National Park with ancient Shinto shrines.',
      costEstimate: 15,
      activityCategory: 'Nature',
      rating: 4.7,
      location: 'Okutama, Western Tokyo'
    }
  ];

  const parisSuggestions: Suggestion[] = [
    {
      id: 'sug-par-1',
      title: 'Louvre Night Tour',
      category: 'Attraction',
      description: 'See the Louvre with fewer crowds and dramatic glass pyramid lighting during Wednesday/Friday late hours.',
      costEstimate: 22,
      activityCategory: 'Sightseeing',
      rating: 4.8,
      location: 'Rue de Rivoli'
    },
    {
      id: 'sug-par-2',
      title: 'Angelina Hot Chocolate',
      category: 'Restaurant',
      description: 'Taste the legendary L\'Africain hot chocolate in a gorgeous Belle Époque salon.',
      costEstimate: 15,
      activityCategory: 'Food',
      rating: 4.6,
      location: 'Rue de Rivoli'
    },
    {
      id: 'sug-par-3',
      title: 'Coulée Verte René-Dumont',
      category: 'Hidden Gem',
      description: 'An elevated linear park built on a defunct 19th-century railway line, offering peaceful garden strolls.',
      costEstimate: 0,
      activityCategory: 'Nature',
      rating: 4.5,
      location: '12th Arrondissement'
    },
    {
      id: 'sug-par-4',
      title: 'Macaron Baking Class at Le Cordon Bleu',
      category: 'Experience',
      description: 'Learn the delicate secrets of creating French macarons with a professional pastry chef.',
      costEstimate: 95,
      activityCategory: 'Culture',
      rating: 4.9,
      location: 'Quai André Citroën'
    },
    {
      id: 'sug-par-5',
      title: 'Sunset Seine River Cruise',
      category: 'Experience',
      description: 'Glide past the Eiffel Tower, Notre Dame, and Louvre as the city lights turn on.',
      costEstimate: 18,
      activityCategory: 'Relaxation',
      rating: 4.7,
      location: 'Bateaux-Mouches Dock'
    }
  ];

  const nySuggestions: Suggestion[] = [
    {
      id: 'sug-ny-1',
      title: 'Summit One Vanderbilt',
      category: 'Attraction',
      description: 'Multi-sensory art installation and mirrored observatory deck high above Midtown Manhattan.',
      costEstimate: 45,
      activityCategory: 'Sightseeing',
      rating: 4.8,
      location: '42nd St & Vanderbilt Ave'
    },
    {
      id: 'sug-ny-2',
      title: 'Joe\'s Pizza (Greenwich Village)',
      category: 'Restaurant',
      description: 'A classic, fast-paced NY institution serving the ultimate thin-crust foldover slices since 1975.',
      costEstimate: 4,
      activityCategory: 'Food',
      rating: 4.7,
      location: 'Carmine St, West Village'
    },
    {
      id: 'sug-ny-3',
      title: 'The Met Cloisters',
      category: 'Hidden Gem',
      description: 'A museum dedicated to medieval art set in reconstructed European abbeys in Fort Tryon Park.',
      costEstimate: 30,
      activityCategory: 'Culture',
      rating: 4.8,
      location: 'Washington Heights'
    },
    {
      id: 'sug-ny-4',
      title: 'Broadway Musical (TKTS Booth)',
      category: 'Experience',
      description: 'Snag half-priced same-day tickets to top Broadway shows and witness world-class theater.',
      costEstimate: 80,
      activityCategory: 'Nightlife',
      rating: 4.9,
      location: 'Times Square TKTS Booth'
    }
  ];

  const genericSuggestions: Suggestion[] = [
    {
      id: 'sug-gen-1',
      title: 'Historic Walking Tour',
      category: 'Attraction',
      description: 'Explore the oldest parts of the city with a certified local historian.',
      costEstimate: 20,
      activityCategory: 'Sightseeing',
      rating: 4.7,
      location: 'City Center'
    },
    {
      id: 'sug-gen-2',
      title: 'Top Rated Farm-to-Table Dinner',
      category: 'Restaurant',
      description: 'Savor regional specialties cooked with fresh, locally sourced organic ingredients.',
      costEstimate: 40,
      activityCategory: 'Food',
      rating: 4.8,
      location: 'Downtown Dining District'
    },
    {
      id: 'sug-gen-3',
      title: 'Hidden Botanical Garden',
      category: 'Hidden Gem',
      description: 'A quiet, secluded green oasis tucked away from tourist crowds.',
      costEstimate: 5,
      activityCategory: 'Nature',
      rating: 4.5,
      location: 'Suburbs / West Side'
    },
    {
      id: 'sug-gen-4',
      title: 'Local Craft Workshop',
      category: 'Experience',
      description: 'Create a unique souvenir guided by a local artisan in their active studio.',
      costEstimate: 30,
      activityCategory: 'Culture',
      rating: 4.6,
      location: 'Artisanal Quarter'
    }
  ];

  const baliSuggestions: Suggestion[] = [
    {
      id: 'sug-bali-1',
      title: 'Uluwatu Cliff Temple Sunset Dance',
      category: 'Attraction',
      description: 'Watch the dramatic traditional Kecak Fire Dance on a high cliff overlooking the Indian Ocean at sunset.',
      costEstimate: 10,
      activityCategory: 'Culture',
      rating: 4.9,
      location: 'Uluwatu, South Bali'
    },
    {
      id: 'sug-bali-2',
      title: 'Potato Head Beach Club Golden Hour',
      category: 'Experience',
      description: 'Lounge on daybeds by the infinity pool overlooking the Seminyak waves with refreshing tropical juices and music.',
      costEstimate: 30,
      activityCategory: 'Relaxation',
      rating: 4.8,
      location: 'Seminyak, Kuta'
    },
    {
      id: 'sug-bali-3',
      title: 'Tegalalang Rice Terraces Sunrise Stroll',
      category: 'Hidden Gem',
      description: 'Walk through the green terraced valleys of Tegalalang early in the morning before tourist buses arrive. Try the jungle swings!',
      costEstimate: 5,
      activityCategory: 'Nature',
      rating: 4.7,
      location: 'Tegalalang, Ubud'
    },
    {
      id: 'sug-bali-4',
      title: 'Snorkel with Manta Rays at Manta Bay',
      category: 'Experience',
      description: 'Hop on a traditional boat to Nusa Penida island and swim alongside giant, gentle ocean manta rays in deep turquoise water.',
      costEstimate: 35,
      activityCategory: 'Adventure',
      rating: 4.9,
      location: 'Nusa Penida Island'
    },
    {
      id: 'sug-bali-5',
      title: 'Warung Nia Balinese Cooking Class',
      category: 'Restaurant',
      description: 'Learn to mix Balinese spices (bumbu bali) and grill traditional sate lilit in a fun, open-air garden kitchen.',
      costEstimate: 28,
      activityCategory: 'Food',
      rating: 4.8,
      location: 'Kayu Aya St, Seminyak'
    },
    {
      id: 'sug-bali-6',
      title: 'Scuba Diving at the USS Liberty Shipwreck',
      category: 'Hidden Gem',
      description: 'Explore a historic WWII shipwreck covered in vibrant coral reef gardens just yards from a black sand beach.',
      costEstimate: 75,
      activityCategory: 'Adventure',
      rating: 4.9,
      location: 'Tulamben, East Bali'
    }
  ];

  if (destLower.includes('tokyo') || destLower.includes('japan')) {
    return tokyoSuggestions;
  } else if (destLower.includes('paris') || destLower.includes('france')) {
    return parisSuggestions;
  } else if (destLower.includes('york') || destLower.includes('nyc') || destLower.includes('ny ')) {
    return nySuggestions;
  } else if (destLower.includes('bali') || destLower.includes('indonesia') || destLower.includes('seminyak') || destLower.includes('ubud')) {
    return baliSuggestions;
  } else {
    return genericSuggestions;
  }
};

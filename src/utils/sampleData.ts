import type { Trip } from '../types/trip';

export const sampleTrip: Trip = {
  id: 'bali-resort-escape-2026',
  name: 'Bali Beach & Jungle Resort Escape',
  destination: 'Bali, Indonesia',
  startDate: '2026-10-10',
  endDate: '2026-10-15',
  travelersCount: 2,
  currency: '$',
  budgetLimit: 3500,
  destinations: [
    {
      id: 'dest-1',
      city: 'Seminyak',
      country: 'Indonesia',
      startDate: '2026-10-10',
      endDate: '2026-10-12',
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      notes: 'Luxury beachside resorts, surfing lessons, and vibrant ocean sunset beach clubs.'
    },
    {
      id: 'dest-2',
      city: 'Ubud',
      country: 'Indonesia',
      startDate: '2026-10-13',
      endDate: '2026-10-15',
      imageUrl: 'https://images.unsplash.com/photo-1537953773315-224a9e522850?auto=format&fit=crop&w=800&q=80',
      notes: 'Lush tropical rainforests, scenic rice terrace walks, jungle yoga, and organic culinary experiences.'
    }
  ],
  days: [
    {
      id: 'day-1',
      date: '2026-10-10',
      notes: '### Day 1: Ocean Breeze & Beach Sunsets\n* Check-in at the oceanfront Alila Seminyak Resort.\n* Lounging by the pool with fresh coconut water.\n* Golden hour cocktails at Potato Head Beach Club.',
      activities: [
        {
          id: 'act-1-1',
          title: 'Arrive at Ngurah Rai Airport & Private Transfer',
          category: 'Transportation',
          startTime: '09:00',
          endTime: '10:30',
          estimatedCost: 25,
          actualCost: 25,
          location: 'DPS International Terminal',
          assignedTo: 'Everyone',
          isFavorite: false
        },
        {
          id: 'act-1-2',
          title: 'Resort Check-in & Beachside Drinks',
          category: 'Accommodation',
          startTime: '12:00',
          endTime: '13:30',
          estimatedCost: 320,
          actualCost: 320,
          location: 'Alila Seminyak Resort',
          assignedTo: 'Sarah',
          notes: 'Drop luggage and enjoy ocean views'
        },
        {
          id: 'act-1-3',
          title: 'Sunset Cocktails at Potato Head Beach Club',
          category: 'Relaxation',
          startTime: '16:30',
          endTime: '19:30',
          estimatedCost: 60,
          actualCost: 55,
          location: 'Potato Head Seminyak',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-1-4',
          title: 'Seafood Dinner on Jimbaran Beach',
          category: 'Food',
          startTime: '20:00',
          endTime: '22:00',
          estimatedCost: 75,
          actualCost: 80,
          location: 'Jimbaran Bay Seaview Resto',
          assignedTo: 'Everyone'
        }
      ]
    },
    {
      id: 'day-2',
      date: '2026-10-11',
      notes: '### Day 2: Riding Waves & Spa Treatments\n* Beginner surf lesson on the soft waves of Seminyak.\n* Healthy lunch at Kynd Community.\n* Rejuvenating Balinese spa treatment.',
      activities: [
        {
          id: 'act-2-1',
          title: 'Private Beginner Surf Lesson',
          category: 'Adventure',
          startTime: '08:30',
          endTime: '10:30',
          estimatedCost: 40,
          actualCost: 40,
          location: 'Seminyak Beach Surf Shack',
          assignedTo: 'John',
          isFavorite: true
        },
        {
          id: 'act-2-2',
          title: 'Instagrammable Acai Bowls at Kynd Community',
          category: 'Food',
          startTime: '11:30',
          endTime: '13:00',
          estimatedCost: 25,
          actualCost: 28,
          location: 'Kynd Community Seminyak',
          assignedTo: 'Everyone',
          isFavorite: false
        },
        {
          id: 'act-2-3',
          title: 'Balinese Floral Bath & Massage treatment',
          category: 'Relaxation',
          startTime: '14:30',
          endTime: '16:30',
          estimatedCost: 80,
          actualCost: 80,
          location: 'Bodyworks Spa Bali',
          assignedTo: 'Sarah',
          isFavorite: true
        },
        {
          id: 'act-2-4',
          title: 'Boutique Shopping at Seminyak Square',
          category: 'Shopping',
          startTime: '17:30',
          endTime: '20:00',
          estimatedCost: 100,
          actualCost: 95,
          location: 'Seminyak Square',
          assignedTo: 'Sarah'
        }
      ]
    },
    {
      id: 'day-3',
      date: '2026-10-12',
      notes: '### Day 3: Heading Into the Jungle Canopy\n* Transfer from coastal Seminyak to lush Ubud.\n* Settle into a valley-hanging resort villa.\n* Walk with local guides through the Sacred Monkey Forest.',
      activities: [
        {
          id: 'act-3-1',
          title: 'Scenic Rainforest Transfer to Ubud',
          category: 'Transportation',
          startTime: '09:30',
          endTime: '11:00',
          estimatedCost: 35,
          actualCost: 35,
          location: 'Seminyak to Ubud Hotel',
          assignedTo: 'John'
        },
        {
          id: 'act-3-2',
          title: 'Resort Check-in & Infinity Pool Dip',
          category: 'Accommodation',
          startTime: '12:00',
          endTime: '13:30',
          estimatedCost: 450,
          actualCost: 450,
          location: 'Ubud Hanging Gardens Resort',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-3-3',
          title: 'Sacred Monkey Forest Sanctuary Tour',
          category: 'Nature',
          startTime: '14:30',
          endTime: '16:30',
          estimatedCost: 12,
          actualCost: 12,
          location: 'Padangtegal Monkey Forest',
          assignedTo: 'Sarah'
        },
        {
          id: 'act-3-4',
          title: 'Locally Sourced Fine Dining at Locavore',
          category: 'Food',
          startTime: '19:00',
          endTime: '22:00',
          estimatedCost: 240,
          actualCost: 250,
          location: 'Locavore Herbivore Ubud',
          assignedTo: 'Everyone',
          isFavorite: true
        }
      ]
    },
    {
      id: 'day-4',
      date: '2026-10-13',
      notes: '### Day 4: Rice Terraces & Traditional Kitchens\n* Morning yoga under a bamboo shala.\n* Hiking through the majestic Tegalalang Rice Terraces.\n* Hands-on Balinese cooking school.',
      activities: [
        {
          id: 'act-4-1',
          title: 'Morning Flow Vinyasa Yoga Session',
          category: 'Relaxation',
          startTime: '07:30',
          endTime: '09:00',
          estimatedCost: 15,
          actualCost: 15,
          location: 'The Yoga Barn Ubud',
          assignedTo: 'Sarah'
        },
        {
          id: 'act-4-2',
          title: 'Hike Tegalalang Rice Terraces & Jungle Swing',
          category: 'Nature',
          startTime: '10:00',
          endTime: '13:00',
          estimatedCost: 20,
          actualCost: 20,
          location: 'Tegalalang Valley Viewpoint',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-4-3',
          title: 'Traditional Balinese Organic Farm Cooking School',
          category: 'Culture',
          startTime: '13:30',
          endTime: '17:30',
          estimatedCost: 85,
          actualCost: 85,
          location: 'Ubud Organic Farm Culinary',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-4-4',
          title: 'Kecak Fire Dance Cultural Show',
          category: 'Culture',
          startTime: '19:00',
          endTime: '20:30',
          estimatedCost: 15,
          actualCost: 15,
          location: 'Ubud Palace Stage',
          assignedTo: 'John'
        }
      ]
    },
    {
      id: 'day-5',
      date: '2026-10-14',
      notes: '### Day 5: Manta Ray Snorkeling & Island Cliffs\n* High-speed boat crossing to Nusa Penida Island.\n* Snorkeling safari at Coral gardens and Manta Point.\n* Photo trek to the stunning Kelingking T-Rex Beach.',
      activities: [
        {
          id: 'act-5-1',
          title: 'Fast Boat Charter to Nusa Penida Island',
          category: 'Transportation',
          startTime: '07:30',
          endTime: '09:00',
          estimatedCost: 60,
          actualCost: 60,
          location: 'Sanur Harbor departure',
          assignedTo: 'John'
        },
        {
          id: 'act-5-2',
          title: 'Snorkel Safari with Giant Manta Rays',
          category: 'Adventure',
          startTime: '09:30',
          endTime: '12:30',
          estimatedCost: 130,
          actualCost: 130,
          location: 'Manta Point & Crystal Bay',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-5-3',
          title: 'Hike to Kelingking Secret Cliff',
          category: 'Sightseeing',
          startTime: '13:30',
          endTime: '16:00',
          estimatedCost: 10,
          actualCost: 10,
          location: 'Kelingking T-Rex Viewpoint',
          assignedTo: 'Everyone',
          isFavorite: true
        },
        {
          id: 'act-5-4',
          title: 'Return Fast Boat & Beachfront BBQ Dinner',
          category: 'Food',
          startTime: '17:00',
          endTime: '20:00',
          estimatedCost: 50,
          actualCost: 48,
          location: 'Sanur Beach BBQ',
          assignedTo: 'Everyone'
        }
      ]
    },
    {
      id: 'day-6',
      date: '2026-10-15',
      notes: '### Day 6: Tropical Farewell\n* Souvenir shopping for wood carvings and linens.\n* Final coconut refresh and airport departure.',
      activities: [
        {
          id: 'act-6-1',
          title: 'Resort Check-out & Luggage Packing',
          category: 'Relaxation',
          startTime: '09:00',
          endTime: '10:30',
          estimatedCost: 0,
          actualCost: 0,
          location: 'Resort Villa',
          assignedTo: 'Everyone'
        },
        {
          id: 'act-6-2',
          title: 'Souvenir Hunt at Ubud Traditional Art Market',
          category: 'Shopping',
          startTime: '11:00',
          endTime: '13:00',
          estimatedCost: 60,
          actualCost: 50,
          location: 'Ubud Art Market Center',
          assignedTo: 'Sarah'
        },
        {
          id: 'act-6-3',
          title: 'Airport Transfer & Flight Home',
          category: 'Transportation',
          startTime: '13:30',
          endTime: '15:30',
          estimatedCost: 30,
          actualCost: 30,
          location: 'DPS Departures terminal',
          assignedTo: 'Everyone'
        }
      ]
    }
  ],
  packingList: [
    { id: 'pack-1', name: 'Passports & Flight Confirmations', category: 'Documents', packed: true },
    { id: 'pack-2', name: 'Hotel & Villa Booking Vouchers', category: 'Documents', packed: true },
    { id: 'pack-3', name: 'Travel Medical Insurance PDF', category: 'Documents', packed: true },
    { id: 'pack-4', name: 'GoPro Waterproof Camera', category: 'Electronics', packed: true },
    { id: 'pack-5', name: 'USB Power Bank & Chargers', category: 'Electronics', packed: false },
    { id: 'pack-6', name: 'Universal Socket Adapter', category: 'Electronics', packed: true },
    { id: 'pack-7', name: 'Linen shirts & tropical shorts', category: 'Clothing', packed: true },
    { id: 'pack-8', name: 'Swimwear & Microfiber Beach Towel', category: 'Clothing', packed: true },
    { id: 'pack-9', name: 'Comfortable Hiking Sandals', category: 'Clothing', packed: false },
    { id: 'pack-10', name: 'Reef-Safe Organic Sunscreen', category: 'Toiletries', packed: false },
    { id: 'pack-11', name: 'Mosquito Repellent Spray (DEET-free)', category: 'Toiletries', packed: true }
  ],
  coTravelers: ['Sarah', 'John']
};

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Trip, Activity, DayPlan, Destination, PackingItem } from '../types/trip';
import { sampleTrip } from '../utils/sampleData';

interface TripState {
  trips: Trip[];
  activeTripId: string | null;
  
  // Actions
  addTrip: (trip: Omit<Trip, 'id' | 'destinations' | 'days' | 'packingList' | 'coTravelers'>) => void;
  deleteTrip: (id: string) => void;
  setActiveTripId: (id: string | null) => void;
  updateTrip: (id: string, updates: Partial<Trip>) => void;
  importTrip: (trip: Trip) => void;
  
  addDestination: (tripId: string, destination: Omit<Destination, 'id'>) => void;
  deleteDestination: (tripId: string, destinationId: string) => void;
  
  addActivity: (tripId: string, dayId: string, activity: Omit<Activity, 'id'>) => void;
  updateActivity: (tripId: string, dayId: string, activityId: string, updates: Partial<Activity>) => void;
  deleteActivity: (tripId: string, dayId: string, activityId: string) => void;
  reorderActivities: (tripId: string, dayId: string, activities: Activity[]) => void;
  moveActivity: (tripId: string, sourceDayId: string, destDayId: string, activityId: string, index: number) => void;
  
  updateDayNotes: (tripId: string, dayId: string, notes: string) => void;
  
  addPackingItem: (tripId: string, name: string, category: PackingItem['category']) => void;
  togglePackingItem: (tripId: string, itemId: string) => void;
  deletePackingItem: (tripId: string, itemId: string) => void;
  
  addCoTraveler: (tripId: string, name: string) => void;
  removeCoTraveler: (tripId: string, name: string) => void;
  
  loadSampleTrip: () => void;
  clearAllTrips: () => void;
}

const generateDays = (startDateStr: string, endDateStr: string): DayPlan[] => {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  const days: DayPlan[] = [];
  let current = new Date(start);
  
  let dayIndex = 1;
  while (current <= end) {
    const dateStr = current.toISOString().split('T')[0];
    days.push({
      id: `day-${dayIndex}-${Date.now() + Math.floor(Math.random() * 1000)}`,
      date: dateStr,
      activities: [],
      notes: `### Day ${dayIndex} Notes\nAdd notes, checklists, or links here...`
    });
    current.setDate(current.getDate() + 1);
    dayIndex++;
  }
  return days;
};

const syncTripDays = (existingDays: DayPlan[], newStart: string, newEnd: string): DayPlan[] => {
  const start = new Date(newStart);
  const end = new Date(newEnd);
  const days: DayPlan[] = [];
  let current = new Date(start);
  
  let dayIndex = 1;
  while (current <= end) {
    const dateStr = current.toISOString().split('T')[0];
    const existing = existingDays.find(d => d.date === dateStr);
    if (existing) {
      days.push({
        ...existing,
        id: existing.id
      });
    } else {
      days.push({
        id: `day-${dayIndex}-${Date.now() + Math.floor(Math.random() * 1000)}`,
        date: dateStr,
        activities: [],
        notes: `### Day ${dayIndex} Notes\nAdd notes, checklists, or links here...`
      });
    }
    current.setDate(current.getDate() + 1);
    dayIndex++;
  }
  return days;
};

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      trips: [sampleTrip], // Pre-populate with sample trip by default
      activeTripId: sampleTrip.id,
      
      addTrip: (tripData) => set((state) => {
        const days = generateDays(tripData.startDate, tripData.endDate);
        const newTrip: Trip = {
          ...tripData,
          id: `trip-${Date.now()}`,
          destinations: [],
          days,
          packingList: [
            { id: `pack-${Date.now()}-1`, name: 'Passport & Travel Documents', category: 'Documents', packed: false },
            { id: `pack-${Date.now()}-2`, name: 'Comfortable Shoes', category: 'Clothing', packed: false },
            { id: `pack-${Date.now()}-3`, name: 'Phone Charger', category: 'Electronics', packed: false }
          ],
          coTravelers: []
        };
        return {
          trips: [...state.trips, newTrip],
          activeTripId: newTrip.id
        };
      }),
      
      deleteTrip: (id) => set((state) => {
        const remaining = state.trips.filter((t) => t.id !== id);
        return {
          trips: remaining,
          activeTripId: state.activeTripId === id ? (remaining[0]?.id || null) : state.activeTripId
        };
      }),
      
      setActiveTripId: (id) => set({ activeTripId: id }),
      
      updateTrip: (id, updates) => set((state) => {
        const updatedTrips = state.trips.map((t) => {
          if (t.id === id) {
            let newDays = t.days;
            if (updates.startDate || updates.endDate) {
              const newStart = updates.startDate || t.startDate;
              const newEnd = updates.endDate || t.endDate;
              newDays = syncTripDays(t.days, newStart, newEnd);
            }
            return { ...t, ...updates, days: newDays };
          }
          return t;
        });
        return { trips: updatedTrips };
      }),

      importTrip: (trip) => set((state) => {
        const tripsFiltered = state.trips.filter((t) => t.id !== trip.id);
        return {
          trips: [...tripsFiltered, trip],
          activeTripId: trip.id
        };
      }),
      
      addDestination: (tripId, destData) => set((state) => {
        const newDest: Destination = {
          ...destData,
          id: `dest-${Date.now()}`
        };
        return {
          trips: state.trips.map((t) =>
            t.id === tripId ? { ...t, destinations: [...t.destinations, newDest] } : t
          )
        };
      }),
      
      deleteDestination: (tripId, destId) => set((state) => {
        return {
          trips: state.trips.map((t) =>
            t.id === tripId
              ? { ...t, destinations: t.destinations.filter((d) => d.id !== destId) }
              : t
          )
        };
      }),
      
      addActivity: (tripId, dayId, actData) => set((state) => {
        const newAct: Activity = {
          ...actData,
          id: `act-${Date.now()}-${Math.floor(Math.random() * 1000)}`
        };
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                days: t.days.map((d) => {
                  if (d.id === dayId) {
                    const unsorted = [...d.activities, newAct];
                    const sorted = unsorted.sort((a, b) => a.startTime.localeCompare(b.startTime));
                    return { ...d, activities: sorted };
                  }
                  return d;
                })
              };
            }
            return t;
          })
        };
      }),
      
      updateActivity: (tripId, dayId, actId, updates) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                days: t.days.map((d) => {
                  if (d.id === dayId) {
                    const updated = d.activities.map((a) =>
                      a.id === actId ? { ...a, ...updates } : a
                    );
                    if (updates.startTime) {
                      updated.sort((a, b) => a.startTime.localeCompare(b.startTime));
                    }
                    return { ...d, activities: updated };
                  }
                  return d;
                })
              };
            }
            return t;
          })
        };
      }),
      
      deleteActivity: (tripId, dayId, actId) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                days: t.days.map((d) =>
                  d.id === dayId
                    ? { ...d, activities: d.activities.filter((a) => a.id !== actId) }
                    : d
                )
              };
            }
            return t;
          })
        };
      }),
      
      reorderActivities: (tripId, dayId, activities) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                days: t.days.map((d) => (d.id === dayId ? { ...d, activities } : d))
              };
            }
            return t;
          })
        };
      }),
      
      moveActivity: (tripId, sourceDayId, destDayId, activityId, index) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              let activityToMove: Activity | undefined;
              
              const updatedDays = t.days.map((d) => {
                if (d.id === sourceDayId) {
                  activityToMove = d.activities.find((a) => a.id === activityId);
                  return {
                    ...d,
                    activities: d.activities.filter((a) => a.id !== activityId)
                  };
                }
                return d;
              });
              
              if (!activityToMove) return t;
              
              return {
                ...t,
                days: updatedDays.map((d) => {
                  if (d.id === destDayId) {
                    const newActivities = [...d.activities];
                    newActivities.splice(index, 0, activityToMove!);
                    return {
                      ...d,
                      activities: newActivities
                    };
                  }
                  return d;
                })
              };
            }
            return t;
          })
        };
      }),
      
      updateDayNotes: (tripId, dayId, notes) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                days: t.days.map((d) => (d.id === dayId ? { ...d, notes } : d))
              };
            }
            return t;
          })
        };
      }),
      
      addPackingItem: (tripId, name, category) => set((state) => {
        const newItem: PackingItem = {
          id: `pack-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          name,
          category,
          packed: false
        };
        return {
          trips: state.trips.map((t) =>
            t.id === tripId ? { ...t, packingList: [...t.packingList, newItem] } : t
          )
        };
      }),
      
      togglePackingItem: (tripId, itemId) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              return {
                ...t,
                packingList: t.packingList.map((pi) =>
                  pi.id === itemId ? { ...pi, packed: !pi.packed } : pi
                )
              };
            }
            return t;
          })
        };
      }),
      
      deletePackingItem: (tripId, itemId) => set((state) => {
        return {
          trips: state.trips.map((t) =>
            t.id === tripId
              ? { ...t, packingList: t.packingList.filter((pi) => pi.id !== itemId) }
              : t
          )
        };
      }),
      
      addCoTraveler: (tripId, name) => set((state) => {
        return {
          trips: state.trips.map((t) => {
            if (t.id === tripId) {
              if (t.coTravelers.includes(name)) return t;
              return { ...t, coTravelers: [...t.coTravelers, name] };
            }
            return t;
          })
        };
      }),
      
      removeCoTraveler: (tripId, name) => set((state) => {
        return {
          trips: state.trips.map((t) =>
            t.id === tripId
              ? { ...t, coTravelers: t.coTravelers.filter((n) => n !== name) }
              : t
          )
        };
      }),
      
      loadSampleTrip: () => set((state) => {
        const sampleFiltered = state.trips.filter((t) => t.id !== sampleTrip.id);
        return {
          trips: [...sampleFiltered, sampleTrip],
          activeTripId: sampleTrip.id
        };
      }),
      
      clearAllTrips: () => set({ trips: [], activeTripId: null })
    }),
    {
      name: 'voyageai-trips-storage'
    }
  )
);

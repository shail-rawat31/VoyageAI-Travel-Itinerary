import type { Trip } from '../types/trip';

export const exportTripToJSON = (trip: Trip) => {
  const dataStr = JSON.stringify(trip, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

  const exportFileDefaultName = `${trip.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-itinerary.json`;

  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importTripFromJSON = (file: File): Promise<Trip> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.id && parsed.name && Array.isArray(parsed.days)) {
          resolve(parsed as Trip);
        } else {
          reject(new Error('Invalid trip format: Missing required properties (id, name, days)'));
        }
      } catch (err) {
        reject(new Error('Failed to parse JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const triggerPrint = () => {
  window.print();
};

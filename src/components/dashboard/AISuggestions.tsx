import { useState } from 'react';
import { getAISuggestions } from '../../utils/mockAI';
import type { Suggestion } from '../../utils/mockAI';
import { useTripStore } from '../../store/useTripStore';
import { Sparkles, Plus, Star, MapPin, DollarSign, Calendar, ChevronDown } from 'lucide-react';

interface AISuggestionsProps {
  destination: string;
  tripId: string;
}

export default function AISuggestions({ destination, tripId }: AISuggestionsProps) {
  const suggestions = getAISuggestions(destination);
  const { trips, addActivity } = useTripStore();
  const trip = trips.find(t => t.id === tripId);
  
  // Track which suggestions have their day-picker dropdown open
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const handleAdd = (suggestion: Suggestion, dayId: string) => {
    addActivity(tripId, dayId, {
      title: suggestion.title,
      category: suggestion.activityCategory,
      startTime: '10:00', // Default start time
      endTime: '12:00',
      estimatedCost: suggestion.costEstimate,
      actualCost: 0, // estimate is locked in, actual will be logged later
      location: suggestion.location,
      notes: suggestion.description
    });
    
    // Close dropdown and show success feedback
    setOpenDropdownId(null);
    alert(`Added "${suggestion.title}" to your itinerary!`);
  };

  const getCategoryColor = (cat: Suggestion['category']) => {
    switch (cat) {
      case 'Attraction': return 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400';
      case 'Restaurant': return 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400';
      case 'Hidden Gem': return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400';
      case 'Experience': return 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400';
    }
  };

  return (
    <div className="glass-panel p-5 rounded-3xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-violet-500/10 text-violet-500">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">AI Travel Suggestions</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Curated specifically for your destination</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1 no-scrollbar">
        {suggestions.map((sug) => (
          <div 
            key={sug.id} 
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/60 shadow-sm hover:border-slate-350 dark:hover:border-slate-750 transition-all flex flex-col md:flex-row md:items-start justify-between relative group"
          >
            <div className="space-y-2 flex-1 pr-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getCategoryColor(sug.category)}`}>
                  {sug.category}
                </span>
                
                <span className="flex items-center text-[10px] text-amber-500 font-bold bg-amber-50/50 dark:bg-amber-950/30 px-1.5 py-0.5 rounded-md">
                  <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                  {sug.rating}
                </span>
              </div>

              <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {sug.title}
              </h5>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                {sug.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500 dark:text-slate-450 text-[10px] font-semibold pt-1">
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  {sug.location}
                </span>
                <span className="flex items-center">
                  <DollarSign className="w-3.5 h-3.5 mr-0.5 text-slate-400" />
                  Est. {sug.costEstimate === 0 ? 'Free' : `${trip?.currency || '$'}${sug.costEstimate}`}
                </span>
              </div>
            </div>

            {/* Quick Add Button & Dropdown */}
            <div className="relative mt-3 md:mt-0 md:self-center">
              <button
                onClick={() => setOpenDropdownId(openDropdownId === sug.id ? null : sug.id)}
                className="w-full md:w-auto flex items-center justify-center px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850 text-xs font-bold transition-all shadow-sm cursor-pointer group-hover:border-indigo-200 dark:group-hover:border-indigo-900"
              >
                <Plus className="w-3.5 h-3.5 mr-1 text-indigo-500" /> Add to Trip
                <ChevronDown className="w-3 h-3 ml-1 text-slate-400 group-hover:text-indigo-500" />
              </button>

              {/* Day Selection Dropdown */}
              {openDropdownId === sug.id && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl shadow-xl z-20 py-2 animate-scale-up">
                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 py-1 border-b border-slate-100 dark:border-slate-800 mb-1">
                    Select Trip Day
                  </p>
                  
                  {trip && trip.days.length > 0 ? (
                    trip.days.map((day, idx) => (
                      <button
                        key={day.id}
                        onClick={() => handleAdd(sug, day.id)}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-slate-950 transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-2 text-indigo-500" />
                          Day {idx + 1}
                        </span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">{day.date}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-xs text-slate-400">No days generated yet</div>
                  )}
                </div>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

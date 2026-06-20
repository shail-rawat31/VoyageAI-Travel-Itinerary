import React, { useRef } from 'react';
import { useTripStore } from '../../store/useTripStore';
import { useOfflineStatus } from '../../hooks/useOfflineStatus';
import ThemeToggle from '../common/ThemeToggle';
import { exportTripToJSON, importTripFromJSON, triggerPrint } from '../../utils/exportUtils';
import { 
  Palmtree, 
  Plus, 
  FileDown, 
  FileUp, 
  Printer, 
  WifiOff, 
  RefreshCw, 
  Trash2,
  FolderOpen
} from 'lucide-react';

interface HeaderProps {
  onCreateTripClick: () => void;
}

export default function Header({ onCreateTripClick }: HeaderProps) {
  const { trips, activeTripId, setActiveTripId, importTrip, loadSampleTrip, clearAllTrips } = useTripStore();
  const isOffline = useOfflineStatus();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeTrip = trips.find(t => t.id === activeTripId);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importTripFromJSON(file);
      importTrip(imported);
      alert('Trip imported successfully!');
    } catch (error) {
      alert((error as Error).message);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleExportJSON = () => {
    if (activeTrip) {
      exportTripToJSON(activeTrip);
    } else {
      alert('No active trip to export.');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/50 dark:border-slate-800/50 glass-panel no-print">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        
        {/* Logo and Offline Status */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-travel shadow-md shadow-indigo-500/20 text-white">
            <Palmtree className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-travel bg-clip-text text-transparent">
              VoyageAI
            </h1>
            {isOffline && (
              <span className="flex items-center text-[10px] text-rose-500 font-semibold uppercase tracking-wider">
                <WifiOff className="w-3 h-3 mr-1" /> Offline Mode
              </span>
            )}
          </div>
        </div>

        {/* Action Center */}
        <div className="flex items-center space-x-2 md:space-x-4">
          
          {/* Trip Switcher / Selector */}
          {trips.length > 0 ? (
            <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 px-2 py-1">
              <FolderOpen className="w-4 h-4 text-slate-500 dark:text-slate-400 mr-2 ml-1 hidden sm:inline" />
              <select
                value={activeTripId || ''}
                onChange={(e) => setActiveTripId(e.target.value || null)}
                className="bg-transparent text-sm font-medium text-slate-700 dark:text-slate-300 pr-8 pl-1 py-1 rounded-lg focus:outline-none cursor-pointer appearance-none"
                aria-label="Switch active trip"
              >
                {trips.map(trip => (
                  <option key={trip.id} value={trip.id} className="dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                    {trip.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 flex items-center text-slate-500 dark:text-slate-400">
                <Plus className="w-3.5 h-3.5 rotate-45" /> {/* simple down chevron placeholder or rotate plus */}
              </div>
            </div>
          ) : (
            <button
              onClick={loadSampleTrip}
              className="flex items-center px-3 py-2 text-xs font-semibold rounded-xl text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:text-indigo-400 dark:bg-indigo-950/50 dark:hover:bg-indigo-950 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1" /> Load Sample
            </button>
          )}

          {/* Import/Export Buttons (Visible on tablet/desktop) */}
          <div className="hidden md:flex items-center space-x-2 border-l border-slate-200 dark:border-slate-800 pl-4">
            
            <button
              onClick={onCreateTripClick}
              className="flex items-center px-3 py-2 text-xs font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer shadow-indigo-600/10"
              title="Create new itinerary"
            >
              <Plus className="w-4 h-4 mr-1" /> New Trip
            </button>

            <button
              onClick={handleExportJSON}
              disabled={!activeTrip}
              className="flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-50 transition-colors cursor-pointer"
              title="Export Itinerary (JSON)"
            >
              <FileDown className="w-4 h-4" />
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer"
              title="Import Itinerary (JSON)"
            >
              <FileUp className="w-4 h-4" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />

            <button
              onClick={triggerPrint}
              disabled={!activeTrip}
              className="flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-50 transition-colors cursor-pointer"
              title="Print Itinerary / Export to PDF"
            >
              <Printer className="w-4 h-4" />
            </button>

            {trips.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete all itineraries? This action cannot be undone.')) {
                    clearAllTrips();
                  }
                }}
                className="flex items-center justify-center p-2 rounded-xl border border-rose-100 dark:border-rose-950 bg-rose-50/50 dark:bg-rose-950/20 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-400 transition-colors cursor-pointer"
                title="Clear all trips"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

          </div>

          {/* Theme Toggle */}
          <ThemeToggle />
          
        </div>
      </div>
    </header>
  );
}

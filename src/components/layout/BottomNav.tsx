import { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CalendarRange, 
  DollarSign, 
  CheckSquare, 
  Menu, 
  MapPin, 
  FileText, 
  Calendar,
  X,
  Plus,
  FileDown,
  FileUp,
  Printer
} from 'lucide-react';
import { useTripStore } from '../../store/useTripStore';
import { exportTripToJSON, importTripFromJSON, triggerPrint } from '../../utils/exportUtils';
import type { ActiveTab } from './Sidebar';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onCreateTripClick: () => void;
}

export default function BottomNav({ activeTab, setActiveTab, onCreateTripClick }: BottomNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { trips, activeTripId, importTrip } = useTripStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeTrip = trips.find(t => t.id === activeTripId);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importTripFromJSON(file);
      importTrip(imported);
      alert('Trip imported successfully!');
      setIsMenuOpen(false);
    } catch (error) {
      alert((error as Error).message);
    }
  };

  const handleExportJSON = () => {
    if (activeTrip) {
      exportTripToJSON(activeTrip);
      setIsMenuOpen(false);
    } else {
      alert('No active trip to export.');
    }
  };

  // Close menu on click outside
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  const mainTabs = [
    { id: 'dashboard', name: 'Resort 🌴', icon: LayoutDashboard },
    { id: 'timeline', name: 'Schedule 📅', icon: CalendarRange },
    { id: 'budget', name: 'Expenses 💰', icon: DollarSign },
    { id: 'packing', name: 'Packer 🧳', icon: CheckSquare },
  ] as const;

  const extraTabs = [
    { id: 'destinations', name: 'Island Stops 🗺️', icon: MapPin },
    { id: 'notes', name: 'Vacation Journal 📓', icon: FileText },
    { id: 'calendar', name: 'Holiday Calendar 🗓️', icon: Calendar },
  ] as const;

  return (
    <>
      {/* Primary Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 h-16 border-t border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-lg flex items-center justify-around px-2 md:hidden z-30 no-print">
        {mainTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id && !isMenuOpen;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMenuOpen(false);
              }}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-150 cursor-pointer ${
                isActive ? 'text-indigo-600 dark:text-indigo-400 font-bold scale-105' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{tab.name}</span>
            </button>
          );
        })}

        <button
          onClick={() => setIsMenuOpen(prev => !prev)}
          className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-150 cursor-pointer ${
            isMenuOpen ? 'text-indigo-600 dark:text-indigo-400 font-bold scale-105' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">More</span>
        </button>
      </div>

      {/* Slide-up Bottom Drawer Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 no-print">
          <div
            ref={menuRef}
            className="fixed bottom-16 left-0 right-0 glass-panel-heavy rounded-t-3xl border-t border-slate-200/50 dark:border-slate-800/50 p-6 flex flex-col space-y-6 animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">More Options</h3>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid of extra navigation links */}
            <div className="grid grid-cols-3 gap-3">
              {extraTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-400 font-semibold shadow-sm'
                        : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1.5" />
                    <span className="text-xs text-center">{tab.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Actions (Create / Print / Import / Export) */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Quick Actions
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onCreateTripClick();
                  }}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-sm hover:bg-indigo-700 cursor-pointer"
                >
                  <Plus className="w-4 h-4 mr-1.5" /> New Trip
                </button>

                <button
                  onClick={triggerPrint}
                  disabled={!activeTrip}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-850 text-slate-600 dark:text-slate-350 font-semibold text-xs disabled:opacity-50 cursor-pointer"
                >
                  <Printer className="w-4 h-4 mr-1.5" /> Print Itinerary
                </button>

                <button
                  onClick={handleExportJSON}
                  disabled={!activeTrip}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-850 text-slate-600 dark:text-slate-350 font-semibold text-xs disabled:opacity-50 cursor-pointer"
                >
                  <FileDown className="w-4 h-4 mr-1.5" /> Export JSON
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-850 text-slate-600 dark:text-slate-350 font-semibold text-xs cursor-pointer"
                >
                  <FileUp className="w-4 h-4 mr-1.5" /> Import JSON
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".json"
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

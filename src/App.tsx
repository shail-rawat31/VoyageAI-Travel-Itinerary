import { useState } from 'react';
import { useTripStore } from './store/useTripStore';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import type { ActiveTab } from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import CreateTripModal from './components/layout/CreateTripModal';
import KPICards from './components/dashboard/KPICards';
import WeatherCard from './components/dashboard/WeatherCard';
import MockMap from './components/dashboard/MockMap';
import AISuggestions from './components/dashboard/AISuggestions';
import TimelineBoard from './components/timeline/TimelineBoard';
import BudgetOverview from './components/budget/BudgetOverview';
import AnalyticsCharts from './components/budget/AnalyticsCharts';
import DestinationGallery from './components/destination/DestinationGallery';
import PackingList from './components/checklist/PackingList';
import NotesEditor from './components/notes/NotesEditor';
import TravelCalendar from './components/calendar/TravelCalendar';
import { Compass, Sparkles, FolderPlus, RefreshCcw } from 'lucide-react';

export default function App() {
  const { trips, activeTripId, loadSampleTrip } = useTripStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const activeTrip = trips.find((t) => t.id === activeTripId);

  // Dynamic greeting based on current hour
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Aloha! Good Morning, Traveler 🌴';
    if (hour < 18) return 'Sunny Greetings! Good Afternoon, Explorer ☀️';
    return 'Sunset Vibes! Good Evening, Adventurer 🌅';
  };

  // Render view panels depending on selected active tab
  const renderTabContent = () => {
    if (!activeTrip) return null;

    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Travel Hero Section */}
            <div className="relative h-48 sm:h-60 rounded-3xl overflow-hidden shadow-md group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-indigo-950/45 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-8 space-y-2 z-10 text-white">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-amber-300">
                    Your Tropical Vacation Escape 🏖️
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black tracking-tight">{getGreeting()}</h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md font-medium">
                  Currently enjoying: <span className="text-amber-400 font-bold">{activeTrip.name}</span> in {activeTrip.destination}.
                </p>
              </div>
            </div>

            {/* KPI statistics dashboard cards */}
            <KPICards trip={activeTrip} />

            {/* Weather forecast & Map columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <WeatherCard destination={activeTrip.destination} />
              <MockMap trip={activeTrip} />
            </div>

            {/* AI Travel suggestions board */}
            <AISuggestions destination={activeTrip.destination} tripId={activeTrip.id} />
          </div>
        );
      case 'timeline':
        return <TimelineBoard trip={activeTrip} />;
      case 'budget':
        return (
          <div className="space-y-6 animate-fade-in text-left">
            <BudgetOverview trip={activeTrip} />
            <AnalyticsCharts trip={activeTrip} />
          </div>
        );
      case 'destinations':
        return <DestinationGallery trip={activeTrip} />;
      case 'packing':
        return <PackingList trip={activeTrip} />;
      case 'notes':
        return <NotesEditor trip={activeTrip} />;
      case 'calendar':
        return <TravelCalendar trip={activeTrip} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50 dark:bg-slate-950 select-none">
      
      {/* Header global menu */}
      <Header onCreateTripClick={() => setIsCreateModalOpen(true)} />

      {/* Main Content Layout */}
      {trips.length > 0 && activeTrip ? (
        <div className="flex flex-1">
          {/* Desktop Left Sidebar navigation */}
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Main scrollable body wrapper */}
          <main className="flex-1 p-4 md:p-6 overflow-y-auto max-w-7xl mx-auto w-full pb-20 md:pb-6">
            {renderTabContent()}
          </main>
        </div>
      ) : (
        /* Gorgeous Landing / Empty state layout */
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-travel shadow-xl text-white animate-bounce-slow">
            <Compass className="w-10 h-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-black tracking-tight text-slate-800 dark:text-white">
              Create Your Next Journey
            </h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              VoyageAI is a premium flight, hotel, and activity itinerary builder. Group multiple stops, schedule days via drag-and-drop, and track expense utilization in real time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full pt-4">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all cursor-pointer hover:scale-102"
            >
              <FolderPlus className="w-4.5 h-4.5 mr-2" /> Start a New Trip
            </button>
            <button
              onClick={loadSampleTrip}
              className="w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-850 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-350 font-bold text-sm shadow-sm transition-all cursor-pointer hover:scale-102"
            >
              <RefreshCcw className="w-4.5 h-4.5 mr-2 text-indigo-500" /> Explore Demo Trip
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom navigation menu */}
      <BottomNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onCreateTripClick={() => setIsCreateModalOpen(true)} 
      />

      {/* Create Trip Wizard Modal */}
      <CreateTripModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />

    </div>
  );
}

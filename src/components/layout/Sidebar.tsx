import { 
  LayoutDashboard, 
  CalendarRange, 
  DollarSign, 
  MapPin, 
  CheckSquare, 
  FileText, 
  Calendar,
  Users,
  Compass
} from 'lucide-react';
import { useTripStore } from '../../store/useTripStore';

export type ActiveTab = 'dashboard' | 'timeline' | 'budget' | 'destinations' | 'packing' | 'notes' | 'calendar';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { trips, activeTripId } = useTripStore();
  const activeTrip = trips.find(t => t.id === activeTripId);

  const menuItems = [
    { id: 'dashboard', name: 'Resort Dashboard 🌴', icon: LayoutDashboard },
    { id: 'timeline', name: 'Escape Schedule 📅', icon: CalendarRange },
    { id: 'budget', name: 'Expense Journal 💰', icon: DollarSign },
    { id: 'destinations', name: 'Island Stops 🗺️', icon: MapPin },
    { id: 'packing', name: 'Suitcase Packer 🧳', icon: CheckSquare },
    { id: 'notes', name: 'Vacation Journal 📓', icon: FileText },
    { id: 'calendar', name: 'Holiday Calendar 🗓️', icon: Calendar },
  ] as const;

  return (
    <aside className="w-64 border-r border-slate-200/50 dark:border-slate-800/50 flex-col justify-between hidden md:flex h-[calc(100vh-4rem)] bg-white/40 dark:bg-slate-950/40 backdrop-blur-md no-print">
      
      {/* Navigation Menu Links */}
      <div className="px-4 py-6 space-y-1.5">
        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 mb-3">
          Trip Planner
        </p>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 group cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 dark:bg-indigo-600 dark:shadow-indigo-600/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 mr-3 transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                }`} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Trip Info Box */}
      {activeTrip && (
        <div className="p-4 m-4 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm shadow-sm space-y-3">
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-indigo-500 animate-spin-slow" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Trip</span>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-1">{activeTrip.name}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{activeTrip.destination}</p>
          </div>
          
          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center">
              <Users className="w-3.5 h-3.5 mr-1 text-slate-400" /> 
              {activeTrip.travelersCount} traveler{activeTrip.travelersCount > 1 ? 's' : ''}
            </span>
            <span>
              {activeTrip.currency}{activeTrip.budgetLimit} budget
            </span>
          </div>
        </div>
      )}

    </aside>
  );
}

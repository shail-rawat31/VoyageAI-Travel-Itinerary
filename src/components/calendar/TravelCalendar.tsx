import { useState, useEffect } from 'react';
import type { Trip, DayPlan } from '../../types/trip';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

interface TravelCalendarProps {
  trip: Trip;
}

export default function TravelCalendar({ trip }: TravelCalendarProps) {
  const [currentDate, setCurrentDate] = useState(() => {
    // Start calendar view in the month of the trip's start date
    if (trip.startDate) {
      return new Date(trip.startDate);
    }
    return new Date();
  });

  // Keep calendar centered if trip changes
  useEffect(() => {
    if (trip.startDate) {
      setCurrentDate(new Date(trip.startDate));
    }
  }, [trip]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  // Generate calendar days
  const calendarCells = [];
  // 1. Padding days
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(null);
  }
  // 2. Real days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push(i);
  }

  // Format single digit date to YYYY-MM-DD
  const formatDateString = (dayNum: number) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(dayNum).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const isDateInTrip = (dateStr: string) => {
    return dateStr >= trip.startDate && dateStr <= trip.endDate;
  };

  const getDayPlan = (dateStr: string): DayPlan | undefined => {
    return trip.days.find(d => d.date === dateStr);
  };

  // State for showing popover lists of events on clicked days (mobile friendly)
  const [selectedDayEvents, setSelectedDayEvents] = useState<{ date: string; plan: DayPlan } | null>(null);

  const handleCellClick = (dayNum: number | null) => {
    if (!dayNum) return;
    const dateStr = formatDateString(dayNum);
    const plan = getDayPlan(dateStr);
    if (plan && plan.activities.length > 0) {
      setSelectedDayEvents({ date: dateStr, plan });
    } else {
      setSelectedDayEvents(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Calendar Header */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center justify-between no-print">
        <div className="flex items-center space-x-2">
          <CalendarIcon className="w-5 h-5 text-indigo-500" />
          <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">
            {monthName} {year}
          </h4>
        </div>
        
        <div className="flex items-center space-x-1">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-850 cursor-pointer"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-850 cursor-pointer"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Grid Calendar (col-span-2) */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm lg:col-span-2">
          {/* Week Days Header */}
          <div className="grid grid-cols-7 gap-1 text-center font-bold text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-7 gap-1.5 min-h-[300px]">
            {calendarCells.map((dayNum, cellIdx) => {
              if (dayNum === null) {
                return <div key={`empty-${cellIdx}`} className="bg-transparent" />;
              }

              const dateStr = formatDateString(dayNum);
              const tripActive = isDateInTrip(dateStr);
              const dayPlan = getDayPlan(dateStr);
              const activitiesCount = dayPlan?.activities.length || 0;
              const hasEvents = activitiesCount > 0;

              return (
                <button
                  key={`day-${dayNum}`}
                  onClick={() => handleCellClick(dayNum)}
                  className={`p-1.5 rounded-2xl border transition-all text-left flex flex-col h-14 md:h-16 relative group cursor-pointer ${
                    tripActive
                      ? 'bg-indigo-50/70 border-indigo-200 text-indigo-650 dark:bg-indigo-950/20 dark:border-indigo-900/60 dark:text-indigo-400'
                      : 'bg-white border-slate-100 text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-400 dark:hover:bg-slate-800/50'
                  } ${hasEvents ? 'ring-1 ring-indigo-500/10' : ''}`}
                >
                  <span className="text-xs font-extrabold">{dayNum}</span>
                  
                  {/* Small visual items count inside the grid block */}
                  {hasEvents && (
                    <div className="mt-auto flex flex-wrap gap-0.5 max-h-5 overflow-hidden">
                      {dayPlan?.activities.slice(0, 3).map((act) => (
                        <span 
                          key={act.id} 
                          className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" 
                          title={act.title} 
                        />
                      ))}
                      {activitiesCount > 3 && (
                        <span className="text-[8px] font-black leading-none text-indigo-500 dark:text-indigo-400 shrink-0">
                          +{activitiesCount - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected day activity preview list (col-span-1) */}
        <div className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm lg:col-span-1 flex flex-col h-[380px] lg:h-auto justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <h5 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">Selected Day Schedule</h5>
              {selectedDayEvents && (
                <span className="text-[10px] text-indigo-500 font-bold">
                  {new Date(selectedDayEvents.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              )}
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[260px] pr-1 no-scrollbar">
              {selectedDayEvents ? (
                selectedDayEvents.plan.activities.map((act) => (
                  <div 
                    key={act.id} 
                    className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/20 dark:border-slate-800/40 shadow-sm flex items-start space-x-2.5"
                  >
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-850 p-1.5 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <h6 className="text-xs font-bold text-slate-850 dark:text-slate-150 truncate">{act.title}</h6>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">{act.startTime} {act.location ? `• ${act.location}` : ''}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 dark:text-slate-550 italic">
                  Click on a calendar day marked with trip activities to view its schedule.
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 text-[10px] text-slate-400 leading-relaxed">
            ℹ️ Tip: Calendar blocks indicate trip days. Dots show scheduled items for that date.
          </div>
        </div>

      </div>

    </div>
  );
}

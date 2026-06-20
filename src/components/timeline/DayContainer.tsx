import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import type { DayPlan, Activity } from '../../types/trip';
import ActivityItem from './ActivityItem';
import { Plus, Calendar, Compass } from 'lucide-react';

interface DayContainerProps {
  day: DayPlan;
  dayIndex: number;

  onAddActivityClick: (dayId: string) => void;
  onEditActivity: (activity: Activity, dayId: string) => void;
  onDeleteActivity: (activityId: string, dayId: string) => void;
  onToggleFavorite: (activityId: string, dayId: string) => void;
}

export default function DayContainer({
  day,
  dayIndex,

  onAddActivityClick,
  onEditActivity,
  onDeleteActivity,
  onToggleFavorite
}: DayContainerProps) {
  // Setup droppable to allow dragging items into empty day columns
  const { setNodeRef, isOver } = useDroppable({
    id: day.id,
  });

  const formattedDate = new Date(day.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const activityIds = day.activities.map(a => a.id);

  return (
    <div 
      ref={setNodeRef}
      className={`flex flex-col w-80 shrink-0 rounded-3xl p-4 transition-all duration-200 border ${
        isOver 
          ? 'bg-indigo-50/40 border-indigo-300 ring-2 ring-indigo-500/5 dark:bg-indigo-950/20 dark:border-indigo-800' 
          : 'bg-white/50 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/50 backdrop-blur-sm'
      }`}
    >
      
      {/* Day Container Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-extrabold text-slate-800 dark:text-slate-100 flex items-center">
            Day {dayIndex + 1}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center mt-0.5">
            <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
            {formattedDate}
          </p>
        </div>
        
        <div className="flex items-center space-x-1.5">
          <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350">
            {day.activities.length}
          </span>
          <button
            onClick={() => onAddActivityClick(day.id)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-indigo-600 dark:text-indigo-400 transition-colors cursor-pointer"
            title="Add activity to this day"
            aria-label={`Add activity to Day ${dayIndex + 1}`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sortable List of Activities */}
      <div className="flex-1 space-y-3 min-h-[150px] overflow-y-auto pr-1">
        <SortableContext items={activityIds} strategy={verticalListSortingStrategy}>
          {day.activities.length > 0 ? (
            day.activities.map((act) => (
              <ActivityItem
                key={act.id}
                activity={act}
                dayId={day.id}
                onEdit={onEditActivity}
                onDelete={onDeleteActivity}
                onToggleFavorite={onToggleFavorite}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-full text-center text-slate-400 dark:text-slate-550 select-none">
              <Compass className="w-8 h-8 text-slate-300 dark:text-slate-700 mb-2 animate-pulse" />
              <p className="text-xs font-semibold">No activities planned</p>
              <p className="text-[10px] mt-0.5">Drag activities here or click the plus to add.</p>
            </div>
          )}
        </SortableContext>
      </div>

    </div>
  );
}

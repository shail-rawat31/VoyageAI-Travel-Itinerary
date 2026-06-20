import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Activity, ActivityCategory } from '../../types/trip';
import { 
  Utensils, 
  Camera, 
  Compass, 
  Palmtree, 
  Trees, 
  ShoppingBag, 
  Car, 
  Hotel, 
  Martini, 
  Landmark, 
  MapPin, 
  User, 
  Star, 
  Edit3, 
  Trash2,
  Clock,
  DollarSign
} from 'lucide-react';

interface ActivityItemProps {
  activity: Activity;
  dayId: string;
  onEdit: (activity: Activity, dayId: string) => void;
  onDelete: (activityId: string, dayId: string) => void;
  onToggleFavorite: (activityId: string, dayId: string) => void;
}

export const categoryMeta: Record<ActivityCategory, { icon: typeof Utensils; color: string; label: string }> = {
  Food: { icon: Utensils, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900/40', label: 'Food & Dining' },
  Sightseeing: { icon: Camera, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/40', label: 'Sightseeing' },
  Adventure: { icon: Compass, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900/40', label: 'Adventure' },
  Relaxation: { icon: Palmtree, color: 'text-teal-550 bg-teal-50/70 dark:bg-teal-950/30 border-teal-150 dark:border-teal-900/40', label: 'Relaxation & Beach' },
  Nature: { icon: Trees, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/40', label: 'Nature' },
  Shopping: { icon: ShoppingBag, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/40', label: 'Shopping' },
  Transportation: { icon: Car, color: 'text-slate-500 bg-slate-50 dark:bg-slate-950/30 border-slate-100 dark:border-slate-900/40', label: 'Transit' },
  Accommodation: { icon: Hotel, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/40', label: 'Lodging' },
  Nightlife: { icon: Martini, color: 'text-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-950/30 border-fuchsia-100 dark:border-fuchsia-900/40', label: 'Nightlife' },
  Culture: { icon: Landmark, color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/30 border-orange-100 dark:border-orange-900/40', label: 'Culture & History' },
};

export default function ActivityItem({ 
  activity, 
  dayId, 
  onEdit, 
  onDelete, 
  onToggleFavorite 
}: ActivityItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: activity.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  const meta = categoryMeta[activity.category] || categoryMeta.Sightseeing;
  const Icon = meta.icon;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm transition-all hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 flex items-start space-x-3 group relative select-none ${
        isDragging ? 'z-50 cursor-grabbing border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg' : ''
      }`}
    >
      
      {/* Drag handle */}
      <div 
        {...attributes} 
        {...listeners} 
        className="cursor-grab active:cursor-grabbing text-slate-350 hover:text-slate-500 dark:text-slate-600 dark:hover:text-slate-400 p-1 rounded hover:bg-slate-50 dark:hover:bg-slate-850 flex items-center justify-center self-center"
        aria-label="Drag activity"
      >
        {/* drag dots SVG */}
        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M7 2a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0zM7 8a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0zM7 14a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0zm6 0a2 2 0 10-4 0 2 2 0 004 0z" />
        </svg>
      </div>

      {/* Category Icon */}
      <div className={`p-2.5 rounded-xl border flex items-center justify-center self-start ${meta.color}`}>
        <Icon className="w-4.5 h-4.5" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-wider uppercase">
            {meta.label}
          </span>
          <span className="flex items-center text-[10px] text-slate-500 dark:text-slate-450 bg-slate-50 dark:bg-slate-850 px-1.5 py-0.5 rounded font-semibold">
            <Clock className="w-3 h-3 mr-1 text-slate-450" />
            {activity.startTime} {activity.endTime ? `- ${activity.endTime}` : ''}
          </span>
        </div>

        <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate">
          {activity.title}
        </h5>

        {/* Location & Cost Info */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-slate-450 text-[10px] font-semibold">
          {activity.location && (
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-1 text-slate-400" />
              {activity.location}
            </span>
          )}
          <span className="flex items-center">
            <DollarSign className="w-3 h-3 text-slate-400" />
            Cost: {activity.actualCost > 0 ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{activity.actualCost}</span>
            ) : activity.estimatedCost > 0 ? (
              <span>{activity.estimatedCost} (est)</span>
            ) : 'Free'}
          </span>
        </div>

        {/* Assignee & Notes info */}
        <div className="flex items-center justify-between pt-1">
          {activity.assignedTo ? (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50/70 border border-indigo-100/50 text-indigo-600 dark:bg-indigo-950/30 dark:border-indigo-900/40 dark:text-indigo-400">
              <User className="w-2.5 h-2.5 mr-1 text-indigo-400" />
              {activity.assignedTo}
            </span>
          ) : (
            <span />
          )}

          {activity.notes && (
            <span className="text-[10px] text-slate-400 dark:text-slate-500 italic max-w-xs truncate">
              {activity.notes}
            </span>
          )}
        </div>
      </div>

      {/* Buttons Panel (Fades in on hover) */}
      <div className="flex items-center space-x-1.5 md:opacity-0 group-hover:opacity-100 transition-opacity pl-2 self-start">
        <button
          onClick={() => onToggleFavorite(activity.id, dayId)}
          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
            activity.isFavorite 
              ? 'bg-amber-50 border-amber-200 text-amber-500 dark:bg-amber-950/40 dark:border-amber-900' 
              : 'bg-white border-slate-200 text-slate-400 hover:text-amber-500 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-850'
          }`}
          title={activity.isFavorite ? 'Remove bookmark' : 'Bookmark activity'}
        >
          <Star className={`w-3.5 h-3.5 ${activity.isFavorite ? 'fill-amber-500' : ''}`} />
        </button>

        <button
          onClick={() => onEdit(activity, dayId)}
          className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-indigo-600 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-850 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          title="Edit Activity"
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onDelete(activity.id, dayId)}
          className="p-1.5 rounded-lg border border-rose-100 bg-rose-50/50 hover:bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:border-rose-950 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
          title="Delete Activity"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}

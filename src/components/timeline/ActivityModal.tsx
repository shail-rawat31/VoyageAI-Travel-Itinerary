import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Activity, ActivityCategory } from '../../types/trip';
import Modal from '../common/Modal';

// Activity category keys array for Zod enum
const CATEGORIES: [ActivityCategory, ...ActivityCategory[]] = [
  'Food',
  'Sightseeing',
  'Adventure',
  'Relaxation',
  'Nature',
  'Shopping',
  'Transportation',
  'Accommodation',
  'Nightlife',
  'Culture'
];

const activitySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  category: z.enum(CATEGORIES),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Must be in HH:MM format'),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Must be in HH:MM format').optional().or(z.literal('')),
  estimatedCost: z.coerce.number().min(0, 'Estimated cost cannot be negative'),
  actualCost: z.coerce.number().min(0, 'Actual cost cannot be negative'),
  location: z.string().optional(),
  notes: z.string().optional(),
  assignedTo: z.string().optional()
});

type ActivityFormValues = z.infer<typeof activitySchema>;

interface ActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ActivityFormValues) => void;
  activity?: Activity | null; // If editing
  coTravelers: string[];
}

export default function ActivityModal({
  isOpen,
  onClose,
  onSubmit,
  activity,
  coTravelers
}: ActivityModalProps) {
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ActivityFormValues>({
    resolver: zodResolver(activitySchema) as any,
    defaultValues: {
      title: '',
      category: 'Sightseeing',
      startTime: '10:00',
      endTime: '',
      estimatedCost: 0,
      actualCost: 0,
      location: '',
      notes: '',
      assignedTo: ''
    }
  });

  // Reset values when activity changes (e.g. switching from new to edit or vice versa)
  useEffect(() => {
    if (activity) {
      reset({
        title: activity.title,
        category: activity.category,
        startTime: activity.startTime,
        endTime: activity.endTime || '',
        estimatedCost: activity.estimatedCost,
        actualCost: activity.actualCost,
        location: activity.location || '',
        notes: activity.notes || '',
        assignedTo: activity.assignedTo || ''
      });
    } else {
      reset({
        title: '',
        category: 'Sightseeing',
        startTime: '10:00',
        endTime: '',
        estimatedCost: 0,
        actualCost: 0,
        location: '',
        notes: '',
        assignedTo: ''
      });
    }
  }, [activity, reset, isOpen]);

  const onFormSubmit = (data: ActivityFormValues) => {
    onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={activity ? 'Edit Activity Details' : 'Add New Activity'}
    >
      <form onSubmit={handleSubmit(onFormSubmit as any)} className="space-y-4 text-left">
        
        {/* Title */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-title">
            Activity Title <span className="text-rose-500">*</span>
          </label>
          <input
            id="act-title"
            type="text"
            placeholder="e.g. Sunset Eiffel Tower Tour"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('title')}
          />
          {errors.title && (
            <p className="text-[10px] font-semibold text-rose-500">{errors.title.message}</p>
          )}
        </div>

        {/* Category */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-cat">
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="act-cat"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            {...register('category')}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && (
            <p className="text-[10px] font-semibold text-rose-500">{errors.category.message}</p>
          )}
        </div>

        {/* Times: Start and End */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-start">
              Start Time (HH:MM) <span className="text-rose-500">*</span>
            </label>
            <input
              id="act-start"
              type="text"
              placeholder="e.g. 14:30"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('startTime')}
            />
            {errors.startTime && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.startTime.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-end">
              End Time (HH:MM)
            </label>
            <input
              id="act-end"
              type="text"
              placeholder="e.g. 16:00"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('endTime')}
            />
            {errors.endTime && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.endTime.message}</p>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-loc">
            Location / Address
          </label>
          <input
            id="act-loc"
            type="text"
            placeholder="e.g. Champ de Mars, Paris"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('location')}
          />
        </div>

        {/* Costs: Estimated and Actual */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-est">
              Estimated Cost
            </label>
            <input
              id="act-est"
              type="number"
              step="any"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('estimatedCost')}
            />
            {errors.estimatedCost && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.estimatedCost.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-act">
              Actual Cost
            </label>
            <input
              id="act-act"
              type="number"
              step="any"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('actualCost')}
            />
            {errors.actualCost && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.actualCost.message}</p>
            )}
          </div>
        </div>

        {/* Collaboration: Assigned To */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-assignee">
            Assigned Traveler
          </label>
          <select
            id="act-assignee"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            {...register('assignedTo')}
          >
            <option value="">Unassigned</option>
            <option value="Everyone">Everyone</option>
            {coTravelers.map(trav => (
              <option key={trav} value={trav}>{trav}</option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="act-notes">
            Activity Notes
          </label>
          <textarea
            id="act-notes"
            rows={2}
            placeholder="Add tickets, confirmation numbers, or travel details..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            {...register('notes')}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-850 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/15 transition-all cursor-pointer"
          >
            {activity ? 'Save Changes' : 'Create Activity'}
          </button>
        </div>

      </form>
    </Modal>
  );
}

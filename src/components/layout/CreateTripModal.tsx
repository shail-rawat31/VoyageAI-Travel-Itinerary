import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Modal from '../common/Modal';
import { useTripStore } from '../../store/useTripStore';

const tripSchema = z.object({
  name: z.string().min(1, 'Trip name is required'),
  destination: z.string().min(1, 'General destination is required'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format'),
  travelersCount: z.coerce.number().min(1, 'At least 1 traveler required'),
  currency: z.string().min(1, 'Currency symbol is required'),
  budgetLimit: z.coerce.number().min(0, 'Budget cannot be negative')
}).refine(data => data.endDate >= data.startDate, {
  message: 'End date must be on or after start date',
  path: ['endDate']
});

type TripFormValues = z.infer<typeof tripSchema>;

interface CreateTripModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTripModal({ isOpen, onClose }: CreateTripModalProps) {
  const { addTrip } = useTripStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<TripFormValues>({
    resolver: zodResolver(tripSchema) as any,
    defaultValues: {
      name: '',
      destination: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Default 5 days from now
      travelersCount: 1,
      currency: '$',
      budgetLimit: 2000
    }
  });

  const onFormSubmit = (data: TripFormValues) => {
    addTrip({
      name: data.name,
      destination: data.destination,
      startDate: data.startDate,
      endDate: data.endDate,
      travelersCount: data.travelersCount,
      currency: data.currency,
      budgetLimit: data.budgetLimit
    });
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Trip Itinerary"
    >
      <form onSubmit={handleSubmit(onFormSubmit as any)} className="space-y-4 text-left">
        
        {/* Trip Name */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-name">
            Trip Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="trip-name"
            type="text"
            placeholder="e.g. Summer Vacation in Europe"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('name')}
          />
          {errors.name && (
            <p className="text-[10px] font-semibold text-rose-500">{errors.name.message}</p>
          )}
        </div>

        {/* General Destination */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-dest">
            General Destination <span className="text-rose-500">*</span>
          </label>
          <input
            id="trip-dest"
            type="text"
            placeholder="e.g. Paris, France"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('destination')}
          />
          {errors.destination && (
            <p className="text-[10px] font-semibold text-rose-500">{errors.destination.message}</p>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-start">
              Start Date (YYYY-MM-DD) <span className="text-rose-500">*</span>
            </label>
            <input
              id="trip-start"
              type="text"
              placeholder="YYYY-MM-DD"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('startDate')}
            />
            {errors.startDate && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.startDate.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-end">
              End Date (YYYY-MM-DD) <span className="text-rose-500">*</span>
            </label>
            <input
              id="trip-end"
              type="text"
              placeholder="YYYY-MM-DD"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('endDate')}
            />
            {errors.endDate && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.endDate.message}</p>
            )}
          </div>
        </div>

        {/* Travelers Count & Currency */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-travelers">
              Travelers Count <span className="text-rose-500">*</span>
            </label>
            <input
              id="trip-travelers"
              type="number"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('travelersCount')}
            />
            {errors.travelersCount && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.travelersCount.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-currency">
              Currency Symbol <span className="text-rose-500">*</span>
            </label>
            <select
              id="trip-currency"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              {...register('currency')}
            >
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="¥">JPY (¥)</option>
              <option value="£">GBP (£)</option>
              <option value="₹">INR (₹)</option>
            </select>
            {errors.currency && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.currency.message}</p>
            )}
          </div>
        </div>

        {/* Budget Limit */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="trip-budget">
            Total Budget Limit <span className="text-rose-500">*</span>
          </label>
          <input
            id="trip-budget"
            type="number"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('budgetLimit')}
          />
          {errors.budgetLimit && (
            <p className="text-[10px] font-semibold text-rose-500">{errors.budgetLimit.message}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-850 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-855 text-slate-700 dark:text-slate-350 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/15 transition-all cursor-pointer"
          >
            Generate Itinerary
          </button>
        </div>

      </form>
    </Modal>
  );
}

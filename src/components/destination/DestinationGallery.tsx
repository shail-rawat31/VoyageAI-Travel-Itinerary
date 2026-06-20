import { useState } from 'react';
import type { Trip } from '../../types/trip';
import { useTripStore } from '../../store/useTripStore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Modal from '../common/Modal';
import { Plus, Calendar, FileText, Trash2, MapPin, Globe } from 'lucide-react';

interface DestinationGalleryProps {
  trip: Trip;
}

const destinationSchema = z.object({
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format'),
  imageUrl: z.string().optional(),
  notes: z.string().optional()
});

type DestinationFormValues = z.infer<typeof destinationSchema>;

export default function DestinationGallery({ trip }: DestinationGalleryProps) {
  const { addDestination, deleteDestination } = useTripStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<DestinationFormValues>({
    resolver: zodResolver(destinationSchema),
    defaultValues: {
      city: '',
      country: '',
      startDate: trip.startDate,
      endDate: trip.endDate,
      imageUrl: '',
      notes: ''
    }
  });

  const onFormSubmit = (data: DestinationFormValues) => {
    // Generate a default travel photo if image is blank
    const imgUrl = data.imageUrl?.trim() || 
      `https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80`;

    addDestination(trip.id, {
      city: data.city,
      country: data.country,
      startDate: data.startDate,
      endDate: data.endDate,
      imageUrl: imgUrl,
      notes: data.notes
    });

    setIsModalOpen(false);
    reset();
  };

  const handleDelete = (destId: string, name: string) => {
    if (confirm(`Remove "${name}" from your destinations?`)) {
      deleteDestination(trip.id, destId);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex items-center justify-between no-print">
        <div>
          <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">Destinations Gallery</h4>
          <p className="text-xs text-slate-500 dark:text-slate-450">Multi-destination tour cards</p>
        </div>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Destination
        </button>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trip.destinations.map((dest) => {
          const startFormatted = new Date(dest.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          const endFormatted = new Date(dest.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          
          return (
            <div 
              key={dest.id}
              className="glass-panel rounded-3xl overflow-hidden shadow-sm border border-slate-200/50 dark:border-slate-800/50 hover:shadow-md transition-shadow relative flex flex-col h-[280px]"
            >
              {/* Image banner background */}
              <div 
                className="h-32 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${dest.imageUrl})` }}
              >
                {/* Black gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                
                {/* Overlay Text Details */}
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <div className="flex items-center space-x-1 text-white/90 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dest.country}</span>
                  </div>
                  <h4 className="text-lg font-black text-white leading-tight mt-0.5">
                    {dest.city}
                  </h4>
                </div>

                {/* Delete button absolute */}
                <button
                  onClick={() => handleDelete(dest.id, dest.city)}
                  className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-rose-600 text-white rounded-full transition-colors cursor-pointer border border-white/10 no-print"
                  title="Remove Destination"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Card Body details */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left">
                <div className="space-y-2.5">
                  <div className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Calendar className="w-4 h-4 text-indigo-500 mr-2 shrink-0" />
                    <span>{startFormatted} - {endFormatted}</span>
                  </div>
                  
                  {dest.notes && (
                    <div className="flex items-start text-xs text-slate-655 dark:text-slate-400">
                      <FileText className="w-4 h-4 text-slate-400 mr-2 shrink-0 mt-0.5" />
                      <p className="line-clamp-3 italic leading-relaxed">{dest.notes}</p>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-400 dark:text-slate-500 self-end mt-4">
                  Destination ID: {dest.id}
                </div>
              </div>

            </div>
          );
        })}

        {/* Empty state add card */}
        {trip.destinations.length === 0 && (
          <div 
            onClick={() => setIsModalOpen(true)}
            className="border-2 border-dashed border-slate-300 hover:border-indigo-500 dark:border-slate-800 dark:hover:border-indigo-500/80 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-slate-50/50 dark:hover:bg-slate-900/10 h-[280px]"
          >
            <Globe className="w-10 h-10 text-slate-350 dark:text-slate-650 mb-3 animate-pulse" />
            <h5 className="font-extrabold text-slate-800 dark:text-slate-300 text-sm">Add tour stops</h5>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1 max-w-xs">
              Organize multi-city routes by mapping out your destination list.
            </p>
          </div>
        )}
      </div>

      {/* Add Destination Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Sub-Destination"
      >
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 text-left">
          
          {/* City */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-city">
              City Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="dest-city"
              type="text"
              placeholder="e.g. Kyoto"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('city')}
            />
            {errors.city && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.city.message}</p>
            )}
          </div>

          {/* Country */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-country">
              Country <span className="text-rose-500">*</span>
            </label>
            <input
              id="dest-country"
              type="text"
              placeholder="e.g. Japan"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('country')}
            />
            {errors.country && (
              <p className="text-[10px] font-semibold text-rose-500">{errors.country.message}</p>
            )}
          </div>

          {/* Dates: Start and End */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-start">
                Start Date (YYYY-MM-DD) <span className="text-rose-500">*</span>
              </label>
              <input
                id="dest-start"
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
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-end">
                End Date (YYYY-MM-DD) <span className="text-rose-500">*</span>
              </label>
              <input
                id="dest-end"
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

          {/* Image URL */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-img">
              Image URL (Optional)
            </label>
            <input
              id="dest-img"
              type="text"
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('imageUrl')}
            />
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400" htmlFor="dest-notes">
              Destination Notes
            </label>
            <textarea
              id="dest-notes"
              rows={3}
              placeholder="Key places to visit or accommodation info..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              {...register('notes')}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                reset();
              }}
              className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-850 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-350 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-600/15 transition-all cursor-pointer"
            >
              Add Destination
            </button>
          </div>

        </form>
      </Modal>

    </div>
  );
}

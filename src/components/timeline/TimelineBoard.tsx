import { useState } from 'react';
import { 
  DndContext, 
  PointerSensor, 
  useSensor, 
  useSensors, 
  DragOverlay,
  closestCorners
} from '@dnd-kit/core';
import type { 
  DragEndEvent, 
  DragOverEvent, 
  DragStartEvent 
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import type { Trip, DayPlan, Activity, ActivityCategory } from '../../types/trip';
import { useTripStore } from '../../store/useTripStore';
import DayContainer from './DayContainer';
import ActivityItem, { categoryMeta } from './ActivityItem';
import ActivityModal from './ActivityModal';
import { Search, SlidersHorizontal } from 'lucide-react';

interface TimelineBoardProps {
  trip: Trip;
}

export default function TimelineBoard({ trip }: TimelineBoardProps) {
  const { 
    reorderActivities, 
    moveActivity, 
    addActivity, 
    updateActivity, 
    deleteActivity 
  } = useTripStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<ActivityCategory | null>(null);

  // Drag and drop states
  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);
  const [activeContainerId, setActiveContainerId] = useState<string | null>(null);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  // Configure DnD Kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Avoid accidental drags when clicking edit/delete buttons
      },
    })
  );

  // Category counts statistics
  const categoryStats = trip.days.flatMap(d => d.activities).reduce((acc, act) => {
    acc[act.category] = (acc[act.category] || 0) + 1;
    return acc;
  }, {} as Record<ActivityCategory, number>);

  // Helper to find which day container holds a specific activity
  const findContainer = (id: string) => {
    if (trip.days.some(d => d.id === id)) return id;
    const day = trip.days.find(d => d.activities.some(a => a.id === id));
    return day ? day.id : null;
  };

  // Drag handlers
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const activeId = active.id as string;
    const sourceContainer = findContainer(activeId);
    
    if (sourceContainer) {
      const day = trip.days.find(d => d.id === sourceContainer);
      const act = day?.activities.find(a => a.id === activeId);
      if (act) {
        setActiveActivity(act);
        setActiveContainerId(sourceContainer);
      }
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    const overDay = trip.days.find(d => d.id === overContainer);
    const isOverAnActivity = overDay?.activities.some(a => a.id === overId);
    
    let index = 0;
    if (isOverAnActivity) {
      const overIndex = overDay?.activities.findIndex(a => a.id === overId) ?? 0;
      index = overIndex;
    } else {
      index = overDay?.activities.length ?? 0;
    }

    moveActivity(trip.id, activeContainer, overContainer, activeId, index);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveActivity(null);
      setActiveContainerId(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (activeContainer && overContainer && activeContainer === overContainer) {
      const day = trip.days.find(d => d.id === activeContainer);
      if (day) {
        const activeIndex = day.activities.findIndex(a => a.id === activeId);
        const overIndex = day.activities.findIndex(a => a.id === overId);

        if (activeIndex !== overIndex) {
          const reordered = arrayMove(day.activities, activeIndex, overIndex);
          reorderActivities(trip.id, activeContainer, reordered);
        }
      }
    }

    setActiveActivity(null);
    setActiveContainerId(null);
  };

  // Activity Modal actions
  const handleOpenAddModal = (dayId: string) => {
    setSelectedDayId(dayId);
    setEditingActivity(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (activity: Activity, dayId: string) => {
    setSelectedDayId(dayId);
    setEditingActivity(activity);
    setIsModalOpen(true);
  };

  const handleToggleFavorite = (activityId: string, dayId: string) => {
    const day = trip.days.find(d => d.id === dayId);
    const act = day?.activities.find(a => a.id === activityId);
    if (act) {
      updateActivity(trip.id, dayId, activityId, { isFavorite: !act.isFavorite });
    }
  };

  const handleModalSubmit = (values: any) => {
    if (editingActivity && selectedDayId) {
      updateActivity(trip.id, selectedDayId, editingActivity.id, values);
    } else if (selectedDayId) {
      addActivity(trip.id, selectedDayId, values);
    }
  };

  const handleDeleteActivity = (activityId: string, dayId: string) => {
    if (confirm('Are you sure you want to delete this activity?')) {
      deleteActivity(trip.id, dayId, activityId);
    }
  };

  // Filter activities based on search text and selected category
  const getFilteredDays = (): DayPlan[] => {
    return trip.days.map((day) => {
      const filteredActs = day.activities.filter((act) => {
        const matchesSearch = 
          act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (act.location && act.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (act.notes && act.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
          act.category.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCategory = selectedCategoryFilter ? act.category === selectedCategoryFilter : true;
        
        return matchesSearch && matchesCategory;
      });

      return {
        ...day,
        activities: filteredActs
      };
    });
  };

  const filteredDays = getFilteredDays();

  return (
    <div className="flex flex-col space-y-6 h-full">
      
      {/* Search and Category Filter Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/40 dark:bg-slate-900/40 p-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 no-print">
        
        {/* Text Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450" />
          <input
            type="text"
            placeholder="Search activities, locations, notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm font-semibold glass-input text-slate-700 dark:text-slate-200"
          />
        </div>

        {/* Category Stat Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center space-x-1.5 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Filters:</span>
          </div>

          <button
            onClick={() => setSelectedCategoryFilter(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategoryFilter === null
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-850'
            }`}
          >
            All
          </button>

          {Object.keys(categoryMeta).map((key) => {
            const cat = key as ActivityCategory;
            const count = categoryStats[cat] || 0;
            const isSelected = selectedCategoryFilter === cat;
            
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategoryFilter(isSelected ? null : cat)}
                className={`flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-350 dark:hover:bg-slate-850'
                }`}
              >
                <span className="mr-1.5">{count}</span>
                {cat}
              </button>
            );
          })}
        </div>

      </div>

      {/* Main Drag-and-Drop Columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex space-x-4 overflow-x-auto pb-6 pt-1 select-none flex-1 max-h-[calc(100vh-16rem)]">
          {filteredDays.map((day, idx) => (
            <DayContainer
              key={day.id}
              day={day}
              dayIndex={idx}
              onAddActivityClick={handleOpenAddModal}
              onEditActivity={handleOpenEditModal}
              onDeleteActivity={handleDeleteActivity}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>

        {/* Drag Overlay: Displays a preview card while dragging */}
        <DragOverlay>
          {activeActivity && activeContainerId ? (
            <div className="w-80 pointer-events-none scale-105 shadow-xl">
              <ActivityItem
                activity={activeActivity}
                dayId={activeContainerId}
                onEdit={() => {}}
                onDelete={() => {}}
                onToggleFavorite={() => {}}
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Activity Creation/Edit Form Modal */}
      <ActivityModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingActivity(null);
          setSelectedDayId(null);
        }}
        onSubmit={handleModalSubmit}
        activity={editingActivity}
        coTravelers={trip.coTravelers}
      />

    </div>
  );
}

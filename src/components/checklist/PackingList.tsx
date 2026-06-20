import React, { useState } from 'react';
import type { Trip, PackingItem, PackingCategory } from '../../types/trip';
import { useTripStore } from '../../store/useTripStore';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Trash2, 
  Backpack, 
  FileText, 
  Laptop, 
  Sparkles, 
  Package 
} from 'lucide-react';

interface PackingListProps {
  trip: Trip;
}

const CATEGORY_ICONS: Record<PackingCategory, any> = {
  Clothing: Backpack,
  Documents: FileText,
  Electronics: Laptop,
  Toiletries: Sparkles,
  Other: Package,
};

export default function PackingList({ trip }: PackingListProps) {
  const { addPackingItem, togglePackingItem, deletePackingItem } = useTripStore();
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<PackingCategory>('Clothing');

  const list = trip.packingList;
  const totalItems = list.length;
  const packedItems = list.filter(item => item.packed).length;
  const progressPercent = totalItems > 0 ? Math.round((packedItems / totalItems) * 100) : 0;

  // Group items by category
  const groupedItems = list.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<PackingCategory, PackingItem[]>);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    addPackingItem(trip.id, newItemName.trim(), newItemCategory);
    setNewItemName('');
  };

  return (
    <div className="space-y-6">
      
      {/* Overall Progress Dashboard Card */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 flex-1">
          <div className="flex items-center space-x-2">
            <Backpack className="w-5 h-5 text-indigo-500" />
            <h4 className="font-extrabold text-slate-850 dark:text-slate-100 text-sm">Packing Progress</h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You have packed {packedItems} of {totalItems} items ({progressPercent}%)
          </p>
          
          {/* Animated Progress Bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden mt-3 relative">
            <motion.div 
              className="h-full rounded-full bg-gradient-travel"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Packing Quick Add Form */}
        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 border-l border-slate-200/60 dark:border-slate-800/60 pl-0 md:pl-6">
          <input
            type="text"
            placeholder="Add new item (e.g. sunscreen)..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            className="px-4 py-2 rounded-xl text-xs font-semibold glass-input text-slate-700 dark:text-slate-200 w-full sm:w-48"
          />
          <select
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value as PackingCategory)}
            className="px-4 py-2 rounded-xl text-xs font-semibold glass-input text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <option value="Clothing">Clothing</option>
            <option value="Documents">Documents</option>
            <option value="Electronics">Electronics</option>
            <option value="Toiletries">Toiletries</option>
            <option value="Other">Other</option>
          </select>
          <button
            type="submit"
            className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center cursor-pointer shadow-sm shadow-indigo-600/10"
            aria-label="Add item"
          >
            <Plus className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(Object.keys(CATEGORY_ICONS) as PackingCategory[]).map((catName) => {
          const items = groupedItems[catName] || [];
          const Icon = CATEGORY_ICONS[catName];
          const catPacked = items.filter(i => i.packed).length;
          const catTotal = items.length;

          return (
            <div 
              key={catName} 
              className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col"
            >
              
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3 mb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h5 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">{catName}</h5>
                </div>
                <span className="text-[10px] text-slate-500 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                  {catPacked}/{catTotal}
                </span>
              </div>

              {/* Items checklist */}
              <div className="flex-1 space-y-2 max-h-[260px] overflow-y-auto pr-1 no-scrollbar">
                <AnimatePresence initial={false}>
                  {items.length > 0 ? (
                    items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex items-center justify-between p-2.5 rounded-2xl bg-white/60 dark:bg-slate-900/30 border border-slate-200/20 dark:border-slate-800/40 hover:border-slate-200 dark:hover:border-slate-750 transition-colors"
                      >
                        <button
                          onClick={() => togglePackingItem(trip.id, item.id)}
                          className="flex items-center text-left space-x-3 flex-1 cursor-pointer select-none"
                        >
                          {item.packed ? (
                            <CheckSquare className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                          ) : (
                            <Square className="w-4.5 h-4.5 text-slate-400 dark:text-slate-600 shrink-0" />
                          )}
                          <span className={`text-xs font-semibold ${item.packed ? 'line-through text-slate-400 dark:text-slate-550' : 'text-slate-700 dark:text-slate-350'}`}>
                            {item.name}
                          </span>
                        </button>

                        <button
                          onClick={() => deletePackingItem(trip.id, item.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors cursor-pointer ml-2"
                          title="Delete item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-[11px] text-slate-400 dark:text-slate-500 italic">
                      No items in this category.
                    </div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

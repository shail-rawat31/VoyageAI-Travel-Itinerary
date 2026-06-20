import { useState, useEffect } from 'react';
import type { Trip } from '../../types/trip';
import { useTripStore } from '../../store/useTripStore';
import { FileText, Eye, Edit2, Info, CheckCircle2 } from 'lucide-react';

interface NotesEditorProps {
  trip: Trip;
}

// Simple regex markdown parser to support headers, bullets, checklists, and bold text
const parseMarkdown = (markdown: string = ''): string => {
  let html = markdown;

  // Escape HTML tags to prevent XSS
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h4 class="text-sm font-extrabold text-slate-800 dark:text-slate-100 mt-4 mb-2">$1</h4>');
  html = html.replace(/^## (.*$)/gim, '<h3 class="text-base font-extrabold text-slate-800 dark:text-slate-100 mt-5 mb-3.5">$1</h3>');
  html = html.replace(/^# (.*$)/gim, '<h2 class="text-lg font-black text-slate-800 dark:text-slate-100 mt-6 mb-4 pb-1 border-b border-slate-100 dark:border-slate-800">$1</h2>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');

  // Bullet Lists
  // Match lines starting with * or - and wrap in list tags
  html = html.replace(/^\s*[\*\-]\s+(.*$)/gim, '<li class="ml-4 list-disc text-xs text-slate-650 dark:text-slate-400 py-0.5">$1</li>');

  // Checklist Items (e.g. * [ ] or - [x])
  html = html.replace(/^\s*[\*\-]\s+\[\s*\]\s+(.*$)/gim, '<div class="flex items-center space-x-2 my-1.5"><input type="checkbox" disabled class="rounded border-slate-350 dark:border-slate-700" /> <span class="text-xs text-slate-650 dark:text-slate-400">$1</span></div>');
  html = html.replace(/^\s*[\*\-]\s+\[[xX]\]\s+(.*$)/gim, '<div class="flex items-center space-x-2 my-1.5"><input type="checkbox" checked disabled class="rounded border-slate-350 dark:border-slate-700" /> <span class="text-xs text-slate-400 line-through">$1</span></div>');

  // Links: [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">$1</a>');

  // Paragraph breaks
  html = html.replace(/\n\n/g, '<p class="mb-3"></p>');
  // Line breaks
  html = html.replace(/\n/g, '<br />');

  return html;
};

export default function NotesEditor({ trip }: NotesEditorProps) {
  const { updateDayNotes } = useTripStore();
  const [selectedDayId, setSelectedDayId] = useState<string>('');
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');

  // Default to first day
  useEffect(() => {
    if (trip.days.length > 0 && !selectedDayId) {
      setSelectedDayId(trip.days[0].id);
    }
  }, [trip, selectedDayId]);

  const activeDay = trip.days.find(d => d.id === selectedDayId);
  const dayIndex = trip.days.findIndex(d => d.id === selectedDayId);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (selectedDayId) {
      updateDayNotes(trip.id, selectedDayId, e.target.value);
    }
  };

  const defaultNotesPrompt = 
`# Day ${dayIndex + 1} Travel Notes
Write goals, itineraries, hotel reservations, or recommendations here.

## 📝 Checklists
- [ ] Buy train tickets
- [ ] Research local restaurants
- [ ] Print boarding passes

## 🔗 Important Links
- Hotel Booking: [Hotel Website](https://example.com)
- Map location: [Google Maps Link](https://google.com/maps)

## 💡 Notes & Details
* Breakfast starts at 7:00 AM
* Hotel check-out is at 11:00 AM
* JR Pass is valid for all rail lines
`;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[calc(100vh-16rem)] max-h-[600px] min-h-[400px]">
      
      {/* Day Select Sidebar Menu */}
      <div className="glass-panel p-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col space-y-1.5 md:col-span-1 overflow-y-auto no-scrollbar">
        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 mb-2">
          Select Itinerary Day
        </p>
        
        {trip.days.map((day, idx) => {
          const isSelected = day.id === selectedDayId;
          const formattedDate = new Date(day.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          });

          return (
            <button
              key={day.id}
              onClick={() => setSelectedDayId(day.id)}
              className={`w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'text-slate-650 hover:bg-slate-100/70 dark:text-slate-400 dark:hover:bg-slate-900/60'
              }`}
            >
              <span className="flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                Day {idx + 1}
              </span>
              <span className={isSelected ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'}>
                {formattedDate}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Workspace Editor Pane */}
      <div className="glass-panel rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col md:col-span-3 overflow-hidden">
        
        {/* Editor Controls Bar */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
          <div>
            <h5 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">
              Day {dayIndex + 1} Workspace Notes
            </h5>
            <p className="text-[10px] text-slate-450 mt-0.5">Supports markdown formatting, lists, and checklists</p>
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold border border-slate-200/50 dark:border-slate-700/50 self-start sm:self-center">
            <button 
              onClick={() => setEditorTab('write')}
              className={`flex items-center px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${editorTab === 'write' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
            >
              <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
            </button>
            <button 
              onClick={() => setEditorTab('preview')}
              className={`flex items-center px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${editorTab === 'preview' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
            >
              <Eye className="w-3.5 h-3.5 mr-1" /> Preview
            </button>
          </div>
        </div>

        {/* Editor Writing Pane vs Previewer */}
        <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-slate-900/25">
          {activeDay ? (
            editorTab === 'write' ? (
              <textarea
                value={activeDay.notes || ''}
                onChange={handleNotesChange}
                placeholder={defaultNotesPrompt}
                className="w-full flex-1 p-6 text-sm font-semibold border-none focus:outline-none focus:ring-0 text-slate-700 dark:text-slate-350 bg-transparent resize-none overflow-y-auto"
                aria-label="Notes textarea editor"
              />
            ) : (
              <div 
                className="w-full flex-1 p-6 text-sm overflow-y-auto prose dark:prose-invert max-w-none text-left select-text"
                dangerouslySetInnerHTML={{ __html: parseMarkdown(activeDay.notes || '*No notes created yet. Switch to the Edit tab to begin writing.*') }}
              />
            )
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-400">
              <Info className="w-8 h-8 text-slate-300 dark:text-slate-700 mb-2" />
              <p className="text-xs">No active day selected</p>
            </div>
          )}
        </div>

        {/* Status Indicators Footer */}
        {activeDay && editorTab === 'write' && (
          <div className="px-6 py-2 bg-slate-50/50 dark:bg-slate-900/20 border-t border-slate-100 dark:border-slate-850 flex justify-between items-center text-[10px] text-slate-450 no-print">
            <span className="flex items-center text-emerald-500 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
              Saved locally
            </span>
            <span>{activeDay.notes?.length || 0} characters</span>
          </div>
        )}

      </div>

    </div>
  );
}

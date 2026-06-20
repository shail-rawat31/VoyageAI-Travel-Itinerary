import { useState } from 'react';
import type { Trip } from '../../types/trip';
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers } from 'lucide-react';

interface MockMapProps {
  trip: Trip;
}

export default function MockMap({ trip }: MockMapProps) {
  const [activePin, setActivePin] = useState<string | null>(null);
  const [mapStyle, setMapStyle] = useState<'streets' | 'satellite' | 'terrain'>('streets');
  const [zoomLevel, setZoomLevel] = useState(1);

  const destinations = trip.destinations;

  // Let's map destinations to fixed layout coordinates on our mock 600x400 map space
  // We can spread them out dynamically or use predefined locations
  const getCoordinates = (index: number, total: number) => {
    if (total <= 1) {
      return { x: 300, y: 200 };
    }
    
    // Spread them out in an interesting wave pattern
    const padding = 100;
    const width = 600 - padding * 2;
    const height = 400 - padding * 2;
    
    const x = padding + (index / (total - 1)) * width;
    const y = padding + (index % 2 === 0 ? 50 : height - 50);
    
    return { x, y };
  };

  const pins = destinations.map((dest, idx) => ({
    ...dest,
    ...getCoordinates(idx, destinations.length)
  }));

  const handlePinClick = (id: string) => {
    setActivePin(activePin === id ? null : id);
  };

  const handleZoom = (direction: 'in' | 'out') => {
    setZoomLevel(prev => {
      if (direction === 'in') return Math.min(prev + 0.2, 2);
      return Math.max(prev - 0.2, 0.6);
    });
  };

  return (
    <div className="glass-panel p-5 rounded-3xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full">
      
      {/* Map Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100">Interactive Map Preview</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">Routes & activity hotspots</p>
        </div>
        <div className="flex items-center space-x-2">
          {/* Style selector */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold border border-slate-200/50 dark:border-slate-700/50">
            <button 
              onClick={() => setMapStyle('streets')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${mapStyle === 'streets' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
            >
              Streets
            </button>
            <button 
              onClick={() => setMapStyle('satellite')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${mapStyle === 'satellite' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
            >
              Satellite
            </button>
          </div>
        </div>
      </div>

      {/* Main Map SVG Container */}
      <div className="relative bg-cyan-50/60 dark:bg-slate-900/60 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 h-[260px] md:h-[300px] shadow-inner flex items-center justify-center">
        
        {/* Map grid representation */}
        <div 
          className="absolute inset-0 transition-transform duration-300"
          style={{ 
            transform: `scale(${zoomLevel})`,
            backgroundImage: mapStyle === 'satellite' 
              ? 'radial-gradient(circle, #1e293b 20%, #0f172a 100%)'
              : 'radial-gradient(#a5f3fc 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        >
          {/* Simulated land masses / grids for detail */}
          <svg className="w-full h-full opacity-60 dark:opacity-30" viewBox="0 0 600 400">
            {/* Draw ocean waves in background */}
            <path d="M 80 50 Q 90 45 100 50 M 95 55 Q 105 50 115 55" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 400 70 Q 410 65 420 70 M 415 75 Q 425 70 435 75" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 240 330 Q 250 325 260 330 M 255 335 Q 265 330 275 335" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 120 280 Q 130 275 140 280 M 135 285 Q 145 280 155 285" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />

            {/* Left Island (Seminyak beach area) */}
            <path d="M 50 150 Q 120 80 220 120 T 250 280 T 120 320 Z" fill={mapStyle === 'satellite' ? '#162e24' : '#fef3c7'} stroke={mapStyle === 'satellite' ? '#27523f' : '#fde047'} strokeWidth="2.5" />
            {/* Right Island (Ubud/Nusa Penida areas) */}
            <path d="M 320 180 Q 400 100 500 130 T 520 300 T 380 290 Z" fill={mapStyle === 'satellite' ? '#162e24' : '#fef3c7'} stroke={mapStyle === 'satellite' ? '#27523f' : '#fde047'} strokeWidth="2.5" />
            {/* Nusa Penida island */}
            <path d="M 460 310 Q 520 280 540 330 T 480 340 Z" fill={mapStyle === 'satellite' ? '#142a22' : '#fef3c7'} stroke={mapStyle === 'satellite' ? '#22483a' : '#fde047'} strokeWidth="2.5" />

            {/* Palm Trees */}
            <g transform="translate(140, 160) scale(0.6)">
              <path d="M 10 30 Q 15 15 20 0" fill="none" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 20 0 Q 5 -10 -10 -5 M 20 0 Q 35 -10 50 -5 M 20 0 Q 10 -20 15 -35 M 20 0 Q 30 -20 25 -35" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g transform="translate(420, 180) scale(0.6)">
              <path d="M 10 30 Q 15 15 20 0" fill="none" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 20 0 Q 5 -10 -10 -5 M 20 0 Q 35 -10 50 -5 M 20 0 Q 10 -20 15 -35 M 20 0 Q 30 -20 25 -35" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* SVG Map Lines (Routes) */}
          {pins.length > 1 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 400">
              {/* Animated flight/train path between cities */}
              <path
                d={`M ${pins.map(p => `${p.x} ${p.y}`).join(' L ')}`}
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
                strokeDasharray="8,8"
                className="animate-dash"
              />
            </svg>
          )}

          {/* Render pins */}
          {pins.map((pin) => (
            <button
              key={pin.id}
              onClick={() => handlePinClick(pin.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group/pin transition-transform active:scale-95 cursor-pointer z-10"
              style={{ left: pin.x, top: pin.y }}
            >
              <div className="relative flex items-center justify-center">
                {/* Glow ring */}
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-indigo-500/30 animate-ping" />
                
                {/* Map pin */}
                <div className={`relative p-2 rounded-full border shadow-md transition-all duration-200 ${
                  activePin === pin.id 
                    ? 'bg-indigo-600 border-indigo-500 text-white scale-110' 
                    : 'bg-white border-slate-200 text-indigo-600 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-800 dark:text-indigo-400'
                }`}>
                  <MapPin className="w-5 h-5" />
                </div>

                {/* City label tag */}
                <div className="absolute top-10 bg-slate-900/90 dark:bg-slate-950/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow whitespace-nowrap opacity-80 group-hover/pin:opacity-100 transition-opacity">
                  {pin.city}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Zoom Controls */}
        <div className="absolute right-4 bottom-4 flex flex-col space-y-1 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-1 shadow-sm">
          <button 
            onClick={() => handleZoom('in')}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-lg text-slate-600 dark:text-slate-350 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button 
            onClick={() => handleZoom('out')}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-lg text-slate-600 dark:text-slate-350 border-t border-slate-150 dark:border-slate-800 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>

        {/* Map Center Compass */}
        <div className="absolute left-4 bottom-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-2 shadow-sm text-slate-500 dark:text-slate-400">
          <Navigation className="w-4 h-4 rotate-45 animate-pulse" />
        </div>

        {/* Clicked pin details popover */}
        {activePin && (
          (() => {
            const pin = pins.find(p => p.id === activePin);
            if (!pin) return null;
            return (
              <div className="absolute bottom-16 left-4 right-4 bg-white/95 dark:bg-slate-900/95 border border-slate-250/50 dark:border-slate-800/50 p-4 rounded-2xl shadow-xl backdrop-blur-sm animate-slide-up flex flex-col space-y-1 z-20">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                    {pin.city}, {pin.country}
                  </h5>
                  <span className="text-[10px] text-indigo-500 font-semibold">
                    {pin.startDate} to {pin.endDate}
                  </span>
                </div>
                {pin.notes && (
                  <p className="text-xs text-slate-500 dark:text-slate-450 italic line-clamp-2">
                    {pin.notes}
                  </p>
                )}
              </div>
            );
          })()
        )}
        
        {pins.length === 0 && (
          <div className="text-center p-6 text-slate-400 dark:text-slate-500 z-10">
            <Layers className="w-8 h-8 mx-auto mb-2 text-slate-350" />
            <p className="text-xs">No destinations added to map yet.</p>
            <p className="text-[10px] mt-1">Add destinations in the Destinations Gallery tab.</p>
          </div>
        )}

      </div>
    </div>
  );
}

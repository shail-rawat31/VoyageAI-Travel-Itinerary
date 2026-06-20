import { 
  Sun, 
  CloudRain, 
  Cloud, 
  CloudLightning, 
  CloudSun,
  Thermometer,
  Droplets,
  Wind
} from 'lucide-react';

interface WeatherCardProps {
  destination: string;
}

interface WeatherDay {
  day: string;
  temp: number;
  condition: string;
  rainProb: number;
  icon: typeof Sun;
}

export default function WeatherCard({ destination }: WeatherCardProps) {
  const destLower = destination.toLowerCase();

  // Custom mock weather data based on destination
  let weatherData: WeatherDay[] = [];
  let locationLabel = '';

  if (destLower.includes('tokyo') || destLower.includes('japan')) {
    locationLabel = 'Tokyo, Japan';
    weatherData = [
      { day: 'Today', temp: 22, condition: 'Mostly Sunny', rainProb: 10, icon: CloudSun },
      { day: 'Tomorrow', temp: 24, condition: 'Sunny', rainProb: 0, icon: Sun },
      { day: 'Day 3', temp: 19, condition: 'Light Rain', rainProb: 65, icon: CloudRain },
      { day: 'Day 4', temp: 20, condition: 'Cloudy', rainProb: 20, icon: Cloud },
      { day: 'Day 5', temp: 23, condition: 'Sunny', rainProb: 5, icon: Sun },
    ];
  } else if (destLower.includes('paris') || destLower.includes('france')) {
    locationLabel = 'Paris, France';
    weatherData = [
      { day: 'Today', temp: 16, condition: 'Overcast', rainProb: 30, icon: Cloud },
      { day: 'Tomorrow', temp: 15, condition: 'Showers', rainProb: 80, icon: CloudRain },
      { day: 'Day 3', temp: 18, condition: 'Partly Cloudy', rainProb: 15, icon: CloudSun },
      { day: 'Day 4', temp: 21, condition: 'Sunny', rainProb: 0, icon: Sun },
      { day: 'Day 5', temp: 17, condition: 'Thunderstorms', rainProb: 90, icon: CloudLightning },
    ];
  } else if (destLower.includes('york') || destLower.includes('nyc')) {
    locationLabel = 'New York City, USA';
    weatherData = [
      { day: 'Today', temp: 26, condition: 'Sunny', rainProb: 5, icon: Sun },
      { day: 'Tomorrow', temp: 28, condition: 'Sunny & Humid', rainProb: 10, icon: Sun },
      { day: 'Day 3', temp: 25, condition: 'Partly Cloudy', rainProb: 20, icon: CloudSun },
      { day: 'Day 4', temp: 23, condition: 'Rain', rainProb: 75, icon: CloudRain },
      { day: 'Day 5', temp: 22, condition: 'Clear', rainProb: 0, icon: Sun },
    ];
  } else if (destLower.includes('bali') || destLower.includes('indonesia') || destLower.includes('seminyak') || destLower.includes('ubud')) {
    locationLabel = 'Bali, Indonesia';
    weatherData = [
      { day: 'Today', temp: 30, condition: 'Tropical Sunshine', rainProb: 5, icon: Sun },
      { day: 'Tomorrow', temp: 31, condition: 'Sunny & Sea Breeze', rainProb: 0, icon: Sun },
      { day: 'Day 3', temp: 29, condition: 'Passing Showers', rainProb: 40, icon: CloudSun },
      { day: 'Day 4', temp: 30, condition: 'Mostly Sunny', rainProb: 10, icon: Sun },
      { day: 'Day 5', temp: 30, condition: 'Clear Sky', rainProb: 5, icon: Sun },
    ];
  } else {
    locationLabel = destination || 'Generic Destination';
    weatherData = [
      { day: 'Today', temp: 20, condition: 'Partly Cloudy', rainProb: 15, icon: CloudSun },
      { day: 'Tomorrow', temp: 21, condition: 'Sunny', rainProb: 5, icon: Sun },
      { day: 'Day 3', temp: 22, condition: 'Sunny', rainProb: 10, icon: Sun },
      { day: 'Day 4', temp: 18, condition: 'Showers', rainProb: 70, icon: CloudRain },
      { day: 'Day 5', temp: 19, condition: 'Cloudy', rainProb: 25, icon: Cloud },
    ];
  }

  const current = weatherData[0];
  const CurrentIcon = current.icon;

  return (
    <div className="glass-panel p-5 rounded-3xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full justify-between">
      
      {/* Header info */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100">Local Weather</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">{locationLabel}</p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 font-semibold uppercase tracking-wider">
          Mock Forecast
        </span>
      </div>

      {/* Main Temp & Condition */}
      <div className="flex items-center justify-between my-5">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
            <CurrentIcon className="w-12 h-12" />
          </div>
          <div>
            <div className="flex items-start">
              <span className="text-4xl font-extrabold text-slate-800 dark:text-slate-100">{current.temp}</span>
              <span className="text-lg font-bold text-indigo-500">°C</span>
            </div>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-350">{current.condition}</p>
          </div>
        </div>

        {/* Small weather vitals */}
        <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center">
            <Droplets className="w-3.5 h-3.5 mr-1 text-sky-500" />
            <span>Rain: {current.rainProb}%</span>
          </div>
          <div className="flex items-center">
            <Wind className="w-3.5 h-3.5 mr-1 text-slate-400" />
            <span>Wind: 14 km/h</span>
          </div>
          <div className="flex items-center">
            <Thermometer className="w-3.5 h-3.5 mr-1 text-rose-400" />
            <span>Feels: {current.temp + 1}°C</span>
          </div>
        </div>
      </div>

      {/* 4-Day Forecast Grid */}
      <div className="grid grid-cols-4 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        {weatherData.slice(1).map((w, index) => {
          const Icon = w.icon;
          return (
            <div 
              key={index} 
              className="flex flex-col items-center p-2 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
            >
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">{w.day}</span>
              <Icon className="w-5 h-5 text-indigo-500 dark:text-indigo-400 my-2" />
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{w.temp}°</span>
              <span className="text-[9px] text-sky-500 dark:text-sky-400 font-medium">☔ {w.rainProb}%</span>
            </div>
          );
        })}
      </div>

    </div>
  );
}

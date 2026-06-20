import { 
  Calendar, 
  Map, 
  Activity as ActivityIcon, 
  DollarSign
} from 'lucide-react';
import type { Trip } from '../../types/trip';

interface KPICardsProps {
  trip: Trip;
}

export default function KPICards({ trip }: KPICardsProps) {
  const totalDays = trip.days.length;
  
  const allActivities = trip.days.flatMap(d => d.activities);
  const totalActivities = allActivities.length;
  
  const totalDestinations = trip.destinations.length;
  
  // Budget calculations
  const totalBudget = trip.budgetLimit;
  const totalActualCost = allActivities.reduce((acc, act) => acc + act.actualCost, 0);
  const budgetUtilization = totalBudget > 0 ? (totalActualCost / totalBudget) * 100 : 0;
  
  // Completion status: % of activities with non-zero actual cost (representing they have been locked in/completed)
  const completedActivities = allActivities.filter(a => a.actualCost > 0).length;
  const completionRate = totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0;

  const kpis = [
    {
      title: 'Total Duration',
      value: `${totalDays} Day${totalDays > 1 ? 's' : ''}`,
      desc: `${trip.startDate} to ${trip.endDate}`,
      icon: Calendar,
      gradient: 'from-blue-500 to-indigo-500 text-blue-500'
    },
    {
      title: 'Destinations',
      value: `${totalDestinations} City${totalDestinations !== 1 ? 'ies' : ''}`,
      desc: trip.destinations.map(d => d.city).join(', ') || 'No cities added',
      icon: Map,
      gradient: 'from-emerald-500 to-teal-500 text-emerald-500'
    },
    {
      title: 'Total Activities',
      value: totalActivities.toString(),
      desc: `${completedActivities} locked in (${completionRate}%)`,
      icon: ActivityIcon,
      gradient: 'from-amber-500 to-orange-500 text-amber-500'
    },
    {
      title: 'Budget Spent',
      value: `${trip.currency}${totalActualCost.toLocaleString()}`,
      desc: `Limit: ${trip.currency}${totalBudget.toLocaleString()} (${Math.round(budgetUtilization)}% utilized)`,
      icon: DollarSign,
      gradient: budgetUtilization > 100 ? 'from-rose-500 to-red-500 text-rose-500' : 'from-indigo-500 to-purple-500 text-indigo-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <div 
            key={idx} 
            className="glass-panel p-5 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            {/* Soft decorative background bubble */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-gradient-to-br ${kpi.gradient.replace('text-', 'from-').replace(' ', '-10/10 ')} opacity-10 blur-xl group-hover:scale-125 transition-transform duration-300`} />
            
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {kpi.title}
                </p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                  {kpi.value}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                  {kpi.desc}
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 ${kpi.gradient.split(' ')[2]}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            
            {/* Tiny loading-like bar for decoration indicating progress/level */}
            {kpi.title === 'Budget Spent' && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                <div 
                  className={`h-full rounded-full bg-indigo-500 ${budgetUtilization > 100 ? 'bg-rose-500' : 'bg-indigo-500'}`}
                  style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                />
              </div>
            )}
            
            {kpi.title === 'Total Activities' && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

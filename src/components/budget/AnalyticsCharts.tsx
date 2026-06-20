import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  CartesianGrid
} from 'recharts';
import type { Trip } from '../../types/trip';

interface AnalyticsChartsProps {
  trip: Trip;
}

// Map activity categories to distinct visual pastel colors matching our theme
const CATEGORY_COLORS: Record<string, string> = {
  Food: '#fda4af',           // pastel rose
  Sightseeing: '#7dd3fc',    // pastel sky
  Adventure: '#fde047',      // pastel yellow
  Relaxation: '#5eead4',     // pastel teal
  Nature: '#86efac',         // pastel green
  Shopping: '#c7d2fe',       // pastel lavender
  Transportation: '#94a3b8', // pastel slate
  Accommodation: '#d8b4fe',  // pastel purple
  Nightlife: '#fbcfe8',      // pastel pink
  Culture: '#fdba74',        // pastel orange
};

export default function AnalyticsCharts({ trip }: AnalyticsChartsProps) {
  const allActivities = trip.days.flatMap(d => d.activities);

  // 1. Group actual expenditures by category
  const categoryDataMap = allActivities.reduce((acc, act) => {
    const cost = act.actualCost > 0 ? act.actualCost : act.estimatedCost;
    if (cost > 0) {
      acc[act.category] = (acc[act.category] || 0) + cost;
    }
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryDataMap).map(([name, value]) => ({
    name,
    value,
    color: CATEGORY_COLORS[name] || '#cbd5e1'
  })).sort((a, b) => b.value - a.value);

  // 2. Prepare daily data comparing estimated vs actual costs
  const barData = trip.days.map((day, index) => {
    const dayEst = day.activities.reduce((sum, act) => sum + act.estimatedCost, 0);
    const dayAct = day.activities.reduce((sum, act) => sum + act.actualCost, 0);
    return {
      name: `Day ${index + 1}`,
      Estimated: dayEst,
      Actual: dayAct,
      date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
  });

  const formatTooltipValue = (value: any) => [`${trip.currency}${Number(value).toLocaleString()}`];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Category Expense Breakdown (Pie Chart) */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col h-[340px]">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Expenses by Category</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">Distribution of actual/estimated costs</p>
        </div>

        <div className="flex-1 min-h-0 relative mt-4">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={formatTooltipValue} />
                <Legend 
                  layout="vertical" 
                  align="right" 
                  verticalAlign="middle"
                  iconType="circle"
                  wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-xs text-slate-400">
              No expenses recorded. Add activities with costs to display chart.
            </div>
          )}
        </div>
      </div>

      {/* Daily Cost Trends (Bar Chart) */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col h-[340px]">
        <div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Estimated vs. Actual Spending</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">Daily spending breakdown</p>
        </div>

        <div className="flex-1 min-h-0 mt-4">
          {allActivities.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(200,200,200,0.15)" />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `${trip.currency}${val}`}
                />
                <Tooltip formatter={formatTooltipValue} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                <Bar dataKey="Estimated" fill="#6366f1" radius={[4, 4, 0, 0]} name="Estimated Cost" />
                <Bar dataKey="Actual" fill="#10b981" radius={[4, 4, 0, 0]} name="Actual Cost" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-xs text-slate-400">
              No expenses recorded. Add activities with costs to display chart.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

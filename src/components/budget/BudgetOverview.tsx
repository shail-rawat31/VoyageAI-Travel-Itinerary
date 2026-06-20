import React from 'react';
import type { Trip } from '../../types/trip';
import { useTripStore } from '../../store/useTripStore';
import { Check, AlertTriangle } from 'lucide-react';

interface BudgetOverviewProps {
  trip: Trip;
}

export default function BudgetOverview({ trip }: BudgetOverviewProps) {
  const { updateTrip, updateActivity } = useTripStore();
  const allActivities = trip.days.flatMap(d => d.activities.map(a => ({ ...a, dayId: d.id })));

  const totalBudget = trip.budgetLimit;
  const totalEstimatedCost = allActivities.reduce((acc, act) => acc + act.estimatedCost, 0);
  const totalActualCost = allActivities.reduce((acc, act) => acc + act.actualCost, 0);
  const remainingBudget = totalBudget - totalActualCost;
  const averageDailySpend = trip.days.length > 0 ? totalActualCost / trip.days.length : 0;

  const handleBudgetLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    updateTrip(trip.id, { budgetLimit: value });
  };

  const handleActualCostChange = (dayId: string, activityId: string, valueStr: string) => {
    const value = parseFloat(valueStr) || 0;
    updateActivity(trip.id, dayId, activityId, { actualCost: value });
  };

  const handleEstimatedCostChange = (dayId: string, activityId: string, valueStr: string) => {
    const value = parseFloat(valueStr) || 0;
    updateActivity(trip.id, dayId, activityId, { estimatedCost: value });
  };

  // Check if budget limit is exceeded
  const isOverBudget = totalActualCost > totalBudget;

  return (
    <div className="space-y-6">
      
      {/* Budget Limit Setter & Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Total Budget limit - Editable input card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Trip Budget</span>
            <div className="flex items-center space-x-1 mt-1">
              <span className="text-xl font-extrabold text-slate-700 dark:text-slate-300">{trip.currency}</span>
              <input
                type="number"
                value={trip.budgetLimit === 0 ? '' : trip.budgetLimit}
                onChange={handleBudgetLimitChange}
                placeholder="Set budget limit..."
                className="w-full bg-transparent text-2xl font-black text-slate-800 dark:text-white border-b border-transparent hover:border-slate-350 focus:border-indigo-500 focus:outline-none py-0.5"
                title="Click to edit budget limit"
              />
            </div>
            <p className="text-[10px] text-indigo-500 font-semibold mt-1">
              ✏️ Click value to modify limit
            </p>
          </div>
        </div>

        {/* Total Estimated Cost Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between bg-white dark:bg-slate-900">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Estimated Costs</span>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
              {trip.currency}{totalEstimatedCost.toLocaleString()}
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
              Cumulative planned costs
            </p>
          </div>
        </div>

        {/* Total Actual Costs spent */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex flex-col justify-between bg-white dark:bg-slate-900">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actual Expenditures</span>
            <h3 className={`text-2xl font-black mt-1 ${isOverBudget ? 'text-rose-500 dark:text-rose-400' : 'text-slate-850 dark:text-white'}`}>
              {trip.currency}{totalActualCost.toLocaleString()}
            </h3>
            <div className="flex items-center text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
              <span>Avg. Daily Spend: {trip.currency}{Math.round(averageDailySpend).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Remaining balance budget card */}
        <div className={`glass-panel p-5 rounded-2xl border shadow-sm flex flex-col justify-between transition-colors ${
          isOverBudget 
            ? 'bg-rose-50/20 border-rose-200 dark:bg-rose-950/10 dark:border-rose-900/60' 
            : remainingBudget < 300 
              ? 'bg-amber-50/20 border-amber-200 dark:bg-amber-950/10 dark:border-amber-900/60' 
              : 'bg-white dark:bg-slate-900 border-slate-200/50 dark:border-slate-800/50'
        }`}>
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Remaining Balance</span>
            <h3 className={`text-2xl font-black mt-1 ${remainingBudget < 0 ? 'text-rose-500 font-extrabold' : 'text-emerald-600 dark:text-emerald-450'}`}>
              {remainingBudget < 0 ? '-' : ''}{trip.currency}{Math.abs(remainingBudget).toLocaleString()}
            </h3>
            {isOverBudget ? (
              <p className="text-[10px] text-rose-500 font-bold flex items-center mt-1.5">
                <AlertTriangle className="w-3.5 h-3.5 mr-1 shrink-0" /> Over budget limit!
              </p>
            ) : (
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center mt-1.5">
                <Check className="w-3.5 h-3.5 mr-1 shrink-0" /> Under budget limit
              </p>
            )}
          </div>
        </div>

      </div>

      {/* Spreadsheet Expense log Table */}
      <div className="glass-panel rounded-3xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
        
        {/* Table Header Controls */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between no-print">
          <div>
            <h4 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">Trip Expense Log</h4>
            <p className="text-xs text-slate-500 dark:text-slate-450">Log receipts and adjust actual costs inline</p>
          </div>
          <span className="text-[10px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {allActivities.length} expense items
          </span>
        </div>

        {/* The Expense List Table */}
        <div className="overflow-x-auto">
          {allActivities.length > 0 ? (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-wider">
                  <th className="px-6 py-4">Activity</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Assignee</th>
                  <th className="px-6 py-4">Est. Cost ({trip.currency})</th>
                  <th className="px-6 py-4">Actual Cost ({trip.currency})</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {allActivities.map((act) => {
                  const diff = act.actualCost - act.estimatedCost;
                  const isOver = act.actualCost > act.estimatedCost;
                  const hasActual = act.actualCost > 0;
                  
                  return (
                    <tr 
                      key={act.id} 
                      className="hover:bg-slate-50/35 dark:hover:bg-slate-900/10 transition-colors"
                    >
                      {/* Name / Location */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-800 dark:text-slate-100">{act.title}</div>
                        {act.location && (
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{act.location}</div>
                        )}
                      </td>
                      
                      {/* Category Badge */}
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-350">
                          {act.category}
                        </span>
                      </td>

                      {/* Traveler assigned */}
                      <td className="px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {act.assignedTo || 'Unassigned'}
                      </td>

                      {/* Estimate (Inline editable) */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 max-w-[90px]">
                          <span className="text-slate-400 text-xs">{trip.currency}</span>
                          <input
                            type="number"
                            value={act.estimatedCost === 0 ? '' : act.estimatedCost}
                            onChange={(e) => handleEstimatedCostChange(act.dayId, act.id, e.target.value)}
                            className="w-full bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 px-1 py-0.5 rounded text-slate-800 dark:text-slate-200 border-none font-bold text-sm focus:outline-indigo-500"
                          />
                        </div>
                      </td>

                      {/* Actual (Inline editable) */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 max-w-[90px]">
                          <span className="text-slate-400 text-xs">{trip.currency}</span>
                          <input
                            type="number"
                            value={act.actualCost === 0 ? '' : act.actualCost}
                            onChange={(e) => handleActualCostChange(act.dayId, act.id, e.target.value)}
                            placeholder="0"
                            className="w-full bg-transparent hover:bg-slate-150 dark:hover:bg-slate-800 px-1 py-0.5 rounded text-slate-800 dark:text-slate-250 border-none font-bold text-sm focus:outline-indigo-550"
                          />
                        </div>
                      </td>

                      {/* Spending variance status */}
                      <td className="px-6 py-4 text-xs">
                        {hasActual ? (
                          diff === 0 ? (
                            <span className="text-slate-450 font-semibold">On budget</span>
                          ) : isOver ? (
                            <span className="text-rose-500 font-bold">+{trip.currency}{diff.toLocaleString()} over</span>
                          ) : (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">-{trip.currency}{Math.abs(diff).toLocaleString()} under</span>
                          )
                        ) : (
                          <span className="text-slate-400 italic">Planned</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="text-center p-8 text-slate-400 dark:text-slate-500">
              No expense-related activities. Add activities with estimated costs to log items.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

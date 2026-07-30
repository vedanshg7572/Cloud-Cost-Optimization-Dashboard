import { formatCurrency } from '../../utils/formatters';
import { AlertCircle } from 'lucide-react';

export default function BudgetOverview({ budgets }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {budgets.map(budget => {
        const percent = (budget.currentSpend / budget.amount) * 100;
        const isOver = percent >= 100;
        const isWarning = percent >= 80 && percent < 100;
        
        let colorClass = 'bg-emerald-400';
        if (isWarning) colorClass = 'bg-amber-400';
        if (isOver) colorClass = 'bg-red-500';

        return (
          <div key={budget.id} className="glass-card p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-white">{budget.name}</h3>
              {isOver && <AlertCircle className="w-5 h-5 text-red-500" />}
            </div>
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-3xl font-bold text-white">{formatCurrency(budget.currentSpend)}</p>
                <p className="text-sm text-slate-400">of {formatCurrency(budget.amount)}</p>
              </div>
              <span className={`text-lg font-bold ${isOver ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'}`}>
                {percent.toFixed(1)}%
              </span>
            </div>
            <div className="h-3 bg-brand-card rounded-full overflow-hidden mt-4">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${colorClass}`} 
                style={{ width: `${Math.min(percent, 100)}%` }}
              ></div>
            </div>
            <div className="flex gap-2 mt-4">
              {budget.thresholds.map(t => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 text-slate-300 border border-brand-border">
                  Alert @ {t}%
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

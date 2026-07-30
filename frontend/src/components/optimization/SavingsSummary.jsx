import { formatCurrency } from '../../utils/formatters';
import { PiggyBank } from 'lucide-react';

export default function SavingsSummary({ savings }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="glass-card p-6 md:col-span-1 flex flex-col justify-center items-center text-center border-emerald-500/30 bg-emerald-500/5">
        <PiggyBank className="w-10 h-10 text-emerald-400 mb-4" />
        <p className="text-sm text-slate-400 font-medium mb-1">Total Potential Savings</p>
        <p className="text-3xl font-bold text-emerald-400">{formatCurrency(savings.total)}<span className="text-lg font-normal">/mo</span></p>
      </div>
      <div className="glass-card p-6 md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {savings.byCategory.map(cat => (
          <div key={cat.category} className="p-4 rounded-lg bg-white/5 border border-brand-border flex flex-col justify-center">
            <p className="text-sm text-slate-400 mb-1">{cat.category}</p>
            <p className="text-xl font-bold text-white">{formatCurrency(cat.amount)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

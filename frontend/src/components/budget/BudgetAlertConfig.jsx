import { useState } from 'react';

export default function BudgetAlertConfig() {
  const [amount, setAmount] = useState('');
  
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-white mb-4">Configure New Budget</h3>
      <form className="space-y-4" onSubmit={e => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Budget Name</label>
          <input type="text" className="w-full bg-brand-card border border-brand-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500" placeholder="e.g. Q4 Marketing AWS" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Amount ($)</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full bg-brand-card border border-brand-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500" placeholder="5000" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Alert Thresholds</label>
          <div className="flex gap-4">
            {[50, 75, 90, 100].map(t => (
              <label key={t} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input type="checkbox" className="rounded border-brand-border bg-brand-card text-cyan-500 focus:ring-cyan-500" defaultChecked={t >= 75} />
                {t}%
              </label>
            ))}
          </div>
        </div>
        <button type="submit" className="bg-gradient-brand text-white font-medium px-6 py-2 rounded-lg mt-4 hover:shadow-lg hover:shadow-cyan-500/20 transition-all">
          Create Budget
        </button>
      </form>
    </div>
  );
}

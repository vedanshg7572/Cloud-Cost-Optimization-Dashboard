import { useState } from 'react';
import { Calendar } from 'lucide-react';

export default function ReportGenerator({ onGenerate }) {
  const [type, setType] = useState('daily');

  return (
    <div className="glass-card p-6 flex flex-col md:flex-row items-end gap-4">
      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label>
        <select 
          value={type} 
          onChange={e => setType(e.target.value)}
          className="w-full bg-brand-card border border-brand-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500"
        >
          <option value="daily">Daily Usage</option>
          <option value="weekly">Weekly Summary</option>
          <option value="monthly">Monthly Breakdown</option>
        </select>
      </div>
      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-slate-300 mb-2">Start Date</label>
        <div className="relative">
          <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input type="date" className="w-full bg-brand-card border border-brand-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 css-color-scheme-dark" />
        </div>
      </div>
      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-slate-300 mb-2">End Date</label>
        <div className="relative">
          <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input type="date" className="w-full bg-brand-card border border-brand-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-cyan-500 css-color-scheme-dark" />
        </div>
      </div>
      <button 
        onClick={() => onGenerate(type)}
        className="w-full md:w-auto bg-gradient-brand text-white font-medium px-8 py-2.5 rounded-lg hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
      >
        Generate
      </button>
    </div>
  );
}

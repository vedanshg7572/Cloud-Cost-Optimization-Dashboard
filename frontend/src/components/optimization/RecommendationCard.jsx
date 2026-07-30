import { formatCurrency } from '../../utils/formatters';
import { Zap, AlertTriangle, Info } from 'lucide-react';

export default function RecommendationCard({ rec }) {
  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'High': return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'Medium': return <Zap className="w-5 h-5 text-amber-400" />;
      default: return <Info className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getPriorityClass = (priority) => {
    switch(priority) {
      case 'High': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
  };

  return (
    <div className="glass-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-3 mb-2">
          {getPriorityIcon(rec.priority)}
          <h4 className="text-lg font-bold text-white">{rec.title}</h4>
          <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityClass(rec.priority)}`}>
            {rec.priority} Priority
          </span>
          <span className="px-2 py-1 rounded text-xs font-medium bg-white/5 text-slate-300 border border-brand-border">
            {rec.category}
          </span>
        </div>
        <p className="text-slate-400">{rec.description}</p>
      </div>
      <div className="flex flex-col md:items-end gap-3 w-full md:w-auto">
        <div className="text-left md:text-right">
          <p className="text-sm text-slate-400">Potential Savings</p>
          <p className="text-2xl font-bold text-emerald-400">{formatCurrency(rec.savings)}<span className="text-sm text-slate-400 font-normal">/mo</span></p>
        </div>
        <button className="w-full md:w-auto bg-brand-card hover:bg-white/10 text-white border border-brand-border px-4 py-2 rounded-lg transition-colors text-sm font-medium">
          Apply Fix
        </button>
      </div>
    </div>
  );
}

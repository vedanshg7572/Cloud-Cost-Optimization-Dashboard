import { Loader2 } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[200px] w-full">
      <div className="glass-card p-6 flex flex-col items-center gap-4 animate-pulse-slow">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        <span className="text-slate-300 font-medium">Loading data...</span>
      </div>
    </div>
  );
}

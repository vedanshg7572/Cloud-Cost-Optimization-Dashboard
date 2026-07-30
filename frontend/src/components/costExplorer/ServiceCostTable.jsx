import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function ServiceCostTable({ services }) {
  if (!services) return null;

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-6 border-b border-brand-border">
        <h3 className="text-lg font-bold text-white">Service Breakdown</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-card/50 text-slate-400 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">Service Name</th>
              <th className="px-6 py-4 font-medium">Total Cost</th>
              <th className="px-6 py-4 font-medium">Month over Month</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {services.map((service, idx) => (
              <tr key={idx} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-white font-medium">{service.name}</td>
                <td className="px-6 py-4 text-slate-300">{formatCurrency(service.cost)}</td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-1 ${service.change > 0 ? 'text-red-400' : service.change < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {service.change > 0 ? <TrendingUp className="w-4 h-4" /> : service.change < 0 ? <TrendingDown className="w-4 h-4" /> : null}
                    <span>{formatPercentage(service.change)}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

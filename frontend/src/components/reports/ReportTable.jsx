import { formatCurrency } from '../../utils/formatters';

export default function ReportTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-card/50 text-slate-400 text-sm border-b border-brand-border">
            <tr>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Service</th>
              <th className="px-6 py-4 font-medium">Region</th>
              <th className="px-6 py-4 font-medium text-right">Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-slate-300">{row.date}</td>
                <td className="px-6 py-4 text-white font-medium">{row.service}</td>
                <td className="px-6 py-4 text-slate-300">{row.region}</td>
                <td className="px-6 py-4 text-right font-medium text-white">{formatCurrency(row.cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

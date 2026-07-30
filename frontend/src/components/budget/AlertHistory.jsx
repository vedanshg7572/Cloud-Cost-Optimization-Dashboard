export default function AlertHistory({ alerts }) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-6 border-b border-brand-border">
        <h3 className="text-lg font-bold text-white">Alert History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-card/50 text-slate-400 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Budget</th>
              <th className="px-6 py-4 font-medium">Threshold</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {alerts.map(alert => (
              <tr key={alert.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-slate-300">{new Date(alert.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-white font-medium">{alert.budgetName}</td>
                <td className="px-6 py-4 text-slate-300">{alert.threshold}%</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                    {alert.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

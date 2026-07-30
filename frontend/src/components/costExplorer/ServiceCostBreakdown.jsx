import { Doughnut } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';
import { formatCurrency } from '../../utils/formatters';

export default function ServiceCostBreakdown({ services }) {
  if (!services) return null;

  const chartData = {
    labels: services.map(s => s.name),
    datasets: [{
      data: services.map(s => s.cost),
      backgroundColor: CHART_COLORS,
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const options = {
    ...commonOptions,
    cutout: '75%',
    plugins: {
      legend: { position: 'right', labels: { color: '#cbd5e1', padding: 20, font: { family: 'Inter' } } }
    }
  };

  const total = services.reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <div className="glass-card p-6 relative h-[400px] flex flex-col">
      <h3 className="text-lg font-bold text-white mb-2">Cost Distribution</h3>
      <div className="flex-1 relative">
        <Doughnut data={chartData} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pr-[120px]">
          <span className="text-slate-400 text-sm">Total</span>
          <span className="text-2xl font-bold text-white">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

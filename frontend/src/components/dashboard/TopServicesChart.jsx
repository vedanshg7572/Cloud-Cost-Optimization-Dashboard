import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function TopServicesChart({ services }) {
  if (!services) return null;
  
  const top5 = [...services].sort((a,b) => b.cost - a.cost).slice(0, 5);

  const chartData = {
    labels: top5.map(s => s.name),
    datasets: [
      {
        label: 'Cost',
        data: top5.map(s => s.cost),
        backgroundColor: CHART_COLORS,
        borderRadius: 6,
        borderWidth: 0
      }
    ]
  };

  const options = {
    ...commonOptions,
    indexAxis: 'y',
    plugins: { ...commonOptions.plugins, legend: { display: false } }
  };

  return (
    <div className="glass-card p-6 h-[400px]">
      <h3 className="text-lg font-bold text-white mb-6">Top Services by Cost</h3>
      <Bar data={chartData} options={options} />
    </div>
  );
}

import { Line } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function CostTrendChart({ data }) {
  if (!data) return null;

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Daily Cost',
        data: data.data,
        borderColor: CHART_COLORS[1],
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: CHART_COLORS[1],
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: CHART_COLORS[1],
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const options = {
    ...commonOptions,
    plugins: { ...commonOptions.plugins, legend: { display: false } }
  };

  return (
    <div className="glass-card p-6 h-[400px]">
      <h3 className="text-lg font-bold text-white mb-6">30-Day Cost Trend</h3>
      <Line data={chartData} options={options} />
    </div>
  );
}

import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function DailySpendingChart({ data }) {
  if (!data) return null;

  const chartData = {
    labels: data.labels,
    datasets: [{
      label: 'Daily Spend',
      data: data.data,
      backgroundColor: CHART_COLORS[0],
      borderRadius: 4
    }]
  };

  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">Daily Spending (14 Days)</h3>
      <Bar data={chartData} options={commonOptions} />
    </div>
  );
}

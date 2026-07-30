import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function MonthlySpendingChart({ data }) {
  if (!data) return null;

  const chartData = {
    labels: data.labels,
    datasets: [{
      label: 'Monthly Spend',
      data: data.data,
      backgroundColor: CHART_COLORS[6],
      borderRadius: 4
    }]
  };

  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">Monthly Spending (6 Months)</h3>
      <Bar data={chartData} options={commonOptions} />
    </div>
  );
}

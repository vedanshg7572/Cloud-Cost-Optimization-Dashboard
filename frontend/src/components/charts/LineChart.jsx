import { Line } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function LineChart({ data, title }) {
  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
      <Line 
        data={{
          labels: data.labels,
          datasets: [{
            label: 'Dataset 1',
            data: data.data,
            borderColor: CHART_COLORS[2],
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4
          }]
        }} 
        options={commonOptions} 
      />
    </div>
  );
}

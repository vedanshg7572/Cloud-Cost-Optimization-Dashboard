import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function BarChart({ data, title }) {
  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
      <Bar 
        data={{
          labels: data.labels,
          datasets: [{ label: 'Value', data: data.data, backgroundColor: CHART_COLORS[3], borderRadius: 4 }]
        }} 
        options={commonOptions} 
      />
    </div>
  );
}

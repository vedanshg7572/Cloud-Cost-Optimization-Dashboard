import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function ServiceCostChart({ services }) {
  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">Service Costs</h3>
      <Bar 
        data={{
          labels: services.map(s => s.name),
          datasets: [{ label: 'Cost', data: services.map(s => s.cost), backgroundColor: CHART_COLORS, borderRadius: 4 }]
        }} 
        options={{ ...commonOptions, indexAxis: 'y' }} 
      />
    </div>
  );
}

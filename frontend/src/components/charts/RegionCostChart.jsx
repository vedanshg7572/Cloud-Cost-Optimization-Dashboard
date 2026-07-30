import { Bar } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function RegionCostChart({ regions }) {
  return (
    <div className="glass-card p-6 h-[300px]">
      <h3 className="text-lg font-bold text-white mb-4">Cost by Region</h3>
      <Bar 
        data={{
          labels: regions.map(r => r.name),
          datasets: [{ label: 'Cost', data: regions.map(r => r.cost), backgroundColor: CHART_COLORS[5], borderRadius: 4 }]
        }} 
        options={commonOptions} 
      />
    </div>
  );
}

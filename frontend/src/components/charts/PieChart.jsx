import { Pie } from 'react-chartjs-2';
import { commonOptions, CHART_COLORS } from '../../utils/chartConfig';

export default function PieChart({ data, title }) {
  return (
    <div className="glass-card p-6 h-[300px] flex flex-col items-center">
      <h3 className="text-lg font-bold text-white mb-4 w-full text-left">{title}</h3>
      <div className="w-full h-full pb-4">
        <Pie 
          data={{
            labels: data.labels,
            datasets: [{ data: data.data, backgroundColor: CHART_COLORS, borderWidth: 0 }]
          }} 
          options={{...commonOptions, plugins: { legend: { position: 'right' } }}} 
        />
      </div>
    </div>
  );
}

import { useCosts } from '../hooks/useCosts';
import LineChart from '../components/charts/LineChart';
import PieChart from '../components/charts/PieChart';
import BarChart from '../components/charts/BarChart';
import MonthlyComparisonChart from '../components/charts/MonthlyComparisonChart';
import RegionCostChart from '../components/charts/RegionCostChart';
import ServiceCostChart from '../components/charts/ServiceCostChart';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Charts() {
  const { data: daily, loading: dLoad } = useCosts('daily');
  const { data: monthly, loading: mLoad } = useCosts('monthly');
  const { data: services, loading: sLoad } = useCosts('service');
  const { data: regions, loading: rLoad } = useCosts('region');

  if (dLoad || mLoad || sLoad || rLoad) return <LoadingSpinner />;

  const mockComparison = {
    labels: ['Compute', 'Storage', 'Database', 'Network'],
    current: [4200, 1800, 2500, 900],
    previous: [3900, 1750, 2600, 850]
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Chart Gallery</h1>
        <p className="text-slate-400">Visualizations of your cloud infrastructure.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LineChart data={daily} title="Daily Usage Trend" />
        <BarChart data={monthly} title="Monthly Spend" />
        <PieChart data={{labels: regions.map(r=>r.name), data: regions.map(r=>r.cost)}} title="Cost by Region" />
        <ServiceCostChart services={services} />
        <MonthlyComparisonChart data={mockComparison} title="MoM Service Comparison" />
        <RegionCostChart regions={regions} />
      </div>
    </div>
  );
}

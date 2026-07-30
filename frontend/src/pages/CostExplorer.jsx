import { useCosts } from '../hooks/useCosts';
import ServiceCostTable from '../components/costExplorer/ServiceCostTable';
import ServiceCostBreakdown from '../components/costExplorer/ServiceCostBreakdown';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function CostExplorer() {
  const { data: services, loading } = useCosts('service');

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Cost Explorer</h1>
        <p className="text-slate-400">Deep dive into your service usage and costs.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ServiceCostBreakdown services={services} />
        </div>
        <div className="lg:col-span-2">
          <ServiceCostTable services={services} />
        </div>
      </div>
    </div>
  );
}

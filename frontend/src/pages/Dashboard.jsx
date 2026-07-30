import { useCosts } from '../hooks/useCosts';
import CostSummaryCards from '../components/dashboard/CostSummaryCards';
import CostTrendChart from '../components/dashboard/CostTrendChart';
import TopServicesChart from '../components/dashboard/TopServicesChart';
import DailySpendingChart from '../components/dashboard/DailySpendingChart';
import MonthlySpendingChart from '../components/dashboard/MonthlySpendingChart';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Dashboard() {
  const { data: summary, loading: sumLoad } = useCosts('summary');
  const { data: daily, loading: dailyLoad } = useCosts('daily');
  const { data: monthly, loading: monthLoad } = useCosts('monthly');
  const { data: services, loading: servLoad } = useCosts('service');

  if (sumLoad || dailyLoad || monthLoad || servLoad) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-slate-400">Welcome back. Here's what's happening with your cloud spend.</p>
      </div>
      
      <CostSummaryCards data={summary} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CostTrendChart data={daily} />
        </div>
        <div className="lg:col-span-1">
          <TopServicesChart services={services} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DailySpendingChart data={daily} />
        <MonthlySpendingChart data={monthly} />
      </div>
    </div>
  );
}

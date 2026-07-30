import { DollarSign, Calendar, Clock, Activity } from 'lucide-react';
import StatCard from '../common/StatCard';
import { formatCurrency } from '../../utils/formatters';

export default function CostSummaryCards({ data }) {
  if (!data) return null;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Total Monthly Cost" 
        value={formatCurrency(data.totalMonthly)} 
        icon={DollarSign} 
        trend={data.trend} 
      />
      <StatCard 
        title="Today's Cost" 
        value={formatCurrency(data.today)} 
        icon={Clock} 
      />
      <StatCard 
        title="Last Month" 
        value={formatCurrency(data.lastMonth)} 
        icon={Calendar} 
      />
      <StatCard 
        title="Forecast (End of Month)" 
        value={formatCurrency(data.forecast)} 
        icon={Activity} 
      />
    </div>
  );
}

import { useBudgets } from '../hooks/useBudgets';
import BudgetOverview from '../components/budget/BudgetOverview';
import BudgetAlertConfig from '../components/budget/BudgetAlertConfig';
import AlertHistory from '../components/budget/AlertHistory';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Budgets() {
  const { budgets, alerts, loading } = useBudgets();

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Budgets & Alerts</h1>
        <p className="text-slate-400">Monitor spending limits and configure threshold alerts.</p>
      </div>
      
      <BudgetOverview budgets={budgets} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <BudgetAlertConfig />
        </div>
        <div className="lg:col-span-2">
          <AlertHistory alerts={alerts} />
        </div>
      </div>
    </div>
  );
}

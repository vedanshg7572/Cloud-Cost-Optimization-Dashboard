import { useState, useEffect } from 'react';
import { optimizationService } from '../services/optimizationService';
import SavingsSummary from '../components/optimization/SavingsSummary';
import RecommendationList from '../components/optimization/RecommendationList';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Optimization() {
  const [savings, setSavings] = useState(null);
  const [recs, setRecs] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      optimizationService.getSavings(),
      optimizationService.getRecommendations()
    ]).then(([s, r]) => {
      setSavings(s);
      setRecs(r);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Cost Optimization</h1>
        <p className="text-slate-400">Actionable recommendations to reduce your cloud bill.</p>
      </div>
      
      <SavingsSummary savings={savings} />
      <RecommendationList recommendations={recs} />
    </div>
  );
}

import { useState, useEffect } from 'react';
import { budgetService } from '../services/budgetService';

export const useBudgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const b = await budgetService.getBudgets();
      const a = await budgetService.getAlerts();
      setBudgets(b);
      setAlerts(a);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  return { budgets, alerts, loading, error, refetch: fetchBudgets };
};

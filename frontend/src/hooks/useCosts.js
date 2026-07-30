import { useState, useEffect } from 'react';
import { costService } from '../services/costService';

export const useCosts = (type = 'summary') => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let res;
        switch (type) {
          case 'summary': res = await costService.getSummary(); break;
          case 'daily': res = await costService.getDailyCosts(); break;
          case 'monthly': res = await costService.getMonthlyCosts(); break;
          case 'service': res = await costService.getByService(); break;
          case 'region': res = await costService.getByRegion(); break;
          default: res = await costService.getSummary();
        }
        setData(res);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [type]);

  return { data, loading, error };
};

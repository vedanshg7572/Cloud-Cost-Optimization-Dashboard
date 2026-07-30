import { useState, useEffect } from 'react';
import { reportService } from '../services/reportService';
import ReportGenerator from '../components/reports/ReportGenerator';
import ReportTable from '../components/reports/ReportTable';
import ExportButtons from '../components/reports/ExportButtons';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReport = async (type = 'daily') => {
    setLoading(true);
    const res = await (type === 'daily' ? reportService.getDailyReport() : type === 'weekly' ? reportService.getWeeklyReport() : reportService.getMonthlyReport());
    setData(res);
    setLoading(false);
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Reports & Exports</h1>
          <p className="text-slate-400">Generate detailed cost reports for accounting.</p>
        </div>
        <ExportButtons onExportPDF={reportService.exportPDF} onExportCSV={reportService.exportCSV} />
      </div>
      
      <ReportGenerator onGenerate={fetchReport} />
      
      {loading ? <LoadingSpinner /> : <ReportTable data={data} />}
    </div>
  );
}

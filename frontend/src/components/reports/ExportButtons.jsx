import { Download, FileText, FileSpreadsheet } from 'lucide-react';

export default function ExportButtons({ onExportPDF, onExportCSV }) {
  return (
    <div className="flex gap-3">
      <button 
        onClick={onExportPDF}
        className="flex items-center gap-2 bg-brand-card hover:bg-white/10 text-white border border-brand-border px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        <FileText className="w-4 h-4 text-red-400" />
        Export PDF
      </button>
      <button 
        onClick={onExportCSV}
        className="flex items-center gap-2 bg-brand-card hover:bg-white/10 text-white border border-brand-border px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
        Export CSV
      </button>
    </div>
  );
}

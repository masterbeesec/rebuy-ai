import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  FileSpreadsheet, 
  Download, 
  FileText, 
  Calendar, 
  CheckCircle2, 
  Filter, 
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ExportReportingView: React.FC = () => {
  const { currentTenant, customers, orders, campaigns } = useReBuy();
  const [reportFormat, setReportFormat] = useState<'csv' | 'json' | 'pdf'>('csv');
  const [dateRange, setDateRange] = useState<string>('last_30_days');
  const [includePII, setIncludePII] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const handleExport = () => {
    if (reportFormat === 'csv') {
      const headers = ['Customer Name', 'Phone', 'Segment', 'RFM Score', 'Total Orders', 'Total Spent', 'Churn Probability', 'Loyalty Balance'];
      const rows = customers.map(c => [
        `"${c.name}"`,
        `"${includePII ? c.phone : c.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}"`,
        `"${c.segment}"`,
        `"${c.rfmScore.combinedScore}"`,
        c.totalOrders,
        c.totalSpent,
        (c.churnProbability * 100).toFixed(1) + '%',
        c.loyaltyPoints
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ReBuy_AI_${currentTenant.name.replace(/\s+/g, '_')}_Retention_Report.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (reportFormat === 'json') {
      const dataStr = JSON.stringify({
        tenant: currentTenant.name,
        currency: currentTenant.currency,
        generatedAt: new Date().toISOString(),
        customersSummary: {
          totalCustomers: customers.length,
          totalSpent: customers.reduce((a, b) => a + b.totalSpent, 0),
          averageChurnRisk: (customers.reduce((a, b) => a + b.churnProbability, 0) / customers.length).toFixed(2),
        },
        customers: customers.map(c => ({
          id: c.id,
          name: c.name,
          segment: c.segment,
          rfmCombined: c.rfmScore.combinedScore,
          churnProb: c.churnProbability,
          totalSpent: c.totalSpent,
          loyaltyPoints: c.loyaltyPoints,
        })),
        campaigns: campaigns.map(c => ({
          name: c.name,
          targetSegment: c.targetSegment,
          recoveredRevenue: c.stats?.netIncrementalRevenue || 0,
          roi: c.stats?.roi || 0,
        }))
      }, null, 2);

      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ReBuy_AI_${currentTenant.name.replace(/\s+/g, '_')}_Analytics.json`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // PDF format preview simulation
      window.print();
    }

    setExportSuccess(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setExportSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Executive Reporting & Export Studio
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Export granular customer retention metrics, RFM score distributions, and campaign ROI data for executive reporting.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 transition shrink-0"
        >
          <Download className="h-4 w-4" />
          <span>Export {reportFormat.toUpperCase()} File</span>
        </button>
      </div>

      {exportSuccess && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Executive report exported successfully. PII redaction policy applied.</span>
        </div>
      )}

      {/* Export Configuration Form & Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Settings */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
            Export Parameters
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Export Format</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'csv', label: 'CSV Spreadsheet' },
                { id: 'json', label: 'JSON Dataset' },
                { id: 'pdf', label: 'PDF Print' }
              ].map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setReportFormat(fmt.id as any)}
                  className={`rounded-xl py-2 text-xs font-bold transition border ${
                    reportFormat === fmt.id
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Reporting Period</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:outline-none"
            >
              <option value="last_30_days">Last 30 Days (Active Month)</option>
              <option value="last_90_days">Last Quarter (90 Days)</option>
              <option value="year_to_date">Year to Date (2026)</option>
              <option value="lifetime">Full Lifetime History</option>
            </select>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-2 border border-slate-100">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800">Unmask PII Phone / Email</span>
              <input
                type="checkbox"
                checked={includePII}
                onChange={(e) => setIncludePII(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
            </div>
            <p className="text-[11px] text-slate-500">
              When disabled, phone numbers are masked (<code className="text-slate-700">+88017****5678</code>) according to privacy and data protection standards.
            </p>
          </div>
        </div>

        {/* Right: Data Preview Table */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-900">Live Export Preview ({customers.length} Rows)</span>
            <span className="text-[10px] text-slate-400 font-mono">Tenant: {currentTenant.name}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-semibold">
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Segment</th>
                  <th className="pb-2 text-center">RFM</th>
                  <th className="pb-2 text-right">Spent</th>
                  <th className="pb-2 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2 font-medium text-slate-900">
                      {c.name}
                      <span className="block text-[10px] text-slate-400">
                        {includePII ? c.phone : c.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-700">
                        {c.segment}
                      </span>
                    </td>
                    <td className="py-2 text-center font-mono font-bold text-slate-700">
                      {c.rfmScore.combinedScore}
                    </td>
                    <td className="py-2 text-right font-bold text-slate-800">
                      {currentTenant.currencySymbol}{c.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-2 text-right font-semibold text-indigo-600">
                      {c.loyaltyPoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { Customer, CustomerSegment } from '../types';
import { 
  Users, 
  Search, 
  Filter, 
  Sparkles, 
  AlertTriangle, 
  Award, 
  Clock, 
  DollarSign, 
  Send, 
  Gift, 
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

interface RFMProps {
  setActiveTab: (tab: string) => void;
}

export const RFMIntelligenceView: React.FC<RFMProps> = ({ setActiveTab }) => {
  const { 
    currentTenant, 
    customers, 
    selectedCustomer, 
    setSelectedCustomer, 
    adjustPoints,
    recalculateAllRFM 
  } = useReBuy();

  const [segmentFilter, setSegmentFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [pointAdjustmentModalOpen, setPointAdjustmentModalOpen] = useState<boolean>(false);
  const [bonusPointsInput, setBonusPointsInput] = useState<number>(100);
  const [adjustmentNote, setAdjustmentNote] = useState<string>('Special VIP retention reward');

  const filteredCustomers = customers.filter(c => {
    const matchesSegment = segmentFilter === 'All' || c.segment === segmentFilter;
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSegment && matchesSearch;
  });

  const segmentCounts: Record<string, number> = {
    All: customers.length,
    VIP: customers.filter(c => c.segment === 'VIP').length,
    Loyal: customers.filter(c => c.segment === 'Loyal').length,
    'Potential VIP': customers.filter(c => c.segment === 'Potential VIP').length,
    New: customers.filter(c => c.segment === 'New').length,
    'At Risk': customers.filter(c => c.segment === 'At Risk').length,
    Dormant: customers.filter(c => c.segment === 'Dormant').length,
    Lost: customers.filter(c => c.segment === 'Lost').length,
  };

  const handleGrantBonus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    adjustPoints(selectedCustomer.id, bonusPointsInput, adjustmentNote, 'bonus');
    setPointAdjustmentModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              RFM Customer Intelligence & Churn AI
            </h1>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
              Deterministic Quintile Scoring
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Recency ($R$), Frequency ($F$), Monetary ($M$) intelligence model. Segment customers dynamically and prevent revenue loss.
          </p>
        </div>

        <button
          onClick={recalculateAllRFM}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 shadow-2xs transition shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Recalculate RFM Scores</span>
        </button>
      </div>

      {/* Segment Pill Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'VIP', 'Loyal', 'Potential VIP', 'New', 'At Risk', 'Dormant', 'Lost'].map((seg) => {
          const isSelected = segmentFilter === seg;
          const count = segmentCounts[seg] || 0;
          return (
            <button
              key={seg}
              onClick={() => setSegmentFilter(seg)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition shadow-2xs ${
                isSelected
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{seg}</span>
              <span className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                isSelected ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-100 text-slate-600'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Grid: Table & Customer 360 Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Customer Data Table */}
        <div className="lg:col-span-7 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by customer name, phone number (+880...), or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-2xs"
            />
          </div>

          {/* Customer Table */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-3">Segment</th>
                    <th className="py-3 px-3 text-center">RFM Score</th>
                    <th className="py-3 px-3 text-right">Orders / Spent</th>
                    <th className="py-3 px-3 text-right">Churn Risk</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCustomers.map((cust) => {
                    const isSelected = selectedCustomer?.id === cust.id;
                    return (
                      <tr 
                        key={cust.id}
                        onClick={() => setSelectedCustomer(cust)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-indigo-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{cust.name}</div>
                          <div className="text-[11px] text-slate-500">{cust.phone}</div>
                        </td>

                        <td className="py-3 px-3">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            cust.segment === 'VIP'
                              ? 'bg-purple-100 text-purple-800'
                              : cust.segment === 'Loyal'
                              ? 'bg-blue-100 text-blue-800'
                              : cust.segment === 'Potential VIP'
                              ? 'bg-indigo-100 text-indigo-800'
                              : cust.segment === 'At Risk'
                              ? 'bg-amber-100 text-amber-800'
                              : cust.segment === 'Dormant'
                              ? 'bg-orange-100 text-orange-800'
                              : cust.segment === 'Lost'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {cust.segment}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-center">
                          <span className="font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded text-[11px]">
                            {cust.rfmScore.combinedScore}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <div className="font-semibold text-slate-800">
                            {currentTenant.currencySymbol}{cust.totalSpent.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {cust.totalOrders} {cust.totalOrders === 1 ? 'order' : 'orders'} • {cust.daysSinceLastPurchase}d ago
                          </div>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <div className={`font-bold ${
                            cust.churnProbability > 0.7 
                              ? 'text-rose-600' 
                              : cust.churnProbability > 0.3 
                              ? 'text-amber-600' 
                              : 'text-emerald-600'
                          }`}>
                            {(cust.churnProbability * 100).toFixed(0)}%
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Buy prob: {(cust.purchaseProbabilityNext30d * 100).toFixed(0)}%
                          </div>
                        </td>

                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCustomer(cust);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-indigo-600 hover:bg-indigo-50"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Selected Customer 360 & AI Explainability Panel */}
        <div className="lg:col-span-5">
          {selectedCustomer ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
              {/* Customer Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900">{selectedCustomer.name}</h2>
                    <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                      Tier: {selectedCustomer.loyaltyTier}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedCustomer.phone} • {selectedCustomer.location}
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black text-indigo-600">
                    {selectedCustomer.loyaltyPoints} pts
                  </div>
                  <span className="text-[10px] text-slate-400">Loyalty Balance</span>
                </div>
              </div>

              {/* RFM Score Matrix Breakdown */}
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  RFM Quintile Breakdown ({selectedCustomer.rfmScore.combinedScore})
                </h3>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Recency (R)</span>
                    <span className="text-sm font-bold text-indigo-600">{selectedCustomer.rfmScore.recencyScore}/5</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{selectedCustomer.daysSinceLastPurchase}d ago</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Frequency (F)</span>
                    <span className="text-sm font-bold text-indigo-600">{selectedCustomer.rfmScore.frequencyScore}/5</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{selectedCustomer.totalOrders} orders</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">Monetary (M)</span>
                    <span className="text-sm font-bold text-indigo-600">{selectedCustomer.rfmScore.monetaryScore}/5</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{currentTenant.currencySymbol}{selectedCustomer.totalSpent.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* AI Churn Explainability Box */}
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <span>AI Predictive Diagnosis & Risk Factors</span>
                </div>

                <div className="space-y-1.5">
                  {selectedCustomer.aiExplainability.churnRiskFactors.map((factor, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-indigo-100 text-xs">
                  <span className="font-semibold text-slate-900">Recommended Action: </span>
                  <span className="text-slate-700">{selectedCustomer.aiExplainability.recommendedAction}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setPointAdjustmentModalOpen(true)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs"
                >
                  <Gift className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Grant Points</span>
                </button>

                <button
                  onClick={() => setActiveTab('campaigns')}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 shadow-2xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Offer</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-400 text-xs">
              Select any customer from the table to view real-time 360 metrics & AI explainability.
            </div>
          )}
        </div>
      </div>

      {/* Point Grant Modal */}
      {pointAdjustmentModalOpen && selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Grant Bonus Loyalty Points
              </h3>
              <button 
                onClick={() => setPointAdjustmentModalOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGrantBonus} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Customer</label>
                <div className="font-bold text-slate-900 bg-slate-50 p-2 rounded-lg">
                  {selectedCustomer.name} ({selectedCustomer.phone})
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Bonus Points Amount</label>
                <input
                  type="number"
                  value={bonusPointsInput}
                  onChange={(e) => setBonusPointsInput(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:outline-none"
                  min="10"
                  max="5000"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Audit Reason / Note</label>
                <input
                  type="text"
                  value={adjustmentNote}
                  onChange={(e) => setAdjustmentNote(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPointAdjustmentModalOpen(false)}
                  className="rounded-lg px-3 py-1.5 font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-4 py-1.5 font-semibold text-white hover:bg-indigo-700"
                >
                  Record in Ledger & Credit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  Gift, 
  Award, 
  History, 
  Tag, 
  PlusCircle, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const LoyaltyLedgerView: React.FC = () => {
  const { 
    currentTenant, 
    loyaltyLedger, 
    rewards, 
    customers, 
    redeemReward, 
    adjustPoints 
  } = useReBuy();

  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || '');
  const [redemptionResult, setRedemptionResult] = useState<{ success: boolean; message: string; couponCode?: string } | null>(null);

  const targetCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];

  const handleRedeem = (rewardId: string) => {
    if (!targetCustomer) return;
    const res = redeemReward(targetCustomer.id, rewardId);
    setRedemptionResult(res);
    setTimeout(() => {
      setRedemptionResult(null);
    }, 6000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Loyalty Points Engine & Immutable Ledger
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Transaction-based points ledger. Never directly mutate customer balances without a cryptographically traceable audit entry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs text-indigo-900 font-semibold">
            Rule: {currentTenant.currencySymbol}100 = {currentTenant.loyaltyEarnRate} Points
          </div>
        </div>
      </div>

      {/* Customer Loyalty Simulator Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-900">Active Customer Loyalty Context:</span>
            <select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none"
            >
              {customers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} — Balance: {c.loyaltyPoints} pts ({c.loyaltyTier} Tier)
                </option>
              ))}
            </select>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-500">Available to Redeem: </span>
            <span className="text-base font-black text-indigo-600">{targetCustomer?.loyaltyPoints} Points</span>
          </div>
        </div>

        {/* Redemption Alert Feedback */}
        {redemptionResult && (
          <div className={`rounded-xl p-3.5 text-xs flex items-center gap-2 border ${
            redemptionResult.success
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}>
            {redemptionResult.success ? <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> : <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />}
            <div>
              <span className="font-bold">{redemptionResult.message}</span>
              {redemptionResult.couponCode && (
                <div className="mt-1 font-mono font-bold text-sm text-emerald-900 bg-emerald-100/70 px-2 py-0.5 rounded inline-block">
                  Coupon: {redemptionResult.couponCode}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Reward Catalog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rewards.map((rew) => {
            const canAfford = (targetCustomer?.loyaltyPoints || 0) >= rew.pointsRequired;
            return (
              <div 
                key={rew.id}
                className={`rounded-xl border p-4 space-y-3 transition ${
                  canAfford 
                    ? 'border-indigo-100 bg-white hover:border-indigo-300 shadow-2xs' 
                    : 'border-slate-200 bg-slate-50/60 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                    <Tag className="h-4 w-4" />
                  </div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                    {rew.pointsRequired} pts
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-900">{rew.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Min order: {currentTenant.currencySymbol}{rew.minOrderValue} • Valid {rew.expiryDays}d
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRedeem(rew.id)}
                  disabled={!canAfford}
                  className={`w-full rounded-lg py-2 text-xs font-bold transition shadow-xs ${
                    canAfford
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {canAfford ? 'Redeem for Customer' : 'Insufficient Points'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Immutable Loyalty Ledger Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Immutable Loyalty Ledger (PostgreSQL RLS Protected)
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Table: loyalty_ledger
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                <th className="py-2.5 px-3">Transaction ID</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3 text-right">Points Delta</th>
                <th className="py-2.5 px-3 text-right">Balance After</th>
                <th className="py-2.5 px-3">Audit Note</th>
                <th className="py-2.5 px-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loyaltyLedger.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">
                    {entry.id}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-900">
                    {entry.customerName}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      entry.type === 'earned' || entry.type === 'bonus'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {entry.type === 'earned' || entry.type === 'bonus' ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownLeft className="h-3 w-3" />
                      )}
                      {entry.type}
                    </span>
                  </td>
                  <td className={`py-2.5 px-3 text-right font-bold ${
                    entry.points > 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {entry.points > 0 ? `+${entry.points}` : entry.points}
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-slate-900">
                    {entry.balanceAfter} pts
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 max-w-[280px] truncate">
                    {entry.note}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-400 font-mono text-[10px]">
                    {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

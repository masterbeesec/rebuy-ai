import React from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Percent, 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertCircle, 
  Sparkles, 
  Zap, 
  RefreshCw, 
  Download, 
  ShieldCheck,
  CheckCircle2,
  Activity,
  BarChart3
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DashboardViewProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ setActiveTab }) => {
  const { 
    currentTenant, 
    customers, 
    orders, 
    campaigns, 
    clusterMetrics, 
    simulateShopifyWebhook,
    recalculateRFMScores 
  } = useReBuy();

  // Metrics computation
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const repeatOrders = orders.filter(o => o.isRepeatOrder);
  const repeatRevenue = repeatOrders.reduce((acc, o) => acc + o.totalAmount, 0);
  const repeatRate = orders.length > 0 ? (repeatOrders.length / orders.length) * 100 : 0;
  const atRiskCustomers = customers.filter(c => c.churnProbability > 0.6);
  const atRiskRevenue = atRiskCustomers.reduce((acc, c) => acc + c.totalSpent, 0);
  const avgOrderValue = orders.length > 0 ? (totalRevenue / orders.length) : 0;

  const handleSimulatePurchase = () => {
    simulateShopifyWebhook('order_created');
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-5">
      {/* 4-Column KPI Cards - High Density Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Retention ROI Card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            Retention ROI
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {currentTenant.currencySymbol}{currentTenant.recoveredRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+14.2% vs prev. month</span>
          </div>
        </div>

        {/* Avg Order Value Card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            Avg. Order Value (AOV)
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {currentTenant.currencySymbol}{Math.round(avgOrderValue).toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-xs text-indigo-600 font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI-Driven Lift: +22%</span>
          </div>
        </div>

        {/* Recurring / Repeat Revenue */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            Repeat Purchase Rate
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {repeatRate.toFixed(1)}%
          </div>
          <div className="text-xs text-slate-500 font-medium font-mono">
            {repeatOrders.length} of {orders.length} orders
          </div>
        </div>

        {/* Cluster / API Latency */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
            API Read Latency
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {clusterMetrics.p99LatencyMs}ms
          </div>
          <div className="flex items-center justify-between text-xs text-blue-600 font-medium font-mono">
            <span>P99 &lt; 25ms SLA</span>
            <span className="text-emerald-600">99.99% UP</span>
          </div>
        </div>
      </div>

      {/* Main 12-Column High-Density Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 8-Column: ROI Attribution & Visual Chart Breakdown */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-xs">
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-indigo-600" />
                <h3 className="text-xs font-bold uppercase tracking-tight text-slate-700">
                  ROI Attribution & Campaign Performance
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setActiveTab('export')}
                  className="px-2.5 py-1 bg-white hover:bg-slate-50 rounded text-[10px] border border-slate-200 font-medium text-slate-600 transition"
                >
                  CSV
                </button>
                <button 
                  onClick={() => setActiveTab('export')}
                  className="px-2.5 py-1 bg-white hover:bg-slate-50 rounded text-[10px] border border-slate-200 font-medium text-slate-600 transition"
                >
                  PDF
                </button>
              </div>
            </div>

            {/* Visual Attribution Bars */}
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-6 h-36 items-end gap-3 px-4 pb-2 border-b border-slate-100">
                <div className="bg-slate-100 rounded-t h-[55%] relative group hover:bg-slate-200 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-slate-500 font-bold">৳32k</div>
                </div>
                <div className="bg-indigo-200 rounded-t h-[45%] relative group hover:bg-indigo-300 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-indigo-700 font-bold">৳48k</div>
                </div>
                <div className="bg-indigo-400 rounded-t h-[80%] relative group hover:bg-indigo-500 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-indigo-800 font-bold">৳92k</div>
                </div>
                <div className="bg-indigo-600 rounded-t h-[95%] relative group hover:bg-indigo-700 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-indigo-900 font-bold">৳145k</div>
                </div>
                <div className="bg-indigo-500 rounded-t h-[70%] relative group hover:bg-indigo-600 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-indigo-800 font-bold">৳84k</div>
                </div>
                <div className="bg-emerald-500 rounded-t h-[60%] relative group hover:bg-emerald-600 transition">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-emerald-800 font-bold">৳68k</div>
                </div>
              </div>

              {/* Attribution Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="text-slate-400 text-[10px] border-b border-slate-100 uppercase font-semibold">
                    <tr>
                      <th className="text-left pb-2 font-medium">Campaign Source</th>
                      <th className="text-left pb-2 font-medium">Channel</th>
                      <th className="text-right pb-2 font-medium">Target</th>
                      <th className="text-right pb-2 font-medium">Recovered Rev</th>
                      <th className="text-right pb-2 font-medium">ROI Lift</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {campaigns.map((camp) => (
                      <tr key={camp.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 font-semibold text-slate-800">
                          {camp.name}
                        </td>
                        <td className="py-2.5">
                          <span className="font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 uppercase">
                            {camp.channel}
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-medium text-slate-600">
                          {camp.targetSegment}
                        </td>
                        <td className="py-2.5 text-right font-bold text-emerald-600">
                          {currentTenant.currencySymbol}{camp.stats?.netIncrementalRevenue.toLocaleString() || '0'}
                        </td>
                        <td className="py-2.5 text-right font-mono font-bold text-indigo-600">
                          {camp.stats?.roi.toFixed(1)}x
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* At-Risk Retention Warning Section */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-500" />
                <h3 className="text-xs font-bold uppercase tracking-tight text-slate-800">
                  High Churn Risk Customers ({atRiskCustomers.length})
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('campaigns')}
                className="text-xs text-indigo-600 font-semibold hover:text-indigo-800 transition"
              >
                Launch Win-Back &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {atRiskCustomers.slice(0, 4).map((cust) => (
                <div 
                  key={cust.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800 block">{cust.name}</span>
                    <span className="text-[11px] text-slate-400 font-mono">{cust.daysSinceLastPurchase}d inactive • {cust.segment}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-rose-600 block">
                      {Math.round(cust.churnProbability * 100)}% Churn
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono font-semibold">
                      {currentTenant.currencySymbol}{cust.totalSpent.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4-Column Sidebar: Dark Accent Onboarding & Live System Status */}
        <div className="lg:col-span-4 space-y-4">
          {/* Dark Accent Onboarding Card */}
          <div className="bg-indigo-900 text-white rounded-xl p-5 shadow-lg border border-white/10 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                  Platform Setup Progress
                </h3>
                <p className="text-[11px] text-indigo-200 mt-0.5">Automated repeat-sales pipeline</p>
              </div>
              <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded font-bold">
                85%
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-400 text-indigo-950 flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
                <span className="text-xs opacity-90">Shopify Webhook Ingress (orders/create)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-400 text-indigo-950 flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
                <span className="text-xs opacity-90">MongoDB ESR Indexes & Shard Routing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-400 text-indigo-950 flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
                <span className="text-xs opacity-90">PostgreSQL Immutable Loyalty Ledger</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center text-[10px]">
                  •
                </div>
                <span className="text-xs opacity-90">Automated SMS & WhatsApp AI Retargeting</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button 
                onClick={handleSimulatePurchase}
                className="flex-1 bg-white text-indigo-900 text-[11px] font-bold py-2 rounded-lg hover:bg-indigo-50 transition shadow-xs"
              >
                + Test Webhook Order
              </button>
              <button 
                onClick={recalculateRFMScores}
                className="px-3 bg-indigo-800 text-white text-[11px] font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
                title="Recalculate RFM"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* System Status (Real-time) High Density Widget */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-tight text-slate-600">
                System Status (Real-Time)
              </h3>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-2 font-mono text-[10px]">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">MongoDB Cluster:</span>
                <span className="text-emerald-600 font-bold">SHARDED_ACTIVE</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Encryption Protocol:</span>
                <span className="text-slate-800 font-semibold">TLS 1.3 / AES-256</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Auth Sync & RBAC:</span>
                <span className="text-slate-800 font-semibold">OK (2ms)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Connection Pool:</span>
                <span className="text-indigo-600 font-bold">
                  {clusterMetrics.activePoolConnections} / {clusterMetrics.maxPoolConnections} sockets
                </span>
              </div>

              {/* Real-time Tail Log View */}
              <div className="mt-3 p-2 bg-slate-900 text-indigo-400 rounded-lg text-[9px] font-mono leading-relaxed space-y-0.5">
                <div className="text-slate-400">$ tail -f /var/log/rebuy.access</div>
                <div className="text-emerald-400">[INFO] API_AUTH_SUCCESS - tenant: {currentTenant.id}</div>
                <div className="text-indigo-300">[INFO] RFM_INDEX_SCAN - elapsed: 1.8ms</div>
                <div className="text-amber-300">[AUDIT] WEBHOOK_RECEIVED - orders/create: 200 OK</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

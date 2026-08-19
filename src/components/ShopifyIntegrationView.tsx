import React from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  ShoppingBag, 
  CheckCircle2, 
  RefreshCw, 
  Zap, 
  Activity, 
  ArrowDownLeft, 
  ShieldCheck, 
  Layers, 
  AlertCircle 
} from 'lucide-react';

export const ShopifyIntegrationView: React.FC = () => {
  const { currentTenant, webhooks, simulateShopifyWebhook } = useReBuy();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Shopify & E-Commerce Webhook Hub
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time bidirectional synchronization with Shopify REST & GraphQL Admin APIs. Webhook ingestion into MongoDB Event Lake.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Connected & Listening</span>
          </span>
        </div>
      </div>

      {/* Store Connection & Webhook Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Store Status Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-slate-900">Connected Storefront</span>
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                Shopify Plus
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Store Domain:</span>
                <span className="font-mono font-bold text-slate-900">{currentTenant.shopifyStoreUrl || 'store.myshopify.com'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">App Scope:</span>
                <span className="font-medium text-slate-700">read_orders, read_customers, write_discounts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Webhook Secret:</span>
                <span className="font-mono text-slate-500">shpss_****9a82</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Avg Ingestion Latency:</span>
                <span className="font-bold text-emerald-600">11.4 ms (p99)</span>
              </div>
            </div>

            {/* Live Webhook Ingestion Triggers */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Simulate Real-time Events
              </h3>

              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={() => simulateShopifyWebhook('order_created')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-semibold text-slate-800 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-900 transition"
                >
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-emerald-600" />
                    <span>Trigger New Order Ingestion</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">orders/create</span>
                </button>

                <button
                  onClick={() => simulateShopifyWebhook('cart_abandoned')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-semibold text-slate-800 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-900 transition"
                >
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    <span>Trigger Abandoned Cart Event</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">checkouts/update</span>
                </button>

                <button
                  onClick={() => simulateShopifyWebhook('customer_updated')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-900 transition"
                >
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-blue-600" />
                    <span>Trigger Customer Profile Sync</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">customers/update</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Real-time Ingestion Log */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  Real-time Webhook Ingress Stream
                </h2>
              </div>
              <span className="text-xs text-emerald-600 font-bold">
                Buffer: Active (0 dropped)
              </span>
            </div>

            <div className="space-y-2">
              {webhooks.map((wh) => (
                <div key={wh.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs flex items-center justify-between">
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded text-[10px]">
                        {wh.eventType}
                      </span>
                      <span className="text-slate-400 text-[10px]">{wh.id}</span>
                    </div>
                    <p className="font-medium text-slate-800 truncate text-[11px]">{wh.payloadSummary}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="rounded bg-emerald-100 text-emerald-800 px-1.5 py-0.5 text-[9px] font-bold">
                      {wh.latencyMs} ms
                    </span>
                    <div className="text-[9px] text-slate-400 mt-1 font-mono">
                      {new Date(wh.receivedAt).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

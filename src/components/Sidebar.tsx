import React from 'react';
import { 
  FileText, 
  LayoutDashboard, 
  Users, 
  Sparkles, 
  Workflow, 
  Gift, 
  ShoppingBag, 
  ShieldAlert, 
  Database, 
  FileSpreadsheet,
  Activity,
  ChevronRight,
  ShieldCheck,
  Server
} from 'lucide-react';
import { useReBuy } from '../context/ReBuyContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentTenant, currentUserRole, clusterMetrics } = useReBuy();

  const coreNavItems = [
    { id: 'prd', label: 'PRD & Architecture', icon: FileText, badge: 'Phase 1' },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'rfm', label: 'RFM Intelligence', icon: Users, count: '7 active' },
    { id: 'campaigns', label: 'Campaign Studio', icon: Sparkles },
    { id: 'automations', label: 'Automations', icon: Workflow },
    { id: 'loyalty', label: 'Loyalty Ledger', icon: Gift },
    { id: 'shopify', label: 'Shopify Hub', icon: ShoppingBag, connected: currentTenant.shopifyConnected },
  ];

  const systemNavItems = [
    { id: 'security', label: 'RBAC Management', icon: ShieldAlert },
    { id: 'database', label: 'Database & Sharding', icon: Database },
    { id: 'export', label: 'Export Studio', icon: FileSpreadsheet },
  ];

  return (
    <aside className="w-64 bg-[#0F172A] shrink-0 flex flex-col text-slate-400 border-r border-slate-800 min-h-[calc(100vh-3.5rem)] select-none hidden md:flex">
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-sm">
            R
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight block">REBUY AI</span>
            <span className="text-[10px] font-mono text-indigo-400 tracking-wider uppercase">Enterprise SaaS</span>
          </div>
        </div>
        <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold rounded border border-emerald-500/20">
          PROD
        </span>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {/* Core Platform Section */}
        <div>
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">
            Core Platform
          </div>
          <div className="space-y-0.5">
            {coreNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-1.5 py-0.2 text-[9px] font-bold rounded font-mono ${
                      isActive ? 'bg-indigo-800 text-indigo-100' : 'bg-indigo-950/80 text-indigo-300 border border-indigo-800/40'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {item.count && !isActive && (
                    <span className="text-[10px] font-mono text-slate-500">
                      {item.count}
                    </span>
                  )}
                  {item.connected !== undefined && (
                    <span className={`h-1.5 w-1.5 rounded-full ${item.connected ? 'bg-emerald-400 ring-2 ring-emerald-400/20' : 'bg-amber-400'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* System & Architecture Section */}
        <div>
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-2">
            System & Infrastructure
          </div>
          <div className="space-y-0.5">
            {systemNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Store Details in Sidebar */}
        <div className="mx-1 rounded-lg bg-slate-800/60 p-2.5 border border-slate-700/50 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400 truncate max-w-[120px] font-medium">{currentTenant.name}</span>
            <span className="font-mono text-emerald-400 font-bold text-[10px]">
              {currentTenant.currencySymbol}{currentTenant.recoveredRevenue.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>Pool: {clusterMetrics.activePoolConnections}/{clusterMetrics.maxPoolConnections}</span>
            <span>P99: {clusterMetrics.p99LatencyMs}ms</span>
          </div>
        </div>
      </div>

      {/* User / Actor Footer Badge */}
      <div className="p-3 border-t border-slate-800 bg-[#0B1120] space-y-2">
        <div className="flex items-center gap-2.5 p-2 bg-slate-800/60 rounded-lg border border-slate-700/40">
          <div className="w-7 h-7 rounded-md bg-indigo-900/80 border border-indigo-700/50 flex items-center justify-center text-xs font-mono font-bold text-indigo-300">
            {currentUserRole === 'super_admin' ? 'SA' : currentUserRole === 'business_owner' ? 'BO' : 'MA'}
          </div>
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="text-xs font-bold text-white truncate">
              {currentUserRole === 'super_admin' ? 'System_Architect' : currentTenant.ownerName}
            </div>
            <div className="text-[10px] text-slate-400 font-mono truncate uppercase tracking-tight">
              {currentUserRole.replace('_', ' ')}
            </div>
          </div>
        </div>
        <div className="text-center text-[10px] text-slate-500 font-mono">
          © 2026 Master Bee Security Labs.
        </div>
      </div>
    </aside>
  );
};


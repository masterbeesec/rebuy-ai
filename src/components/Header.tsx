import React from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { UserRole } from '../types';
import { 
  Sparkles, 
  Store, 
  ShieldCheck, 
  Bell, 
  PlusCircle, 
  FileText, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { 
    currentTenant, 
    tenants, 
    setCurrentTenantId, 
    currentUserRole, 
    setCurrentUserRole,
    setShowOnboarding,
    clusterMetrics
  } = useReBuy();

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-30">
      {/* Zone 1: Brand & Performance Overview Title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="font-semibold text-slate-800 text-sm sm:text-base truncate">
            Performance Overview: <span className="text-indigo-600 font-bold">{currentTenant.name}</span>
          </h1>
          <span className="hidden sm:inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded border border-emerald-200 font-mono tracking-tight shrink-0">
            {currentTenant.shopifyConnected ? 'LIVE: SHOPIFY-PROD-01' : 'LIVE: REST-INGRESS-01'}
          </span>
        </div>
      </div>

      {/* Zone 2: Navigation Links (Compact Density) */}
      <nav className="hidden lg:flex items-center gap-1">
        <button
          onClick={() => setActiveTab('prd')}
          className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
            activeTab === 'prd'
              ? 'bg-slate-100 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          PRD Blueprint
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
            activeTab === 'dashboard'
              ? 'bg-slate-100 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('rfm')}
          className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
            activeTab === 'rfm'
              ? 'bg-slate-100 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          RFM AI
        </button>
        <button
          onClick={() => setActiveTab('campaigns')}
          className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
            activeTab === 'campaigns'
              ? 'bg-slate-100 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          Campaigns
        </button>
        <button
          onClick={() => setActiveTab('database')}
          className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
            activeTab === 'database'
              ? 'bg-slate-100 text-indigo-700 font-semibold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          DB & Indexing
        </button>
      </nav>

      {/* Zone 3: Version Tag, Tenant Selector, Role Switcher & Actions */}
      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
        {/* Version Badge */}
        <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
          <span className="text-[11px] font-mono text-slate-600">v2.4.1-stable</span>
        </div>

        {/* Tenant Switcher */}
        <div className="flex items-center gap-1 rounded bg-slate-50 border border-slate-200 px-2 py-1 text-xs">
          <Store className="h-3.5 w-3.5 text-slate-500 shrink-0" />
          <select
            value={currentTenant.id}
            onChange={(e) => setCurrentTenantId(e.target.value)}
            className="bg-transparent font-medium text-slate-800 text-xs focus:outline-none cursor-pointer"
          >
            {tenants.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.currencySymbol})
              </option>
            ))}
          </select>
        </div>

        {/* Role Switcher */}
        <div className="hidden md:flex items-center gap-1 rounded bg-slate-50 border border-slate-200 px-2 py-1 text-xs">
          <ShieldCheck className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
          <select
            value={currentUserRole}
            onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
            className="bg-transparent font-medium text-slate-800 text-xs focus:outline-none cursor-pointer"
          >
            <option value="super_admin">Super Admin</option>
            <option value="business_owner">Owner (Shahidul)</option>
            <option value="business_admin">Admin</option>
            <option value="marketing_manager">Marketing</option>
            <option value="sales_staff">Sales / POS</option>
            <option value="customer">Customer</option>
          </select>
        </div>

        {/* Notifications Icon Button */}
        <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center relative cursor-pointer hover:bg-slate-200 transition">
          <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
          <Bell className="h-3.5 w-3.5 text-slate-600" />
        </div>

        {/* Add Brand / Onboarding */}
        <button
          onClick={() => setShowOnboarding(true)}
          className="flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 transition"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Add Brand</span>
        </button>
      </div>
    </header>
  );
};


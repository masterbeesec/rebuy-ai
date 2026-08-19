import React, { useState } from 'react';
import { ReBuyProvider } from './context/ReBuyContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PRDViewer } from './components/PRDViewer';
import { DashboardView } from './components/DashboardView';
import { RFMIntelligenceView } from './components/RFMIntelligenceView';
import { AICampaignStudioView } from './components/AICampaignStudioView';
import { AutomationFlowView } from './components/AutomationFlowView';
import { LoyaltyLedgerView } from './components/LoyaltyLedgerView';
import { ShopifyIntegrationView } from './components/ShopifyIntegrationView';
import { SecurityRBACView } from './components/SecurityRBACView';
import { DatabaseSandboxView } from './components/DatabaseSandboxView';
import { ExportReportingView } from './components/ExportReportingView';
import { OnboardingModal } from './components/OnboardingModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('prd');

  return (
    <ReBuyProvider>
      <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] font-sans antialiased selection:bg-indigo-600 selection:text-white flex flex-col">
        {/* Universal Top Bar */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Core Layout Shell */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Dark High-Density Navigation Sidebar */}
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Main Content Workspace */}
          <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-[1600px] w-full mx-auto min-w-0">
            {activeTab === 'prd' && <PRDViewer />}
            {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
            {activeTab === 'rfm' && <RFMIntelligenceView setActiveTab={setActiveTab} />}
            {activeTab === 'campaigns' && <AICampaignStudioView />}
            {activeTab === 'automations' && <AutomationFlowView />}
            {activeTab === 'loyalty' && <LoyaltyLedgerView />}
            {activeTab === 'shopify' && <ShopifyIntegrationView />}
            {activeTab === 'security' && <SecurityRBACView />}
            {activeTab === 'database' && <DatabaseSandboxView />}
            {activeTab === 'export' && <ExportReportingView />}
          </main>
        </div>

        {/* Global Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <span>ReBuy AI — Retention & Repeat-Sales Platform</span>
          <span>© 2026 Master Bee Security Labs. All rights reserved.</span>
        </footer>

        {/* Global Onboarding Flow Modal */}
        <OnboardingModal />
      </div>
    </ReBuyProvider>
  );
}

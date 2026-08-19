import React from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { 
  Workflow, 
  Play, 
  Pause, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  MessageSquare, 
  Gift, 
  Percent, 
  Smartphone, 
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export const AutomationFlowView: React.FC = () => {
  const { automations, toggleAutomation, currentTenant } = useReBuy();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Retention Automation Engine
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Event-driven background workflows executing automated customer recovery, coupon generation, and loyalty point boosts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            2 Active Loops
          </span>
        </div>
      </div>

      {/* Visual Workflows Cards */}
      <div className="space-y-6">
        {automations.map((flow) => (
          <div 
            key={flow.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-5"
          >
            {/* Flow Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-slate-900">{flow.name}</h2>
                  <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                    flow.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {flow.active ? 'RUNNING 24/7' : 'PAUSED'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Trigger: <code className="text-indigo-600 font-mono font-semibold">{flow.trigger}</code>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right text-xs">
                  <div className="font-bold text-emerald-600">
                    {currentTenant.currencySymbol}{flow.revenueRecovered.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-slate-400">Recovered Revenue</span>
                </div>

                <button
                  onClick={() => toggleAutomation(flow.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition shadow-2xs ${
                    flow.active
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {flow.active ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{flow.active ? 'Pause Loop' : 'Enable Loop'}</span>
                </button>
              </div>
            </div>

            {/* Visual Node Graph */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Execution Pipeline Graph
              </h3>

              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 overflow-x-auto pb-2">
                {/* Node 1: Trigger */}
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 min-w-[180px] shrink-0 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Trigger Event</span>
                  </div>
                  <div className="font-bold text-xs text-slate-900 capitalize">
                    {flow.trigger.replace(/_/g, ' ')}
                  </div>
                  <div className="text-[10px] text-slate-500">Evaluated every 6h</div>
                </div>

                <ArrowRight className="h-4 w-4 text-slate-300 hidden md:block shrink-0" />

                {/* Node 2: Conditions */}
                <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3.5 min-w-[200px] shrink-0 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-purple-700 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Rule Conditions</span>
                  </div>
                  <div className="space-y-0.5 text-xs text-slate-800 font-medium">
                    {flow.conditions.map((c, i) => (
                      <div key={i} className="text-[11px]">
                        • {c.field} {c.operator === 'greater_than' ? '>' : '='} {c.value}
                      </div>
                    ))}
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 text-slate-300 hidden md:block shrink-0" />

                {/* Node 3: Actions */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex-1 min-w-[240px] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Automated Action Sequence</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {flow.actions.map((act, i) => (
                      <div key={i} className="rounded bg-white/80 border border-emerald-100 p-1.5 text-[11px] font-semibold text-slate-800 flex items-center gap-1.5">
                        <span className="h-4 w-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold">
                          {act.step}
                        </span>
                        <span className="truncate">{act.type.replace(/_/g, ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Footer */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div>
                <span className="text-slate-400 block text-[10px]">Triggered Sessions</span>
                <span className="font-bold text-slate-900">{flow.triggeredCount} customers</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Converted Orders</span>
                <span className="font-bold text-emerald-600">{flow.convertedCount} purchases</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Conversion Rate</span>
                <span className="font-bold text-indigo-600">
                  {Math.round((flow.convertedCount / (flow.triggeredCount || 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

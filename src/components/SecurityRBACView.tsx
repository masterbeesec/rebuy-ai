import React from 'react';
import { useReBuy } from '../context/ReBuyContext';
import { UserRole } from '../types';
import { 
  ShieldCheck, 
  Lock, 
  Key, 
  Users, 
  FileText, 
  History, 
  AlertTriangle,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export const SecurityRBACView: React.FC = () => {
  const { currentUserRole, setCurrentUserRole, auditLogs } = useReBuy();

  const permissionsMatrix: { feature: string; roles: Record<UserRole, boolean> }[] = [
    {
      feature: 'View Aggregate Financial Analytics',
      roles: { super_admin: true, business_owner: true, business_admin: true, manager: true, marketing_manager: true, sales_staff: false, staff: false, customer: false }
    },
    {
      feature: 'Create & Launch AI Campaigns',
      roles: { super_admin: true, business_owner: true, business_admin: true, manager: true, marketing_manager: true, sales_staff: false, staff: false, customer: false }
    },
    {
      feature: 'Manual Loyalty Points Adjustment',
      roles: { super_admin: true, business_owner: true, business_admin: true, manager: true, marketing_manager: false, sales_staff: false, staff: false, customer: false }
    },
    {
      feature: 'Process POS Loyalty QR Redemption',
      roles: { super_admin: true, business_owner: true, business_admin: true, manager: true, marketing_manager: true, sales_staff: true, staff: true, customer: false }
    },
    {
      feature: 'Export Raw Customer PII (Phone/Email)',
      roles: { super_admin: false, business_owner: true, business_admin: true, manager: false, marketing_manager: false, sales_staff: false, staff: false, customer: false }
    },
    {
      feature: 'Configure Billing & Bank Payouts',
      roles: { super_admin: false, business_owner: true, business_admin: false, manager: false, marketing_manager: false, sales_staff: false, staff: false, customer: false }
    },
    {
      feature: 'Cross-Tenant Global System Operations',
      roles: { super_admin: true, business_owner: false, business_admin: false, manager: false, marketing_manager: false, sales_staff: false, staff: false, customer: false }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Role-Based Access Control (RBAC) & Audit Log
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enterprise authorization enforcement, PII protection rules, and immutable audit logging.
          </p>
        </div>

        {/* Live Role Switcher */}
        <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-1.5">
          <span className="text-xs font-semibold text-slate-600 pl-2">Current Role:</span>
          <select
            value={currentUserRole}
            onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
            className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-indigo-700 shadow-2xs focus:outline-none cursor-pointer"
          >
            <option value="super_admin">Super Admin</option>
            <option value="business_owner">Business Owner</option>
            <option value="business_admin">Business Admin</option>
            <option value="marketing_manager">Marketing Manager</option>
            <option value="sales_staff">Sales Staff / POS</option>
            <option value="customer">Customer (End-User)</option>
          </select>
        </div>
      </div>

      {/* RBAC Permissions Matrix Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
          Granular Permission Enforcement Matrix
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                <th className="py-3 px-3">Resource / Operation</th>
                <th className="py-3 px-2 text-center">Super Admin</th>
                <th className="py-3 px-2 text-center">Owner</th>
                <th className="py-3 px-2 text-center">Admin</th>
                <th className="py-3 px-2 text-center">Marketing</th>
                <th className="py-3 px-2 text-center">Sales/POS</th>
                <th className="py-3 px-2 text-center">Customer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {permissionsMatrix.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3 font-semibold text-slate-800">
                    {row.feature}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.super_admin ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.business_owner ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.business_admin ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.marketing_manager ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.sales_staff ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {row.roles.customer ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 inline" />
                    ) : (
                      <XCircle className="h-4 w-4 text-slate-300 inline" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Immutable Audit Trail */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Immutable Platform Audit Log
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            Retention: 365 days
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/50">
                <th className="py-2.5 px-3">Actor & Role</th>
                <th className="py-2.5 px-3">Action Verb</th>
                <th className="py-2.5 px-3">Target Resource</th>
                <th className="py-2.5 px-3">Details</th>
                <th className="py-2.5 px-3">IP Address</th>
                <th className="py-2.5 px-3 text-right">Timestamp (UTC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-slate-900">{log.actorName}</div>
                    <span className="text-[10px] text-slate-400 capitalize">{log.actorRole.replace('_', ' ')}</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-indigo-700">
                    {log.action}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-600 text-[11px]">
                    {log.resource}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 max-w-[280px] truncate">
                    {log.details}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[10px] text-slate-400">
                    {log.ipAddress}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-[10px] text-slate-500">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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

import React from 'react';
import { 
  Shield, 
  History, 
  Save, 
  ChevronRight, 
  Settings, 
  Info,
  LayoutDashboard,
  Building2,
  Users,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Check,
  MoreHorizontal,
  UserCog,
  ShieldAlert,
  PlusCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const modules = [
  { id: 'dash', name: 'Dashboard', desc: 'Core metrics and analytics', icon: LayoutDashboard },
  { id: 'dept', name: 'Departments', desc: 'Org structure management', icon: Building2 },
  { id: 'emp', name: 'Employees', desc: 'Personnel data & directory', icon: Users },
  { id: 'wow', name: 'Way of Work', desc: 'Policies and standards', icon: BookOpen },
  { id: 'train', name: 'Training', desc: 'Learning & development', icon: GraduationCap },
  { id: 'perm', name: 'Permissions', desc: 'Security & RBAC setup', icon: ShieldCheck },
];

const roles = [
  { id: 'admin', name: 'Administrator', icon: Shield, active: true, system: true },
  { id: 'mgr', name: 'Department Manager', icon: UserCog, active: false },
  { id: 'emp', name: 'Standard Employee', icon: Users, active: false },
  { id: 'audit', name: 'Auditor / Viewer', icon: ShieldAlert, active: false },
];

export function Permissions() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3">
            <span>Admin</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Permissions & RBAC</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline">Access Management</h1>
          <p className="text-on-surface-variant mt-1">Define granular control levels for enterprise modules and user roles.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant font-bold text-sm hover:bg-surface-container-high transition-colors flex items-center gap-2">
            <History className="w-4 h-4" />
            Audit Log
          </button>
          <button className="px-6 py-2.5 rounded-xl primary-gradient text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Permissions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
            <h3 className="text-[10px] font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Role Presets
            </h3>
            <div className="space-y-2">
              {roles.map((role) => (
                <button 
                  key={role.id}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-xl transition-all group",
                    role.active 
                      ? "bg-white shadow-sm border border-primary/20" 
                      : "hover:bg-white/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <role.icon className={cn("w-4 h-4", role.active ? "text-primary" : "text-slate-400")} />
                    <span className={cn("text-sm", role.active ? "font-bold text-slate-900" : "font-medium text-slate-600")}>
                      {role.name}
                    </span>
                  </div>
                  <div className={cn(
                    "w-4 h-4 rounded-full border flex items-center justify-center",
                    role.active ? "border-primary bg-primary text-white" : "border-slate-300"
                  )}>
                    {role.active && <Check className="w-2.5 h-2.5" />}
                  </div>
                </button>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border-2 border-dashed border-outline-variant rounded-xl text-[10px] font-bold text-slate-500 hover:border-primary hover:text-primary transition-all uppercase tracking-widest flex items-center justify-center gap-2">
              <PlusCircle className="w-3 h-3" />
              Create Custom Role
            </button>
          </div>

          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
            <Info className="w-5 h-5 text-primary mb-3" />
            <h4 className="text-sm font-bold text-primary mb-1">Inheritance Rule</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Changes to the Administrator role will propagate across all 12 sub-entities. Active sessions may require re-authentication.
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 flex items-center gap-3">
                Administrator 
                <span className="px-2 py-0.5 bg-primary text-white text-[8px] rounded-full uppercase tracking-widest font-bold">System Level</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Managing access for 14 active users and 6 system modules.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low">
                <tr className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <th className="py-4 px-6">Module Name</th>
                  <th className="py-4 px-6 text-center">View</th>
                  <th className="py-4 px-6 text-center">Create</th>
                  <th className="py-4 px-6 text-center">Edit</th>
                  <th className="py-4 px-6 text-center">Delete</th>
                  <th className="py-4 px-6 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {modules.map((mod) => (
                  <tr key={mod.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-xl text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <mod.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{mod.name}</p>
                          <p className="text-[10px] text-slate-400">{mod.desc}</p>
                        </div>
                      </div>
                    </td>
                    {['view', 'create', 'edit', 'delete'].map((action) => (
                      <td key={action} className="py-5 px-6 text-center">
                        <div className="flex justify-center">
                          <input 
                            type="checkbox" 
                            defaultChecked={mod.id !== 'train' || action === 'view'}
                            className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer"
                          />
                        </div>
                      </td>
                    ))}
                    <td className="py-5 px-6 text-right">
                      <button className="text-slate-400 hover:text-primary transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                <History className="w-4 h-4 text-tertiary" />
                Recent Access Changes
              </h3>
              <button className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest">View Full Log</button>
            </div>
            <div className="space-y-6">
              {[
                { user: 'Alex Sterling', action: 'updated Training permissions for Manager role', time: '2 hours ago', id: '#88219' },
                { user: 'System', action: 'auto-revoked Delete access from Way of Work for Employee role', time: 'Yesterday, 4:45 PM', id: 'Automated Security Sweep' },
                { user: 'Sarah Chen', action: 'added new role preset: Vendor Analyst', time: 'Aug 14, 2023', id: 'IP: 192.168.1.44' },
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={cn(
                    "mt-1.5 w-2 h-2 rounded-full",
                    i === 0 ? "bg-primary ring-4 ring-primary/10" : "bg-slate-300 ring-4 ring-slate-100"
                  )} />
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">
                      <strong className="text-slate-900">{log.user}</strong> {log.action}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">
                      {log.time} • {log.id}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-5 animate-in slide-in-from-bottom-8 duration-500 z-50">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-bold">Unsaved Changes Detected</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Administrator role has 3 pending updates</p>
        </div>
        <button className="ml-4 bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-primary-container transition-all uppercase tracking-widest">
          Review & Sync
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit2, 
  Trash2, 
  ChevronDown,
  MoreHorizontal,
  UserPlus,
  X
} from 'lucide-react';
import { DEPARTMENTS, EMPLOYEES } from '../constants';
import { cn } from '../lib/utils';

export function Departments() {
  const [showLeadershipUpdate, setShowLeadershipUpdate] = useState(true);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Department Management</h2>
          <p className="text-on-surface-variant mt-1">Orchestrate enterprise structure and leadership assignments from a single lens.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 primary-gradient text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95">
          <Plus className="w-5 h-5" />
          Add New Department
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Units', value: '14', change: '+2 this quarter', color: 'text-primary' },
          { label: 'Global Workforce', value: '1,284', change: 'Active', color: 'text-primary' },
          { label: 'Leadership Fill', value: '92%', change: 'Target: 100%', color: 'text-primary' },
          { label: 'Ops Efficiency', value: '8.4', change: 'High', color: 'text-primary' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-white rounded-2xl border border-outline-variant/10 shadow-sm">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-headline text-on-surface">{stat.value}</span>
              <span className={cn("text-[10px] font-bold uppercase", stat.color)}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-[10px] font-bold text-on-surface uppercase tracking-[0.2em]">Organizational Units</h3>
          <div className="flex gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <Filter className="w-5 h-5" />
            </button>
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Department Name</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Department Head</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Total Employees</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {DEPARTMENTS.map((dept) => (
                <tr key={dept.id} className="group hover:bg-surface-container-low/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", dept.color + "/10")}>
                        <span className={cn("material-symbols-outlined", dept.color.replace('bg-', 'text-'))}>{dept.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{dept.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium">{dept.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    {dept.head ? (
                      <button className="flex items-center gap-3 px-3 py-1.5 rounded-xl border border-transparent hover:border-outline-variant hover:bg-white transition-all">
                        <img 
                          src={dept.head.avatar} 
                          alt={dept.head.name} 
                          className="w-7 h-7 rounded-full object-cover border border-slate-100"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-sm font-semibold text-on-surface">{dept.head.name}</span>
                        <ChevronDown className="w-3 h-3 text-on-surface-variant" />
                      </button>
                    ) : (
                      <button className="flex items-center gap-3 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 text-primary transition-all hover:bg-primary/10">
                        <UserPlus className="w-4 h-4" />
                        <span className="text-xs font-bold italic">Unassigned</span>
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                  <td className="px-8 py-5">
                    <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase tracking-wider">
                      {dept.totalEmployees} Members
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-on-surface-variant hover:text-error hover:bg-error/5 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-4 bg-surface-container-low/50 flex items-center justify-between">
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Showing 4 of 14 Departments</p>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 rounded-lg border border-outline-variant text-[10px] font-bold text-on-surface-variant uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-1.5 rounded-lg border border-outline-variant text-[10px] font-bold text-on-surface-variant uppercase tracking-widest hover:bg-white transition-all">Next</button>
          </div>
        </div>
      </div>

      {showLeadershipUpdate && (
        <div className="fixed right-8 bottom-8 w-80 bg-white border border-outline-variant/30 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-right-8 duration-500 border-t-4 border-t-primary">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-surface-container-low/50">
            <div className="flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-primary" />
              <h4 className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Leadership Update</h4>
            </div>
            <button onClick={() => setShowLeadershipUpdate(false)} className="text-on-surface-variant hover:text-on-surface">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5">
            <p className="text-[11px] text-on-surface-variant mb-4 font-medium">Select a new head for <span className="text-on-surface font-bold">Marketing & Growth</span></p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
              {[
                { name: 'Clara Oswald', role: 'Director of Strategy', avatar: 'https://picsum.photos/seed/clara/100/100' },
                { name: 'Nathan Drake', role: 'Brand Manager', avatar: 'https://picsum.photos/seed/nathan/100/100' },
              ].map((candidate, i) => (
                <label key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low cursor-pointer transition-all border border-transparent hover:border-outline-variant/20 group">
                  <input type="radio" name="head-selection" className="w-4 h-4 text-primary focus:ring-primary border-outline-variant" />
                  <img src={candidate.avatar} alt={candidate.name} className="w-8 h-8 rounded-full object-cover border border-slate-100" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-on-surface leading-tight">{candidate.name}</p>
                    <p className="text-[9px] text-on-surface-variant font-medium">{candidate.role}</p>
                  </div>
                </label>
              ))}
            </div>
            <button className="w-full mt-5 py-3 primary-gradient text-white text-xs font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all uppercase tracking-widest">
              Confirm Assignment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  FileText, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight,
  MoreVertical,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { WAY_OF_WORK_ENTRIES } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function WayOfWork() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Operational Frameworks</h2>
          <p className="text-on-surface-variant mt-1">Define and govern the "Way of Work" across the enterprise ecosystem.</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-6 py-3 primary-gradient text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Create Way of Work
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Active Frameworks', value: '24', icon: ShieldCheck, color: 'text-primary' },
          { label: 'Pending Reviews', value: '08', icon: Clock, color: 'text-amber-500' },
          { label: 'Compliance Rate', value: '98.2%', icon: CheckCircle2, color: 'text-green-500' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-white rounded-2xl border border-outline-variant/10 shadow-sm flex items-center gap-6">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-surface-container-low", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black font-headline text-on-surface">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h3 className="text-[10px] font-bold text-on-surface uppercase tracking-[0.2em]">Framework Repository</h3>
            <div className="hidden md:flex gap-6">
              {['All', 'Standard', 'Critical', 'Archived'].map(filter => (
                <button key={filter} className={cn(
                  "text-[10px] font-bold uppercase tracking-widest transition-all",
                  filter === 'All' ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                )}>
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <Search className="w-5 h-5" />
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
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Framework Title</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Frequency</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Impact</th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {WAY_OF_WORK_ENTRIES.map((entry) => (
                <React.Fragment key={entry.id}>
                  <tr 
                    className={cn(
                      "group transition-colors cursor-pointer",
                      expandedEntry === entry.id ? "bg-surface-container-low" : "hover:bg-surface-container-low/30"
                    )}
                    onClick={() => setExpandedEntry(expandedEntry === entry.id ? null : entry.id)}
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          expandedEntry === entry.id ? "bg-primary text-white" : "bg-surface-container-low text-on-surface-variant group-hover:text-primary"
                        )}>
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">{entry.title}</p>
                          <p className="text-[10px] text-on-surface-variant font-medium line-clamp-1">{entry.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-xs font-bold text-on-surface">{entry.frequency}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={cn(
                        "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                        entry.status === 'Active' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                      )}>
                        {entry.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest",
                        entry.impact === 'High' || entry.impact === 'Critical' ? "text-error" : "text-on-surface-variant"
                      )}>
                        {entry.impact} Impact
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                        <ChevronRight className={cn("w-5 h-5 transition-transform", expandedEntry === entry.id && "rotate-90")} />
                      </button>
                    </td>
                  </tr>
                  <AnimatePresence>
                    {expandedEntry === entry.id && (
                      <tr>
                        <td colSpan={5} className="px-8 py-0">
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="py-8 border-t border-outline-variant/10 grid grid-cols-1 lg:grid-cols-3 gap-12">
                              <div className="lg:col-span-2 space-y-6">
                                <div>
                                  <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Workflow Steps</h5>
                                  <div className="space-y-4">
                                    {entry.steps?.map((step, idx) => (
                                      <div key={step.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-outline-variant/5 shadow-sm">
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">
                                          {idx + 1}
                                        </div>
                                        <div>
                                          <p className="text-xs font-bold text-on-surface">{step.title}</p>
                                          <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">{step.description}</p>
                                        </div>
                                      </div>
                                    ))}
                                    {!entry.steps && (
                                      <p className="text-xs text-on-surface-variant italic">No steps defined for this framework.</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-8">
                                <div>
                                  <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Responsibilities</h5>
                                  <div className="flex flex-wrap gap-2">
                                    {entry.responsibilities?.map(role => (
                                      <span key={role} className="px-3 py-1.5 bg-primary/5 rounded-lg text-[10px] font-bold text-primary uppercase tracking-wider">
                                        {role}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Tools & Resources</h5>
                                  <div className="flex flex-wrap gap-2">
                                    {entry.tools?.map(tool => (
                                      <span key={tool} className="px-3 py-1.5 bg-surface-container-high rounded-lg text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                                        {tool}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Expected Outcomes</h5>
                                  <ul className="space-y-2">
                                    {entry.expectedOutcomes?.map((outcome, i) => (
                                      <li key={i} className="text-[11px] text-on-surface-variant flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-primary" /> {outcome}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-surface-container-low/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black font-headline text-on-surface uppercase tracking-tight">Create Way of Work</h3>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-xl transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Framework Title</label>
                  <input type="text" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium" placeholder="e.g. Quarterly Strategic Alignment" />
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Description</label>
                  <textarea className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium h-24 resize-none" placeholder="Describe the purpose and scope of this framework..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Frequency</label>
                  <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium appearance-none">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Quarterly</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Impact Level</label>
                  <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium appearance-none">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>

                <div className="col-span-2 pt-4 border-t border-slate-50">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-[10px] font-black text-on-surface uppercase tracking-widest">Workflow Steps</h4>
                    <button className="text-[9px] font-black text-primary uppercase tracking-widest flex items-center gap-1 hover:underline">
                      <Plus className="w-3 h-3" /> Add Step
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div className="p-4 bg-surface-container-low rounded-2xl space-y-3">
                      <input type="text" className="w-full bg-white border-none rounded-lg py-2 px-3 text-xs font-bold" placeholder="Step Title" />
                      <textarea className="w-full bg-white border-none rounded-lg py-2 px-3 text-[11px] h-16 resize-none" placeholder="Step Description" />
                    </div>
                  </div>
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Responsibilities (Comma separated)</label>
                  <input type="text" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium" placeholder="e.g. HR Manager, Finance Lead" />
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Expected Outcomes (One per line)</label>
                  <textarea className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium h-24 resize-none" placeholder="e.g. Accurate data entry" />
                </div>
              </div>
              
              <div className="pt-6 border-t border-slate-50 flex justify-end gap-3 sticky bottom-0 bg-white">
                <button onClick={() => setShowCreateModal(false)} className="px-6 py-3 rounded-xl bg-surface-container-high text-on-surface-variant font-bold text-xs uppercase tracking-widest transition-all hover:bg-surface-container-highest">
                  Cancel
                </button>
                <button className="px-8 py-3 rounded-xl primary-gradient text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  Publish Framework
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

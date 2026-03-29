import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Download, 
  Calendar, 
  ShieldCheck,
  AlertCircle,
  ChevronRight,
  Info,
  TrendingUp
} from 'lucide-react';
import { WAY_OF_WORK_ENTRIES } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function MyWayOfWork() {
  const [expandedWoW, setExpandedWoW] = useState<string | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">My Way of Work</h2>
          <p className="text-on-surface-variant mt-1">Your personalized operational framework and compliance dashboard.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-outline-variant/10 rounded-xl font-bold text-sm text-on-surface-variant shadow-sm hover:bg-surface-container-low transition-all">
            <Download className="w-4 h-4" />
            Download Guide
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black font-headline text-on-surface">Current Assignments</h3>
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">4 Active</span>
            </div>
            <div className="space-y-4">
              {WAY_OF_WORK_ENTRIES.map((wow) => (
                <div 
                  key={wow.id} 
                  className={cn(
                    "group p-6 bg-surface-container-low/50 rounded-2xl border transition-all cursor-pointer",
                    expandedWoW === wow.id ? "border-primary/40 bg-white" : "border-transparent hover:border-primary/20 hover:bg-white"
                  )}
                  onClick={() => setExpandedWoW(expandedWoW === wow.id ? null : wow.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl shadow-sm flex items-center justify-center transition-colors",
                        expandedWoW === wow.id ? "bg-primary text-white" : "bg-white text-primary"
                      )}>
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-on-surface">{wow.title}</h4>
                        <p className="text-xs text-on-surface-variant font-medium">{wow.frequency} Requirement</p>
                      </div>
                    </div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                      wow.impact === 'High' || wow.impact === 'Critical' ? "bg-error/10 text-error" : "bg-primary/10 text-primary"
                    )}>
                      {wow.impact} Impact
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{wow.description}</p>
                  
                  <AnimatePresence>
                    {expandedWoW === wow.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-8 pt-8 border-t border-outline-variant/10 space-y-8">
                          <div>
                            <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Step-by-Step Execution</h5>
                            <div className="space-y-4">
                              {wow.steps?.map((step, idx) => (
                                <div key={step.id} className="flex gap-4">
                                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">
                                    {idx + 1}
                                  </div>
                                  <div>
                                    <p className="text-xs font-bold text-on-surface">{step.title}</p>
                                    <p className="text-[11px] text-on-surface-variant mt-1 leading-relaxed">{step.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-8">
                            <div>
                              <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Required Tools</h5>
                              <div className="flex flex-wrap gap-2">
                                {wow.tools?.map(tool => (
                                  <span key={tool} className="px-2 py-1 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h5 className="text-[10px] font-black text-on-surface uppercase tracking-widest mb-4">Expected Outcomes</h5>
                              <ul className="space-y-2">
                                {wow.expectedOutcomes?.map((outcome, i) => (
                                  <li key={i} className="text-[11px] text-on-surface-variant flex items-center gap-2">
                                    <div className="w-1 h-1 rounded-full bg-primary" /> {outcome}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                        <Calendar className="w-3 h-3" /> Next Due: Oct 15
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                        <ShieldCheck className="w-3 h-3" /> Compliant
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      {expandedWoW === wow.id ? 'Hide Details' : 'View Workflow'} <ChevronRight className={cn("w-3 h-3 transition-transform", expandedWoW === wow.id && "rotate-90")} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle2 className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Adherence Score</h3>
              <div className="flex items-end gap-3 mb-2">
                <span className="text-5xl font-black font-headline">98%</span>
                <span className="text-green-400 text-sm font-bold mb-1">Excellent</span>
              </div>
              <p className="text-xs text-slate-400 font-medium leading-relaxed">You are currently in the top 5% of compliant employees this quarter.</p>
              <button className="mt-8 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                View History <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-6">Recent Updates</h3>
            <div className="space-y-6">
              {[
                { title: 'Security Protocol v2.4', date: '2 days ago', type: 'Update' },
                { title: 'Remote Work Policy', date: '1 week ago', type: 'New' },
                { title: 'Expense Reporting', date: '2 weeks ago', type: 'Revision' },
              ].map((update, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="w-1 h-10 bg-primary/20 rounded-full group-hover:bg-primary transition-colors" />
                  <div>
                    <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{update.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{update.date}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-200" />
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest">{update.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-1">Compliance Alert</p>
              <p className="text-xs text-amber-800 leading-relaxed font-medium">Your "Quarterly Self-Audit" is due in 3 days. Please complete it to maintain your score.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

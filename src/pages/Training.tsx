import React from 'react';
import { 
  History, 
  UserPlus, 
  BookOpen, 
  Search, 
  ChevronDown, 
  X, 
  PlayCircle, 
  FileText, 
  MoreVertical,
  GraduationCap,
  TrendingUp,
  Award,
  ArrowRight
} from 'lucide-react';
import { TRAINING_PROGRESS, EMPLOYEES } from '../constants';
import { cn } from '../lib/utils';

export function Training() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Training & Promotions</h2>
          <p className="text-on-surface-variant mt-1">Manage corporate knowledge standards and career progression paths.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-200 transition-colors">
            <History className="w-4 h-4" />
            Promotion Logs
          </button>
          <button className="flex items-center gap-2 px-5 py-2 primary-gradient text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            <UserPlus className="w-4 h-4" />
            Assign Training
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-surface-container-low p-6 rounded-2xl space-y-6 border border-outline-variant/10">
            <h3 className="font-headline text-lg font-bold flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Quick Assignment
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Select Way of Work</label>
                <div className="bg-white p-3 rounded-xl flex justify-between items-center cursor-pointer border border-transparent hover:border-primary/20 transition-all shadow-sm">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-tertiary" />
                    <span className="text-sm font-medium">Customer Support v2.4</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Target Employees</label>
                <div className="bg-white p-3 rounded-xl border border-transparent hover:border-primary/20 transition-all shadow-sm">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {['Marcus G.', 'Elena S.'].map(name => (
                      <span key={name} className="bg-primary/10 text-primary px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        {name} <X className="w-3 h-3 cursor-pointer" />
                      </span>
                    ))}
                  </div>
                  <div className="relative">
                    <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search by name or department..." 
                      className="w-full bg-transparent border-none text-sm pl-5 p-0 focus:ring-0 placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              <button className="w-full bg-primary text-white py-3 rounded-xl font-bold text-sm hover:bg-primary-container transition-all shadow-md shadow-primary/10">
                Confirm Assignment
              </button>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <h3 className="font-headline text-lg font-bold mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Recent Promotions
            </h3>
            <div className="space-y-4">
              {[EMPLOYEES[2], EMPLOYEES[3]].map((emp, i) => (
                <div key={emp.id} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-50">
                  <img src={emp.avatar} alt={emp.name} className="h-10 w-10 rounded-full bg-slate-100" referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                    <p className="text-xs text-on-surface-variant">
                      Promoted to <span className="text-primary font-bold">{i === 0 ? 'Senior Associate' : 'Lead Developer'}</span>
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">{i === 0 ? '2 hours ago' : 'Yesterday'} • {emp.department}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
            <div className="p-6 border-b border-slate-50">
              <div className="flex justify-between items-center">
                <h3 className="font-headline text-lg font-bold">Training Progress Monitoring</h3>
                <div className="flex gap-2">
                  <span className="bg-surface-container-low text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">All Departments</span>
                  <span className="bg-surface-container-low text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Active Tracks</span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface-container-low">
                  <tr className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    <th className="px-6 py-4 text-left">Employee</th>
                    <th className="px-6 py-4 text-left">Active Module</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {TRAINING_PROGRESS.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <img src={item.employee.avatar} alt={item.employee.name} className="h-10 w-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{item.employee.name}</p>
                            <p className="text-xs text-on-surface-variant">{item.employee.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="space-y-2 max-w-[200px]">
                          <div className="flex items-center gap-2">
                            {item.type === 'Video' ? <PlayCircle className="w-3 h-3 text-primary" /> : <FileText className="w-3 h-3 text-tertiary" />}
                            <span className="text-xs font-semibold text-slate-700 truncate">{item.title}</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${item.progress}%` }} />
                          </div>
                          <p className="text-[10px] text-on-surface-variant">
                            {item.type === 'Video' ? `Watch Time: ${item.currentTime} / ${item.totalTime}` : `Read Progress: ${item.progress}% Complete`}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter",
                          item.status === 'In Progress' ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-primary/10 text-primary"
                        )}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-6 text-right">
                        {item.status === 'Assessment Ready' ? (
                          <button className="bg-primary text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-primary-container transition-all">
                            Review
                          </button>
                        ) : (
                          <button className="text-slate-400 hover:text-primary transition-colors">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
              <h3 className="font-headline text-lg font-bold mb-6 flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                Pending Assessments
              </h3>
              <div className="bg-white p-5 rounded-xl border border-primary/20 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 p-2">
                  <span className="bg-error-container text-on-error-container text-[10px] px-2 py-0.5 rounded font-bold">DUE TODAY</span>
                </div>
                <p className="text-xs font-bold text-on-surface-variant mb-1">Marcus Thorne</p>
                <h4 className="text-sm font-bold mb-4">Enterprise Security Certification</h4>
                <div className="flex gap-3">
                  <button className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">View Report</button>
                  <button className="flex-1 bg-primary text-white py-2 rounded-lg text-xs font-bold hover:bg-primary-container shadow-md shadow-primary/20 transition-colors">Issue Test</button>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
              <h3 className="font-headline text-lg font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Promotion Pipeline
              </h3>
              <div className="bg-white p-5 rounded-xl flex items-center justify-between shadow-sm border border-slate-50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Liam Vance</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold">
                      <span className="text-on-surface-variant">Level 4</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <span className="text-primary">Level 3</span>
                    </div>
                  </div>
                </div>
                <button className="px-4 py-2 primary-gradient text-white rounded-lg text-xs font-bold hover:shadow-lg transition-all">
                  Promote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="pt-8 border-t border-slate-100 flex justify-between items-center text-on-surface-variant">
        <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-green-500" /> 24 Employees Active</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-500" /> 3 Assessments Pending</span>
        </div>
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">System Version 4.8.2-Elite</p>
      </footer>
    </div>
  );
}

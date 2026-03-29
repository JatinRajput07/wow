import React from 'react';
import { 
  Mail, 
  Download, 
  Calendar, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Star, 
  History, 
  ArrowRight,
  ShieldCheck,
  Award,
  MoreVertical,
  MessageSquare
} from 'lucide-react';
import { EMPLOYEES } from '../constants';
import { cn } from '../lib/utils';

export function EmployeeProfile() {
  const employee = EMPLOYEES.find(e => e.id === 'marcus-chen') || EMPLOYEES[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold font-headline text-slate-900">Employee Profile</h1>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <ShieldCheck className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <section className="bg-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 border border-outline-variant/10 shadow-sm">
        <div className="relative">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-tertiary">
            <img 
              src={employee.avatar} 
              alt={employee.name} 
              className="w-full h-full rounded-full object-cover border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-white">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h2 className="text-3xl font-black font-headline tracking-tight text-slate-900">{employee.name}</h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold text-[10px] uppercase tracking-widest">
              {employee.level}
            </span>
          </div>
          <p className="text-lg font-bold text-on-surface-variant mb-6">{employee.role} • {employee.department}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="primary-gradient text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20">
              <MessageSquare className="w-4 h-4" /> Message
            </button>
            <button className="bg-surface-container-high text-on-secondary-fixed-variant px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-surface-variant transition-colors">
              <Download className="w-4 h-4" /> Resume
            </button>
          </div>
        </div>
        <div className="hidden lg:grid grid-cols-2 gap-8 border-l border-slate-50 pl-8">
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-600 font-bold text-[10px] uppercase tracking-widest">
              {employee.status}
            </span>
          </div>
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
            <p className="text-sm font-bold text-slate-900">{employee.location}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Personal Details</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                  <p className="text-sm font-bold text-slate-900">{employee.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                  <p className="text-sm font-bold text-slate-900">{employee.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Joined Date</p>
                  <p className="text-sm font-bold text-slate-900">{employee.joinedDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Skills & Expertise</h3>
              <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest">Edit</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {employee.skills?.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-surface-container-low text-slate-700 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-slate-50">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Clock, label: 'Years of Service', value: '5.2', color: 'text-primary' },
              { icon: ShieldCheck, label: 'Training Modules', value: '18/20', color: 'text-tertiary' },
              { icon: Star, label: 'Avg. Perf. Score', value: '4.8', color: 'text-amber-500' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col items-center text-center">
                <stat.icon className={cn("w-8 h-8 mb-3", stat.color)} />
                <h4 className="text-2xl font-black font-headline text-slate-900">{stat.value}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-lg font-black font-headline text-slate-900">Career Roadmap</h3>
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">In Progress</span>
            </div>
            
            <div className="relative mb-12 pt-4">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full primary-gradient w-3/4 rounded-full" />
              </div>
              <div className="flex justify-between mt-8">
                {[
                  { label: 'Associate', level: '4', active: true },
                  { label: 'Senior Analyst', level: '4', active: true },
                  { label: 'Manager', level: '3', active: false },
                  { label: 'Director', level: '2', active: false },
                ].map((step, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black mb-3 outline outline-4 outline-white transition-all",
                      step.active ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-slate-200 text-slate-400"
                    )}>
                      {step.level}
                    </div>
                    <p className={cn(
                      "text-[10px] font-black uppercase tracking-tighter",
                      step.active ? "text-slate-900" : "text-slate-400"
                    )}>
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-low rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Remaining for Level 3 Manager</h4>
              {[
                { label: 'Advanced Leadership Certification', status: 'Due Q4 2024', done: false },
                { label: 'Strategic P&L Management Training', status: 'Scheduled Sept 12', done: false },
                { label: '3 Project Lead Successions', status: 'COMPLETED', done: true },
              ].map((req, i) => (
                <div key={i} className={cn(
                  "flex items-center justify-between p-4 bg-white rounded-xl border transition-all",
                  req.done ? "border-primary/20" : "border-slate-100 opacity-60"
                )}>
                  <div className="flex items-center gap-3">
                    {req.done ? <CheckCircle2 className="w-5 h-5 text-primary" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-200" />}
                    <span className="text-xs font-bold text-slate-700">{req.label}</span>
                  </div>
                  <span className={cn("text-[10px] font-black uppercase tracking-widest", req.done ? "text-primary" : "text-slate-400")}>
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <History className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Way of Work</h3>
                <div className="flex items-end gap-3 mb-2">
                  <span className="text-4xl font-black font-headline">94%</span>
                  <span className="text-blue-400 text-xs font-bold mb-1">+2.4% vs last month</span>
                </div>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Policy & Procedure Adherence Rate</p>
              </div>
            </div>
            <div className="bg-tertiary text-white p-8 rounded-2xl shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Calendar className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[10px] font-bold text-tertiary-fixed-dim uppercase tracking-[0.2em] mb-8">Next Review</h3>
                <div className="flex items-end gap-3 mb-2">
                  <span className="text-4xl font-black font-headline">Oct 28</span>
                </div>
                <p className="text-[10px] text-tertiary-fixed-dim uppercase tracking-widest font-bold">Annual Performance Evaluation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

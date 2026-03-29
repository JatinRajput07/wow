import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Calendar, 
  Camera, 
  X, 
  Plus, 
  Lock, 
  Eye, 
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Clock,
  Star,
  History,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { EMPLOYEES } from '../constants';
import { cn } from '../lib/utils';

export function EditProfile() {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const employee = EMPLOYEES.find(e => e.id === 'marcus-chen') || EMPLOYEES[0];

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const handleUpdatePassword = () => {
    setShowModal(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-20 right-8 z-[100] flex items-center gap-3 bg-white border-l-4 border-green-500 py-3 px-6 rounded-lg shadow-2xl animate-in slide-in-from-right duration-300">
          <div className="flex-shrink-0 bg-green-100 p-1.5 rounded-full">
            <CheckCircle className="text-green-600 w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Success</p>
            <p className="text-xs text-slate-500">Changes saved successfully</p>
          </div>
          <button onClick={() => setShowToast(false)} className="ml-4 text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 text-center">
              <div className="mx-auto w-20 h-20 bg-secondary-container flex items-center justify-center rounded-full mb-6">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-extrabold text-on-surface font-headline mb-4 tracking-tight">Password Updated</h2>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Your security credentials have been successfully refreshed. You can now use your new password to sign in across all devices.
              </p>
              <button 
                onClick={() => setShowModal(false)}
                className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 px-6 rounded-xl font-bold tracking-wide shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Back to Profile
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-tertiary to-primary" />
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 h-16 -mx-8 -mt-8 mb-8">
        <div className="flex items-center gap-8">
          <span className="text-slate-900 font-black font-headline uppercase tracking-widest text-sm">Edit Profile</span>
          <nav className="hidden md:flex gap-8">
            {['Directory', 'Resources', 'Support'].map(tab => (
              <button key={tab} className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-1 border-b-2",
                tab === 'Resources' ? "text-primary border-primary" : "text-slate-400 border-transparent hover:text-primary"
              )}>
                {tab}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">Cancel</button>
          <button 
            onClick={handleSave}
            className="px-6 py-2 text-[10px] font-black uppercase tracking-widest primary-gradient text-white rounded-lg shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
          >
            Save Changes
          </button>
        </div>
      </header>

      <section className="bg-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 border border-outline-variant/10 shadow-sm relative">
        <div className="relative">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-tertiary">
            <img 
              src={employee.avatar} 
              alt={employee.name} 
              className="w-full h-full rounded-full object-cover border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full border-2 border-white hover:bg-primary-container transition-all shadow-lg">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h2 className="text-3xl font-black font-headline tracking-tight text-slate-900">{employee.name}</h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold text-[10px] uppercase tracking-widest">
              {employee.level}
            </span>
          </div>
          <p className="text-lg font-bold text-on-surface-variant mb-4">{employee.role} • {employee.department}</p>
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
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                  <input 
                    type="email" 
                    className="w-full bg-surface-container-low border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" 
                    defaultValue={employee.email}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                  <input 
                    type="tel" 
                    className="w-full bg-surface-container-low border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" 
                    defaultValue={employee.phone}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Joined Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                  <input 
                    type="date" 
                    className="w-full bg-surface-container-low border border-slate-100 rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" 
                    defaultValue={employee.joinedDate}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Security & Access</h3>
            <div className="space-y-5">
              {[
                { label: 'Current Password', icon: Lock, placeholder: '••••••••' },
                { label: 'New Password', icon: RefreshCw, placeholder: '••••••••' },
                { label: 'Confirm New Password', icon: CheckCircle2, placeholder: '••••••••' },
              ].map((field) => (
                <div key={field.label} className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 text-primary w-4 h-4" />
                    <input 
                      type="password" 
                      className="w-full bg-surface-container-low border border-slate-100 rounded-xl pl-10 pr-10 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all" 
                      placeholder={field.placeholder}
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button 
                onClick={handleUpdatePassword}
                className="w-full py-3 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-200 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3 h-3" /> Update Password
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-outline-variant/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Skills & Expertise</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {employee.skills?.map(skill => (
                <div key={skill} className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low text-slate-700 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-slate-100 hover:border-error/30 transition-all">
                  {skill}
                  <button className="text-slate-300 group-hover:text-error transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-50">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  className="flex-1 bg-surface-container-low border border-slate-100 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-widest outline-none focus:ring-1 focus:ring-primary" 
                  placeholder="Add a skill..." 
                />
                <button className="primary-gradient text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl hover:opacity-90 transition-all flex items-center gap-2">
                  <Plus className="w-3 h-3" /> Add
                </button>
              </div>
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
              <div key={stat.label} className="bg-white p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col items-center text-center opacity-60 grayscale-[20%]">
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
              ].map((req, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 opacity-50">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-200" />
                    <span className="text-xs font-bold text-slate-700">{req.label}</span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

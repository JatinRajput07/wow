import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Plus, 
  X, 
  Lock, 
  RefreshCw, 
  Briefcase, 
  Calendar, 
  Search,
  Info,
  Download,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

export function AddEmployee() {
  const [skills, setSkills] = useState<string[]>(['Strategic Planning', 'Financial Audit', 'Team Leadership']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Add New Employee</h2>
          <p className="text-on-surface-variant mt-1">Onboard a new member to the executive ecosystem.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl bg-surface-container-high text-on-secondary-fixed-variant font-bold text-sm transition-all hover:bg-surface-container-highest">
            Cancel
          </button>
          <button className="px-8 py-2.5 rounded-xl primary-gradient text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Create Account
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <section className="col-span-12 lg:col-span-7 bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <User className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-headline text-on-surface">Personal Details</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                placeholder="e.g. Alexander Vance" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                placeholder="alex.vance@executive.com" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Phone Number</label>
              <input 
                type="tel" 
                className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                placeholder="+1 (555) 000-0000" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Department</label>
              <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm appearance-none">
                <option>Product Management</option>
                <option>Engineering</option>
                <option>Human Resources</option>
                <option>Sales & Marketing</option>
              </select>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-50">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1 mb-4 block">Skills & Expertise</label>
            <div className="flex flex-wrap gap-2 mb-6">
              {skills.map(skill => (
                <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider animate-in zoom-in duration-200">
                  {skill} 
                  <button 
                    onClick={() => removeSkill(skill)}
                    className="hover:text-primary-container transition-colors"
                  >
                    <X className="w-3 h-3 cursor-pointer" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full bg-surface-container-low border border-slate-100 rounded-xl px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                  placeholder="Add a skill (e.g. Python, Leadership)..." 
                />
              </div>
              <button 
                onClick={addSkill}
                className="primary-gradient text-white text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl hover:opacity-90 transition-all flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>
        </section>

        <section className="col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-headline text-on-surface">System Access</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Temporary Password</label>
                <div className="flex gap-2">
                  <input 
                    type="password" 
                    className="flex-1 bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" 
                    value="**************" 
                    readOnly 
                  />
                  <button className="bg-surface-container-high p-3 rounded-xl text-on-surface-variant hover:text-primary transition-colors">
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-3 ml-1">
                  <input type="checkbox" id="share-creds" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary/20" />
                  <label htmlFor="share-creds" className="text-xs font-medium text-on-surface-variant">Send credentials via email</label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Assigned Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Admin', 'Manager', 'Employee'].map((role, i) => (
                    <button 
                      key={role}
                      className={cn(
                        "py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                        i === 0 
                          ? "bg-primary/10 border-2 border-primary text-primary" 
                          : "bg-white border border-outline-variant text-on-surface-variant hover:bg-surface-container-low"
                      )}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl h-48 group shadow-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYheSpUzIvprfo8Wezt1umXoLsgPdLmigBJl0Ue6-Ao_QZde0XUCHj_p0l7J_DjZgyylAcA_7zgkUIDrzflFnNvV4AvTlwMhG8KFlrXCBsjAylmo4MvrTGpfJWhxCSDqRXE-LqfCZYulvCAqhWfa7H_Za4EVsHm8QM6o4o5CMk82X6OSGc7I6uOCihWU2gRzDVzxGfHp2z8FLnn2Izs9DdbNQXK1pljkKPDF7pzMdb2Lk9qErJZcYI2h7PNFANbx1j1jAie2rnj9o2" 
              alt="Office Culture" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex items-end p-6">
              <p className="text-white text-xs font-bold leading-relaxed uppercase tracking-wider">
                New employees receive access to the <span className="text-blue-400">Executive Lounge</span> digital hub upon onboarding.
              </p>
            </div>
          </div>
        </section>

        <section className="col-span-12 bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-headline text-on-surface">Professional Info</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Designation</label>
              <input 
                type="text" 
                className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                placeholder="e.g. Senior Analyst" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Career Level</label>
              <div className="flex gap-1.5 bg-surface-container-low p-1 rounded-xl">
                {['L1', 'L2', 'L3', 'L4', 'L5'].map((level, i) => (
                  <button 
                    key={level}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-black rounded-lg transition-all",
                      i === 0 ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-white/50"
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Reporting Manager</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                  placeholder="Search manager..." 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Joining Date</label>
              <div className="relative">
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text" 
                  className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 transition-all text-sm" 
                  placeholder="YYYY-MM-DD" 
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="flex items-center justify-between p-6 bg-primary/5 rounded-2xl border border-dashed border-primary/20">
        <div className="flex items-center gap-4">
          <Info className="w-5 h-5 text-primary" />
          <p className="text-xs font-bold text-primary uppercase tracking-widest">All invited employees will receive an automated welcome packet and training schedule via email.</p>
        </div>
        <div className="flex gap-6">
          <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest flex items-center gap-2">
            <Download className="w-3 h-3" /> Handbook Template
          </button>
          <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest flex items-center gap-2">
            <FileText className="w-3 h-3" /> Onboarding Checklist
          </button>
        </div>
      </div>
    </div>
  );
}

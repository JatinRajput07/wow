import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  BookOpen, 
  GraduationCap, 
  ShieldCheck,
  PlusCircle,
  UserCircle,
  Briefcase,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Building2, label: 'Departments', path: '/departments' },
  { icon: Users, label: 'Employees', path: '/employees' },
  { icon: BookOpen, label: 'Way of Work', path: '/way-of-work' },
  { icon: GraduationCap, label: 'Training', path: '/training' },
  { icon: ShieldCheck, label: 'Permissions', path: '/permissions' },
];

const portalItems = [
  { icon: Briefcase, label: 'My Way of Work', path: '/portal/way-of-work' },
  { icon: GraduationCap, label: 'My Training', path: '/portal/training' },
  { icon: UserCircle, label: 'My Profile', path: '/portal/profile' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-slate-400 flex flex-col py-8 z-50">
      <div className="px-8 mb-12">
        <h1 className="text-xl font-extrabold tracking-tighter text-white font-headline">
          Executive Lens
        </h1>
        <p className="text-[10px] text-slate-500 tracking-[0.2em] uppercase mt-1 font-medium">
          Enterprise Admin
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-8 overflow-y-auto custom-scrollbar">
        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Enterprise Admin</p>
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-blue-400 border-r-2 border-primary" 
                    : "hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-headline tracking-tight">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Employee Portal</p>
          <div className="space-y-1">
            {portalItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-tertiary/10 text-tertiary-fixed border-r-2 border-tertiary" 
                    : "hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-headline tracking-tight">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <div className="px-4 mt-auto space-y-6">
        <button className="w-full py-3 primary-gradient text-white rounded-xl font-headline text-sm font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95">
          Quick Action
        </button>

        <div className="flex items-center gap-3 px-2 pt-6 border-t border-slate-800">
          <img 
            src="https://picsum.photos/seed/admin/100/100" 
            alt="Alex Sterling" 
            className="w-10 h-10 rounded-full border border-slate-700"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <p className="text-white text-sm font-bold truncate">Alex Sterling</p>
            <p className="text-slate-500 text-[10px] truncate uppercase tracking-wider">Enterprise Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

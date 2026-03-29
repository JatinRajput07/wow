import React from 'react';
import { Search, Bell, Settings, HelpCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export function TopBar() {
  const location = useLocation();
  
  const getPageTitle = (path: string) => {
    if (path === '/') return 'Overview';
    if (path === '/departments') return 'Departments';
    if (path === '/employees') return 'Employees';
    if (path === '/employees/add') return 'Add Employee';
    if (path.includes('/employees/') && path.includes('/edit')) return 'Edit Profile';
    if (path.includes('/employees/')) return 'Employee Profile';
    if (path === '/way-of-work') return 'Way of Work';
    if (path === '/training') return 'Training';
    if (path === '/permissions') return 'Permissions';
    if (path === '/portal/way-of-work') return 'My Way of Work';
    if (path === '/portal/training') return 'My Training';
    if (path === '/portal/profile') return 'My Profile';
    if (path === '/portal/profile/edit') return 'Edit Profile';
    return 'Overview';
  };

  const pageTitle = getPageTitle(location.pathname);
  const isPortal = location.pathname.startsWith('/portal');

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/50 flex justify-between items-center px-8">
      <div className="flex items-center gap-8 flex-1">
        <h1 className="text-sm font-black font-headline uppercase tracking-widest text-slate-900 min-w-[120px]">
          {pageTitle}
        </h1>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Global Search..." 
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <nav className="hidden lg:flex gap-8">
          {(isPortal ? ['Dashboard', 'Resources', 'Support'] : ['Overview', 'Analytics', 'Reports']).map((tab) => (
            <button
              key={tab}
              className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em] transition-all pb-1 border-b-2",
                (tab === 'Overview' || tab === 'Dashboard') 
                  ? "text-primary border-primary" 
                  : "text-slate-400 border-transparent hover:text-primary"
              )}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 mr-2">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-2" />
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-900">Alex Sterling</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Executive Admin</p>
          </div>
          <img 
            src="https://picsum.photos/seed/admin/100/100" 
            alt="User" 
            className="w-8 h-8 rounded-full object-cover ring-2 ring-white"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}

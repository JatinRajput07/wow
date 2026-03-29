import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Users, 
  Building2, 
  Clock, 
  TrendingUp,
  Lock,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal
} from 'lucide-react';
import { CRITICAL_ACTIONS } from '../constants';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Total Employees', value: '1,284', change: '+12%', icon: Users, color: 'bg-primary', trend: 'up' },
  { label: 'Active Departments', value: '24', change: 'Stable', icon: Building2, color: 'bg-tertiary', trend: 'neutral' },
  { label: 'Pending Approvals', value: '42', change: 'Action Required', icon: Clock, color: 'bg-error', trend: 'down' },
  { label: 'Avg. Training Progress', value: '76%', change: '88% Completion', icon: TrendingUp, color: 'bg-slate-900', trend: 'up' },
];

const trackerData = [
  { name: 'ENG', training: 180, promotions: 60 },
  { name: 'FIN', training: 220, promotions: 140 },
  { name: 'MKT', training: 120, promotions: 180 },
  { name: 'OPS', training: 260, promotions: 40 },
  { name: 'RD', training: 190, promotions: 120 },
  { name: 'HR', training: 150, promotions: 200 },
];

const employeeLevels = [
  { name: 'Junior Level', value: 45, color: '#004ac6' },
  { name: 'Mid Level', value: 35, color: '#4d4b9e' },
  { name: 'Senior Level', value: 20, color: '#515f74' },
];

const velocityData = [
  { name: 'Engineering', value: 92 },
  { name: 'Finance & Admin', value: 84 },
  { name: 'Marketing', value: 67 },
];

export function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Dashboard Overview</h1>
          <p className="text-on-surface-variant mt-1">Real-time enterprise intelligence and operational status.</p>
        </div>
        <div className="flex items-center gap-2 bg-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-on-secondary-fixed">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Live System
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="group bg-white p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:bg-primary transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2 rounded-lg group-hover:bg-white/20", stat.color + "/10")}>
                <stat.icon className={cn("w-5 h-5 group-hover:text-white", stat.color.replace('bg-', 'text-'))} />
              </div>
              <span className="text-xs font-bold text-primary group-hover:text-white/80">{stat.change}</span>
            </div>
            <p className="text-on-surface-variant text-xs font-semibold group-hover:text-white/70">{stat.label}</p>
            <h2 className="text-3xl font-extrabold font-headline mt-1 group-hover:text-white">{stat.value}</h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-lg font-bold font-headline">Training & Promotions Tracker</h3>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-xs text-on-surface-variant font-medium">Training</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-tertiary" />
                  <span className="text-xs text-on-surface-variant font-medium">Promotions</span>
                </div>
                <select className="text-xs border-none bg-surface-container-low rounded-lg py-1 px-3 focus:ring-1 focus:ring-primary">
                  <option>Last 6 Months</option>
                </select>
              </div>
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trackerData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} 
                  />
                  <YAxis axisLine={false} tickLine={false} tick={false} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="training" fill="#004ac6" radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar dataKey="promotions" fill="#4d4b9e" radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-headline">Critical Actions</h3>
              <button className="text-sm font-bold text-primary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant border-b border-slate-100">
                    <th className="text-left py-4 px-4">Subject</th>
                    <th className="text-left py-4 px-4">Category</th>
                    <th className="text-left py-4 px-4">Deadline</th>
                    <th className="text-right py-4 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {CRITICAL_ACTIONS.map((action) => (
                    <tr key={action.id} className="group hover:bg-surface-container-low transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center",
                            action.status === 'urgent' ? "bg-error/10 text-error" : 
                            action.status === 'overdue' ? "bg-tertiary/10 text-tertiary" : "bg-primary/10 text-primary"
                          )}>
                            {action.icon === 'lock' && <Lock className="w-4 h-4" />}
                            {action.icon === 'assignment_turned_in' && <CheckCircle2 className="w-4 h-4" />}
                            {action.icon === 'school' && <AlertCircle className="w-4 h-4" />}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{action.subject}</p>
                            <p className="text-[10px] text-on-surface-variant">{action.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant text-[10px] font-bold rounded-full uppercase tracking-tighter">
                          {action.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs font-semibold text-slate-600">{action.deadline}</td>
                      <td className="py-4 px-4 text-right">
                        <button className="text-xs font-bold text-primary px-3 py-1 hover:bg-primary/10 rounded-lg transition-colors">
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/10">
            <h3 className="text-lg font-bold font-headline mb-8">Employee Levels</h3>
            <div className="relative h-48 flex items-center justify-center mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={employeeLevels}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {employeeLevels.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black font-headline">1.2k</span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Total</span>
              </div>
            </div>
            <div className="space-y-4">
              {employeeLevels.map((level) => (
                <div key={level.name} className="flex justify-between items-center p-3 hover:bg-surface-container-low rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: level.color }} />
                    <span className="text-sm font-semibold text-slate-700">{level.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{level.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-bold font-headline mb-6">Dept. Training Velocity</h3>
              <div className="space-y-6">
                {velocityData.map((dept) => (
                  <div key={dept.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-400">{dept.name}</span>
                      <span className="text-xs font-bold text-blue-400">{dept.value}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 transition-all duration-1000" 
                        style={{ width: `${dept.value}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-2.5 border border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors">
                Generate Dept. Report
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

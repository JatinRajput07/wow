import React from 'react';
import { 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Download, 
  PlayCircle, 
  Star, 
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { TRAINING_PROGRESS } from '../constants';
import { cn } from '../lib/utils';

export function MyTraining() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">My Learning Portfolio</h2>
          <p className="text-on-surface-variant mt-1">Track your professional growth and upcoming certifications.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 primary-gradient text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
            <Zap className="w-4 h-4" />
            Explore Courses
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Completed', value: '12', icon: CheckCircle2, color: 'text-green-500' },
          { label: 'In Progress', value: '03', icon: PlayCircle, color: 'text-primary' },
          { label: 'Certifications', value: '05', icon: Award, color: 'text-tertiary' },
          { label: 'Learning Hours', value: '142', icon: Clock, color: 'text-on-surface-variant' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-white rounded-2xl border border-outline-variant/10 shadow-sm">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-surface-container-low mb-4", stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black font-headline text-on-surface">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black font-headline text-on-surface">Active Learning</h3>
              <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {TRAINING_PROGRESS.map((module) => (
                <div key={module.id} className="group p-6 bg-surface-container-low/50 rounded-2xl border border-transparent hover:border-primary/20 hover:bg-white transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-on-surface">{module.title}</h4>
                        <p className="text-xs text-on-surface-variant font-medium">Module {module.id.split('-')[1]}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black font-headline text-primary">{module.progress}%</p>
                      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Progress</p>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden mb-6">
                    <div 
                      className="h-full primary-gradient rounded-full transition-all duration-1000" 
                      style={{ width: `${module.progress}%` }} 
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> 4h 20m left
                      </span>
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3" /> High Priority
                      </span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      Continue Learning <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-tertiary text-white p-8 rounded-2xl shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Award className="w-24 h-24" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[10px] font-bold text-tertiary-fixed-dim uppercase tracking-[0.2em] mb-8">Next Certification</h3>
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-black font-headline tracking-tight">Level 3 Manager</span>
              </div>
              <p className="text-xs text-tertiary-fixed-dim font-medium leading-relaxed">Complete 2 more modules to unlock your leadership credential.</p>
              <button className="mt-8 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                View Requirements <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-6">Recent Achievements</h3>
            <div className="space-y-6">
              {[
                { title: 'Strategic Planning', date: 'Oct 12, 2024', icon: ShieldCheck },
                { title: 'Financial Audit v2', date: 'Sept 28, 2024', icon: Award },
                { title: 'Team Leadership', date: 'Aug 15, 2024', icon: Star },
              ].map((achievement, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <achievement.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{achievement.title}</p>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-0.5">{achievement.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 border border-outline-variant text-[10px] font-black text-on-surface-variant uppercase tracking-widest rounded-xl hover:bg-surface-container-low transition-all">
              View All Certificates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

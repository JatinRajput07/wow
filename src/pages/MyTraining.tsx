import React, { useState } from 'react';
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
  Zap,
  Info
} from 'lucide-react';
import { TRAINING_PROGRESS } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const ROADMAP_STEPS = [
  { 
    label: 'Associate', 
    level: '4', 
    status: 'completed',
    modules: [],
    time: '0h'
  },
  { 
    label: 'Senior Analyst', 
    level: '4', 
    status: 'completed',
    modules: [],
    time: '0h'
  },
  { 
    label: 'Manager', 
    level: '3', 
    status: 'future',
    modules: [
      { name: 'Advanced Leadership Certification', duration: '40h' },
      { name: 'Strategic P&L Management', duration: '32h' },
      { name: 'Team Succession Planning', duration: '15h' }
    ],
    time: '87h'
  },
  { 
    label: 'Director', 
    level: '2', 
    status: 'future',
    modules: [
      { name: 'Executive Strategy Workshop', duration: '60h' },
      { name: 'Global Operations & Logistics', duration: '45h' },
      { name: 'Corporate Governance', duration: '20h' }
    ],
    time: '125h'
  },
];

export function MyTraining() {
  const [selectedLevel, setSelectedLevel] = useState(ROADMAP_STEPS[2]); // Default to next level
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [loadingSummaries, setLoadingSummaries] = useState<Record<string, boolean>>({});
  const [expandedWoW, setExpandedWoW] = useState<string | null>(null);

  const generateSummary = async (moduleId: string, title: string, description: string) => {
    if (summaries[moduleId]) return; // Don't regenerate if already exists

    setLoadingSummaries(prev => ({ ...prev, [moduleId]: true }));
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a concise summary of key takeaways and learning objectives for a "Way of Work" (Standard Operating Procedure) titled "${title}". 
        Description: ${description}
        Format the output as a short paragraph or 3-4 bullet points. Keep it professional and focused on operational excellence.`,
      });

      const summary = response.text || "Could not generate summary at this time.";
      setSummaries(prev => ({ ...prev, [moduleId]: summary }));
    } catch (error) {
      console.error("AI Summary Error:", error);
      setSummaries(prev => ({ ...prev, [moduleId]: "Error generating summary. Please try again." }));
    } finally {
      setLoadingSummaries(prev => ({ ...prev, [moduleId]: false }));
    }
  };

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
              <h3 className="text-lg font-black font-headline text-on-surface">Assigned Way of Work (Training)</h3>
              <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {TRAINING_PROGRESS.map((wow) => (
                <div 
                  key={wow.id} 
                  className={cn(
                    "group p-6 bg-surface-container-low/50 rounded-2xl border transition-all cursor-pointer",
                    expandedWoW === wow.id ? "border-primary/40 bg-white" : "border-transparent hover:border-primary/20 hover:bg-white"
                  )}
                  onClick={() => setExpandedWoW(expandedWoW === wow.id ? null : wow.id)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-on-surface">{wow.title}</h4>
                        <p className="text-xs text-on-surface-variant font-medium">{wow.type} • {wow.frequency}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black font-headline text-primary">{wow.progress}%</p>
                      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Mastery</p>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden mb-6">
                    <div 
                      className="h-full primary-gradient rounded-full transition-all duration-1000" 
                      style={{ width: `${wow.progress}%` }} 
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> Self-Paced
                      </span>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5",
                        wow.impact === 'Critical' ? "text-error" : "text-on-surface-variant"
                      )}>
                        <TrendingUp className="w-3 h-3" /> {wow.impact} Impact
                      </span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                      {expandedWoW === wow.id ? 'Hide Details' : 'View Workflow'} <ChevronRight className={cn("w-3 h-3 transition-transform", expandedWoW === wow.id && "rotate-90")} />
                    </button>
                  </div>

                  <AnimatePresence>
                    {expandedWoW === wow.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-8 pt-8 border-t border-outline-variant/10 space-y-8">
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

                  {/* AI Summary Section */}
                  <div className="mt-6 pt-6 border-t border-outline-variant/10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-tertiary" />
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">AI Insights</span>
                      </div>
                      {!summaries[wow.id] && !loadingSummaries[wow.id] && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            generateSummary(wow.id, wow.title, wow.description);
                          }}
                          className="text-[9px] font-black text-tertiary uppercase tracking-widest hover:underline"
                        >
                          Generate Summary
                        </button>
                      )}
                    </div>
                    
                    {loadingSummaries[wow.id] && (
                      <div className="flex items-center gap-3 py-2">
                        <div className="w-4 h-4 border-2 border-tertiary/30 border-t-tertiary rounded-full animate-spin" />
                        <span className="text-[10px] font-medium text-on-surface-variant animate-pulse">Analyzing workflow...</span>
                      </div>
                    )}

                    {summaries[wow.id] && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-xs text-on-surface-variant leading-relaxed bg-surface-container-low p-4 rounded-xl border border-outline-variant/5"
                      >
                        {summaries[wow.id]}
                      </motion.div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Career Roadmap</h3>
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">Interactive</span>
            </div>

            <div className="relative mb-10">
              <div className="absolute top-4 left-0 w-full h-0.5 bg-surface-container-high" />
              <div className="relative flex justify-between">
                {ROADMAP_STEPS.map((step, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedLevel(step)}
                    className="relative flex flex-col items-center group"
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black mb-3 outline outline-4 outline-white transition-all z-10",
                      step.status === 'completed' 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : selectedLevel.label === step.label
                          ? "bg-tertiary text-white shadow-lg shadow-tertiary/20 scale-110"
                          : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
                    )}>
                      {step.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : step.level}
                    </div>
                    <p className={cn(
                      "text-[9px] font-black uppercase tracking-tighter transition-colors",
                      selectedLevel.label === step.label ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface"
                    )}>
                      {step.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedLevel.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/5"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black text-on-surface uppercase tracking-widest">
                    {selectedLevel.status === 'completed' ? 'Level Attained' : `Requirements for ${selectedLevel.label}`}
                  </h4>
                  {selectedLevel.status === 'future' && (
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-tertiary uppercase tracking-widest">
                      <Clock className="w-3 h-3" /> {selectedLevel.time}
                    </div>
                  )}
                </div>

                {selectedLevel.status === 'completed' ? (
                  <div className="flex flex-col items-center py-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
                      <Award className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-on-surface">Certification Completed</p>
                    <p className="text-xs text-on-surface-variant mt-1">You have successfully mastered all modules for this level.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedLevel.modules.map((mod, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-outline-variant/10">
                        <div className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                          <span className="text-[11px] font-bold text-on-surface">{mod.name}</span>
                        </div>
                        <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">{mod.duration}</span>
                      </div>
                    ))}
                    <button className="w-full mt-4 py-3 bg-tertiary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2">
                      Enroll in Path <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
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

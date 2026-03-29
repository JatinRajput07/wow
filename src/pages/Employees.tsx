import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  UserPlus,
  ArrowUpDown,
  X,
  Save,
  Trash2,
  Check,
  ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EMPLOYEES } from '../constants';
import { cn } from '../lib/utils';

interface FilterState {
  departments: string[];
  statuses: string[];
  locations: string[];
  levels: string[];
  roles: string[];
  joinedAfter: string;
}

interface FilterPreset {
  id: string;
  name: string;
  filters: FilterState;
}

const INITIAL_FILTERS: FilterState = {
  departments: [],
  statuses: [],
  locations: [],
  levels: [],
  roles: [],
  joinedAfter: '',
};

type SortKey = 'name' | 'role' | 'department' | 'joinedDate';
type SortOrder = 'asc' | 'desc';

export function Employees() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; order: SortOrder }>({ key: 'name', order: 'asc' });
  
  const [presets, setPresets] = useState<FilterPreset[]>(() => {
    const saved = localStorage.getItem('employee_filter_presets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse presets', e);
      }
    }
    return [
      { id: '1', name: 'Active Engineering', filters: { ...INITIAL_FILTERS, departments: ['Engineering'], statuses: ['Active'] } },
      { id: '2', name: 'London HQ Team', filters: { ...INITIAL_FILTERS, locations: ['London HQ'] } },
    ];
  });

  const [newPresetName, setNewPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  // Persistence for presets
  React.useEffect(() => {
    localStorage.setItem('employee_filter_presets', JSON.stringify(presets));
  }, [presets]);

  // Derived data for filter options
  const departments = useMemo(() => Array.from(new Set(EMPLOYEES.map(e => e.department))).sort(), []);
  const statuses = useMemo(() => Array.from(new Set(EMPLOYEES.map(e => e.status || 'Active'))).sort(), []);
  const locations = useMemo(() => Array.from(new Set(EMPLOYEES.map(e => e.location || 'Unknown'))).sort(), []);
  const levels = useMemo(() => Array.from(new Set(EMPLOYEES.map(e => e.level))).sort(), []);
  const roles = useMemo(() => Array.from(new Set(EMPLOYEES.map(e => e.role))).sort(), []);

  const filteredEmployees = useMemo(() => {
    let result = EMPLOYEES.filter(employee => {
      const matchesSearch = 
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDept = filters.departments.length === 0 || filters.departments.includes(employee.department);
      const matchesStatus = filters.statuses.length === 0 || filters.statuses.includes(employee.status || 'Active');
      const matchesLocation = filters.locations.length === 0 || filters.locations.includes(employee.location || 'Unknown');
      const matchesLevel = filters.levels.length === 0 || filters.levels.includes(employee.level);
      const matchesRole = filters.roles.length === 0 || filters.roles.includes(employee.role);
      
      let matchesDate = true;
      if (filters.joinedAfter && employee.joinedDate) {
        matchesDate = new Date(employee.joinedDate) >= new Date(filters.joinedAfter);
      }

      return matchesSearch && matchesDept && matchesStatus && matchesLocation && matchesLevel && matchesRole && matchesDate;
    });

    // Sorting
    result.sort((a, b) => {
      const valA = a[sortConfig.key] || '';
      const valB = b[sortConfig.key] || '';
      
      if (valA < valB) return sortConfig.order === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.order === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchTerm, filters, sortConfig]);

  const toggleFilter = (type: keyof FilterState, value: string) => {
    if (type === 'joinedAfter') {
      setFilters(prev => ({ ...prev, joinedAfter: value }));
      return;
    }
    
    setFilters(prev => ({
      ...prev,
      [type]: (prev[type] as string[]).includes(value)
        ? (prev[type] as string[]).filter(v => v !== value)
        : [...(prev[type] as string[]), value]
    }));
  };

  const handleSort = (key: SortKey) => {
    setSortConfig(prev => ({
      key,
      order: prev.key === key && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const clearFilters = () => setFilters(INITIAL_FILTERS);

  const savePreset = () => {
    if (!newPresetName.trim()) return;
    const newPreset: FilterPreset = {
      id: Math.random().toString(36).substr(2, 9),
      name: newPresetName,
      filters: { ...filters }
    };
    setPresets([...presets, newPreset]);
    setNewPresetName('');
    setShowSavePreset(false);
  };

  const deletePreset = (id: string) => {
    setPresets(presets.filter(p => p.id !== id));
  };

  const applyPreset = (preset: FilterPreset) => {
    setFilters(preset.filters);
  };

  const activeFilterCount = 
    filters.departments.length + 
    filters.statuses.length + 
    filters.locations.length + 
    filters.levels.length + 
    filters.roles.length + 
    (filters.joinedAfter ? 1 : 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Workforce Directory</h2>
          <p className="text-on-surface-variant mt-1">Manage and monitor the global talent pool across all organizational units.</p>
        </div>
        <button 
          onClick={() => navigate('/employees/add')}
          className="flex items-center gap-2 px-6 py-3 primary-gradient text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
        >
          <UserPlus className="w-5 h-5" />
          Add New Employee
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name, role, or department..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 border rounded-xl text-sm font-bold transition-all shadow-sm relative",
                showFilters || activeFilterCount > 0 
                  ? "bg-primary/5 border-primary text-primary" 
                  : "bg-white border-outline-variant/10 text-on-surface-variant hover:bg-surface-container-low"
              )}
            >
              <Filter className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-white border border-outline-variant/10 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-low transition-all shadow-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Advanced Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-outline-variant/20 shadow-xl p-6 animate-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {/* Departments */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Departments</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {departments.map(dept => (
                    <label key={dept} className="flex items-center gap-3 group cursor-pointer">
                      <div 
                        onClick={() => toggleFilter('departments', dept)}
                        className={cn(
                          "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                          filters.departments.includes(dept) ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
                        )}
                      >
                        {filters.departments.includes(dept) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{dept}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Roles */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Roles</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {roles.map(role => (
                    <label key={role} className="flex items-center gap-3 group cursor-pointer">
                      <div 
                        onClick={() => toggleFilter('roles', role)}
                        className={cn(
                          "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                          filters.roles.includes(role) ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
                        )}
                      >
                        {filters.roles.includes(role) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{role}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Levels & Status */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Level</h4>
                  <div className="space-y-2">
                    {levels.map(level => (
                      <label key={level} className="flex items-center gap-3 group cursor-pointer">
                        <div 
                          onClick={() => toggleFilter('levels', level)}
                          className={cn(
                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                            filters.levels.includes(level) ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
                          )}
                        >
                          {filters.levels.includes(level) && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Status</h4>
                  <div className="space-y-2">
                    {statuses.map(status => (
                      <label key={status} className="flex items-center gap-3 group cursor-pointer">
                        <div 
                          onClick={() => toggleFilter('statuses', status)}
                          className={cn(
                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                            filters.statuses.includes(status) ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
                          )}
                        >
                          {filters.statuses.includes(status) && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Locations & Date */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Location</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                    {locations.map(loc => (
                      <label key={loc} className="flex items-center gap-3 group cursor-pointer">
                        <div 
                          onClick={() => toggleFilter('locations', loc)}
                          className={cn(
                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                            filters.locations.includes(loc) ? "bg-primary border-primary" : "border-outline group-hover:border-primary/50"
                          )}
                        >
                          {filters.locations.includes(loc) && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700">{loc}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Joined After</h4>
                  <input 
                    type="date" 
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary"
                    value={filters.joinedAfter}
                    onChange={(e) => toggleFilter('joinedAfter', e.target.value)}
                  />
                </div>
              </div>

              {/* Presets */}
              <div className="space-y-4 border-l border-slate-100 pl-8">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Saved Presets</h4>
                <div className="space-y-2">
                  {presets.map(preset => (
                    <div key={preset.id} className="flex items-center justify-between group">
                      <button 
                        onClick={() => applyPreset(preset)}
                        className="text-sm font-bold text-slate-600 hover:text-primary transition-colors text-left"
                      >
                        {preset.name}
                      </button>
                      <button 
                        onClick={() => deletePreset(preset.id)}
                        className="p-1 text-slate-300 hover:text-error opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {presets.length === 0 && (
                    <p className="text-[10px] text-slate-400 font-medium italic">No presets saved</p>
                  )}
                </div>
                
                <div className="pt-4">
                  {!showSavePreset ? (
                    <button 
                      onClick={() => setShowSavePreset(true)}
                      className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
                    >
                      <Save className="w-3 h-3" /> Save Current
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Preset name..." 
                        className="w-full text-[10px] font-bold p-2 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary"
                        value={newPresetName}
                        onChange={(e) => setNewPresetName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && savePreset()}
                      />
                      <div className="flex gap-2">
                        <button onClick={savePreset} className="flex-1 bg-primary text-white text-[10px] font-bold py-1.5 rounded-lg">Save</button>
                        <button onClick={() => setShowSavePreset(false)} className="flex-1 bg-slate-100 text-slate-600 text-[10px] font-bold py-1.5 rounded-lg">Cancel</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                {filters.departments.map(v => (
                  <span key={v} className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-lg">
                    {v} <X onClick={() => toggleFilter('departments', v)} className="w-3 h-3 cursor-pointer" />
                  </span>
                ))}
                {filters.roles.map(v => (
                  <span key={v} className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-lg">
                    {v} <X onClick={() => toggleFilter('roles', v)} className="w-3 h-3 cursor-pointer" />
                  </span>
                ))}
                {filters.levels.map(v => (
                  <span key={v} className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-600 text-[10px] font-bold rounded-lg">
                    {v} <X onClick={() => toggleFilter('levels', v)} className="w-3 h-3 cursor-pointer" />
                  </span>
                ))}
                {filters.statuses.map(v => (
                  <span key={v} className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-lg">
                    {v} <X onClick={() => toggleFilter('statuses', v)} className="w-3 h-3 cursor-pointer" />
                  </span>
                ))}
                {filters.locations.map(v => (
                  <span key={v} className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg">
                    {v} <X onClick={() => toggleFilter('locations', v)} className="w-3 h-3 cursor-pointer" />
                  </span>
                ))}
                {filters.joinedAfter && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-lg">
                    After: {filters.joinedAfter} <X onClick={() => toggleFilter('joinedAfter', '')} className="w-3 h-3 cursor-pointer" />
                  </span>
                )}
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <button 
                  onClick={clearFilters}
                  className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors"
                >
                  Clear All
                </button>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="px-6 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th 
                  className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest cursor-pointer hover:text-on-surface transition-colors"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-2">
                    Employee 
                    <ArrowUpDown className={cn("w-3 h-3", sortConfig.key === 'name' ? "text-primary" : "text-on-surface-variant/30")} />
                  </div>
                </th>
                <th 
                  className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest cursor-pointer hover:text-on-surface transition-colors"
                  onClick={() => handleSort('role')}
                >
                  <div className="flex items-center gap-2">
                    Role & Dept
                    <ArrowUpDown className={cn("w-3 h-3", sortConfig.key === 'role' ? "text-primary" : "text-on-surface-variant/30")} />
                  </div>
                </th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th 
                  className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest cursor-pointer hover:text-on-surface transition-colors"
                  onClick={() => handleSort('joinedDate')}
                >
                  <div className="flex items-center gap-2">
                    Joined Date
                    <ArrowUpDown className={cn("w-3 h-3", sortConfig.key === 'joinedDate' ? "text-primary" : "text-on-surface-variant/30")} />
                  </div>
                </th>
                <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredEmployees.map((employee) => (
                <tr 
                  key={employee.id} 
                  className="group hover:bg-surface-container-low/30 transition-colors cursor-pointer"
                  onClick={() => navigate(`/employees/${employee.id}`)}
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img 
                        src={employee.avatar} 
                        alt={employee.name} 
                        className="w-10 h-10 rounded-full object-cover border border-slate-100"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="text-sm font-bold text-on-surface">{employee.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium">{employee.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div>
                      <p className="text-sm font-bold text-on-surface">{employee.role}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">{employee.department}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                      employee.status === 'Active' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                    )}>
                      {employee.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs font-medium">{employee.location}</span>
                      </div>
                      <p className="text-[10px] text-on-surface-variant/60 font-medium">{employee.joinedDate}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/employees/${employee.id}/edit`);
                        }}
                        className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-on-surface-variant/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3 opacity-40">
                      <Search className="w-10 h-10" />
                      <p className="text-sm font-bold uppercase tracking-widest">No employees found matching criteria</p>
                      <button onClick={clearFilters} className="text-xs text-primary underline font-bold">Clear all filters</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-4 bg-surface-container-low/50 flex items-center justify-between">
          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Showing {filteredEmployees.length} of 1,284 Employees</p>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 rounded-lg border border-outline-variant text-[10px] font-bold text-on-surface-variant uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-1.5 rounded-lg border border-outline-variant text-[10px] font-bold text-on-surface-variant uppercase tracking-widest hover:bg-white transition-all">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

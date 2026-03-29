export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  level: string;
  avatar: string;
  email?: string;
  phone?: string;
  joinedDate?: string;
  status?: 'Active' | 'Inactive';
  location?: string;
  skills?: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  head: Employee | null;
  totalEmployees: number;
  icon: string;
  color: string;
}

export interface WoWStep {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface WayOfWork {
  id: string;
  title: string;
  description: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Bi-Weekly';
  type: string;
  status: 'Validated' | 'Pending' | 'Overdue' | 'Pending Approval' | 'Active';
  impact: 'Low' | 'Medium' | 'High' | 'Critical';
  steps?: WoWStep[];
  responsibilities?: string[];
  tools?: string[];
  expectedOutcomes?: string[];
  attachment?: {
    name: string;
    type: 'file' | 'link';
  };
  validatedBy?: string;
  validatedAt?: string;
  valueImpact?: number;
  employeeId?: string;
  departmentId?: string;
  progress?: number; // Added for training tracking
}

export interface CriticalAction {
  id: string;
  subject: string;
  description: string;
  category: string;
  deadline: string;
  status: 'urgent' | 'pending' | 'overdue';
  icon: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  type: 'Video' | 'Document';
  progress: number;
  totalTime?: string;
  currentTime?: string;
  status: 'In Progress' | 'Assessment Ready' | 'Completed';
}

export interface RolePermission {
  module: string;
  description: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

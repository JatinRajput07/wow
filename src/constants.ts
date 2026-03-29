import { Employee, CriticalAction, TrainingModule, Department, WayOfWork } from './types';

export const EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Elena Rodriguez',
    role: 'Junior Consultant',
    department: 'Advisory',
    level: 'Junior',
    avatar: 'https://picsum.photos/seed/elena/100/100',
    email: 'e.rodriguez@executive.com',
    phone: '+1 (555) 123-4567',
    joinedDate: '2022-06-15',
    status: 'Active',
    location: 'Madrid Office',
    skills: ['Strategic Planning', 'Financial Audit'],
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Level 4 Analyst',
    department: 'Operations',
    level: 'Mid',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    email: 'm.thorne@executive.com',
    phone: '+1 (555) 987-6543',
    joinedDate: '2020-03-10',
    status: 'Active',
    location: 'London HQ',
    skills: ['Process Optimization', 'Data Visualization'],
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'Senior Associate',
    department: 'HR Ops',
    level: 'Senior',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    email: 's.jenkins@executive.com',
    phone: '+1 (555) 456-7890',
    joinedDate: '2018-11-20',
    status: 'Active',
    location: 'New York Office',
    skills: ['Team Leadership', 'Policy Design'],
  },
  {
    id: '4',
    name: 'David Chen',
    role: 'Lead Developer',
    department: 'Engineering',
    level: 'Senior',
    avatar: 'https://picsum.photos/seed/david/100/100',
    email: 'd.chen@executive.com',
    phone: '+1 (555) 222-3333',
    joinedDate: '2019-01-05',
    status: 'Active',
    location: 'San Francisco HQ',
    skills: ['Cloud Architecture', 'DevOps'],
  },
  {
    id: '5',
    name: 'Liam Vance',
    role: 'Level 4',
    department: 'Finance',
    level: 'Mid',
    avatar: 'https://picsum.photos/seed/liam/100/100',
    email: 'l.vance@executive.com',
    phone: '+1 (555) 888-9999',
    joinedDate: '2021-09-12',
    status: 'Active',
    location: 'Chicago Office',
    skills: ['Financial Analysis', 'Risk Management'],
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'Senior Analyst',
    department: 'Finance & Admin',
    level: 'Level 4',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXC2Hfciyowa76YD-xxtrIVhPLPItPG6jlVC39SsgojMObjEjF3iEu1V6tZBnzYrMiTZfq8baePFsv9s1FtB-9OLIFYm2KILNAcpmaJLbV8KuENZLwWBKuQosVAHxnIoYAe6U4QAPmxV6k6QntecRzVSguRCZvpMdZo4KsFYOzMnPshb9DeVdXZug1_ap5vfymOtaq7tuDeGaRRsAep2YFESXfXDyTyzeb-WquA0_DT31baGSaobh5T3ifSlMFvir3oe1plieLeffctY',
    email: 'm.chen@indigoleger.com',
    phone: '+65 8291 0042',
    joinedDate: '2019-03-14',
    status: 'Active',
    location: 'Singapore HQ',
    skills: ['Financial Analysis', 'Process Optimization', 'Data Visualization', 'Strategic Planning', 'Risk Management', 'Python / SQL'],
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: '1',
    name: 'Product & Engineering',
    description: 'Core Infrastructure & UX',
    head: EMPLOYEES[1],
    totalEmployees: 142,
    icon: 'developer_board',
    color: 'bg-primary',
  },
  {
    id: '2',
    name: 'Financial Operations',
    description: 'Treasury & Compliance',
    head: EMPLOYEES[0],
    totalEmployees: 28,
    icon: 'payments',
    color: 'bg-tertiary',
  },
  {
    id: '3',
    name: 'Marketing & Growth',
    description: 'Acquisition & Branding',
    head: null,
    totalEmployees: 54,
    icon: 'campaign',
    color: 'bg-on-tertiary-fixed-variant',
  },
  {
    id: '4',
    name: 'Legal & Governance',
    description: 'Policy & Strategic Risk',
    head: {
      id: 'arthur',
      name: 'Arthur Vance',
      role: 'Head of Legal',
      department: 'Legal',
      level: 'Senior',
      avatar: 'https://picsum.photos/seed/arthur/100/100'
    } as Employee,
    totalEmployees: 12,
    icon: 'gavel',
    color: 'bg-primary',
  },
];

export const WAY_OF_WORK_ENTRIES: WayOfWork[] = [
  {
    id: 'wow-1',
    title: 'Daily Code Review Protocol',
    description: 'Standard operating procedure for daily peer reviews to ensure code quality and knowledge sharing.',
    frequency: 'Daily',
    type: 'Process Compliance',
    status: 'Active',
    impact: 'High',
    steps: [
      { id: 's1', title: 'Pull Request Review', description: 'Review all open PRs in the assigned repository.', order: 1 },
      { id: 's2', title: 'Commentary & Feedback', description: 'Provide constructive feedback on logic, style, and performance.', order: 2 },
      { id: 's3', title: 'Approval/Rejection', description: 'Approve or request changes based on the review.', order: 3 },
      { id: 's4', title: 'Knowledge Sync', description: 'Briefly discuss complex changes with the author if needed.', order: 4 }
    ],
    responsibilities: ['Senior Developer', 'Lead Developer'],
    tools: ['GitHub', 'Slack', 'SonarQube'],
    expectedOutcomes: ['Zero critical bugs in production', 'Consistent coding standards', 'Team knowledge growth'],
    attachment: { name: 'github_standards.pdf', type: 'file' },
    employeeId: '4', // David Chen
    departmentId: '1',
    progress: 85
  },
  {
    id: 'wow-2',
    title: 'Financial Reconciliation',
    description: 'Standard operating procedure for EOD ledger balancing and discrepancy reporting.',
    frequency: 'Daily',
    type: 'Process Compliance',
    status: 'Active',
    impact: 'Critical',
    steps: [
      { id: 's1', title: 'Data Extraction', description: 'Extract daily transaction logs from the core banking system.', order: 1 },
      { id: 's2', title: 'Ledger Matching', description: 'Match internal logs with external bank statements.', order: 2 },
      { id: 's3', title: 'Discrepancy Logging', description: 'Identify and log any mismatches for investigation.', order: 3 },
      { id: 's4', title: 'Final Report', description: 'Generate and sign off on the daily reconciliation report.', order: 4 }
    ],
    responsibilities: ['Finance Manager', 'Accountant'],
    tools: ['SAP', 'Excel', 'Internal Ledger Tool'],
    expectedOutcomes: ['100% accurate financial records', 'Early detection of fraud or errors'],
    attachment: { name: 'reconciliation_template.xlsx', type: 'file' },
    employeeId: 'marcus-chen',
    departmentId: '2',
    progress: 45
  },
  {
    id: 'wow-3',
    title: 'Client Onboarding Flow',
    description: 'Standardized process for onboarding new enterprise clients into the ecosystem.',
    frequency: 'Monthly',
    type: 'Customer Success',
    status: 'Active',
    impact: 'High',
    steps: [
      { id: 's1', title: 'Initial Kickoff', description: 'Schedule and conduct the kickoff meeting with the client.', order: 1 },
      { id: 's2', title: 'Requirement Gathering', description: 'Document specific client needs and configuration requirements.', order: 2 },
      { id: 's3', title: 'System Setup', description: 'Configure the client environment based on requirements.', order: 3 },
      { id: 's4', title: 'Training Session', description: 'Conduct a walkthrough of the platform for client stakeholders.', order: 4 }
    ],
    responsibilities: ['Account Manager', 'Implementation Specialist'],
    tools: ['Salesforce', 'Zoom', 'Internal Admin Panel'],
    expectedOutcomes: ['Successful client activation', 'High initial NPS score'],
    employeeId: '1', // Elena Rodriguez
    departmentId: '3',
    progress: 10
  }
];

export const CRITICAL_ACTIONS: CriticalAction[] = [
  {
    id: '1',
    subject: 'New Executive Access',
    description: 'Admin Level Authorization',
    category: 'Account Approval',
    deadline: '2h Left',
    status: 'urgent',
    icon: 'lock',
  },
  {
    id: '2',
    subject: 'Q3 Workflow Validation',
    description: 'Operations Dept.',
    category: 'Way of Work',
    deadline: '1d Left',
    status: 'pending',
    icon: 'assignment_turned_in',
  },
  {
    id: '3',
    subject: 'Internal Promotion Audit',
    description: 'Human Resources',
    category: 'Policy Check',
    deadline: 'Overdue',
    status: 'overdue',
    icon: 'school',
  },
];

export const TRAINING_PROGRESS: (WayOfWork & { employee: Employee })[] = [
  {
    ...WAY_OF_WORK_ENTRIES[0],
    employee: EMPLOYEES[3], // David Chen
  },
  {
    ...WAY_OF_WORK_ENTRIES[1],
    employee: EMPLOYEES[5], // Marcus Chen
  },
  {
    ...WAY_OF_WORK_ENTRIES[2],
    employee: EMPLOYEES[0], // Elena Rodriguez
  }
];

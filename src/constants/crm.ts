import type { LeadPriority, LeadSource, LeadStage, TaskPriority, TaskStatus, TaskType } from '../types/crm';

export const LEAD_STAGES: LeadStage[] = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal',
  'Negotiation',
  'Won',
  'Lost',
];

export const LEAD_SOURCES: LeadSource[] = [
  'Website',
  'Facebook',
  'Instagram',
  'WhatsApp',
  'Referral',
  'Manual',
];

export const LEAD_PRIORITIES: LeadPriority[] = ['High', 'Medium', 'Low'];

export const TEAM_OWNERS = ['Riya Sharma', 'Kabir Verma', 'Ananya Rao'];

export const TASK_TYPES: TaskType[] = ['Call', 'Meeting', 'Email', 'WhatsApp', 'Reminder'];
export const TASK_STATUSES: TaskStatus[] = ['Pending', 'Completed', 'Overdue'];
export const TASK_PRIORITIES: TaskPriority[] = ['Low', 'Medium', 'High'];

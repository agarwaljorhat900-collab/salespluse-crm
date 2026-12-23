export type LeadStage =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export type LeadSource =
  | 'Website'
  | 'Facebook'
  | 'Instagram'
  | 'WhatsApp'
  | 'Referral'
  | 'Manual';

export type LeadPriority = 'High' | 'Medium' | 'Low';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface LeadTimelineEvent {
  id: string;
  type: 'created' | 'status' | 'note' | 'attachment' | 'tag' | 'whatsapp' | 'edited';
  message: string;
  timestamp: string;
  actor: string;
}

export interface LeadNote {
  id: string;
  content: string;
  createdAt: string;
  author: string;
}

export interface LeadAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  stage: LeadStage;
  priority: LeadPriority;
  owner: string;
  source: LeadSource;
  nextFollowUp: string;
  lastContacted: string;
  whatsappSent: boolean;
  tags: string[];
  notesList: LeadNote[];
  attachments: LeadAttachment[];
  timeline: LeadTimelineEvent[];
}

export type TaskType = 'Call' | 'Meeting' | 'Email' | 'WhatsApp' | 'Reminder';
export type TaskStatus = 'Pending' | 'Completed' | 'Overdue';

export interface TaskReminder {
  id: string;
  title: string;
  leadId?: string;
  leadName: string;
  dueDate: string; // YYYY-MM-DD or 'Today' / 'Tomorrow'
  dueTime: string;
  type: TaskType;
  status: TaskStatus;
  priority: TaskPriority;
  completed: boolean;
  notes?: string;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  trigger: string;
  message: string;
  active: boolean;
  sentCount: number;
}

export interface WhatsAppLog {
  id: string;
  leadName: string;
  phone: string;
  templateName: string;
  sentAt: string;
  status: 'Delivered' | 'Read' | 'Replied';
}

export interface WorkspaceUser {
  name: string;
  company: string;
  email: string;
}

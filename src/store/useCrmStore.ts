import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Lead,
  LeadAttachment,
  LeadPriority,
  LeadSource,
  LeadStage,
  TaskReminder,
  TaskStatus,
  WhatsAppLog,
  WhatsAppTemplate,
  WorkspaceUser,
} from '../types/crm';

export interface LeadFormInput {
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
  tags?: string[];
}

interface CrmState {
  user: WorkspaceUser | null;
  leads: Lead[];
  tasks: TaskReminder[];
  templates: WhatsAppTemplate[];
  whatsappLogs: WhatsAppLog[];
  setUser: (user: WorkspaceUser) => void;
  addLead: (lead: LeadFormInput) => void;
  importLeads: (leads: LeadFormInput[]) => void;
  updateLead: (id: string, updates: Partial<LeadFormInput>) => void;
  updateLeadStage: (id: string, stage: LeadStage) => void;
  deleteLead: (id: string) => void;
  addLeadNote: (leadId: string, content: string, author?: string) => void;
  addLeadTag: (leadId: string, tag: string) => void;
  removeLeadTag: (leadId: string, tag: string) => void;
  addLeadAttachment: (leadId: string, attachment: Omit<LeadAttachment, 'id' | 'uploadedAt'>) => void;
  removeLeadAttachment: (leadId: string, attachmentId: string) => void;
  addTask: (task: Omit<TaskReminder, 'id' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;
  toggleTemplate: (id: string) => void;
  sendWhatsAppMessage: (leadId: string, templateId: string) => void;
  resetDemoData: () => void;
}

const nowLabel = () =>
  new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Aarav Mehta',
    company: 'KiteFlow Logistics',
    email: 'aarav@kiteflow.io',
    phone: '+91 98201 44120',
    value: 14500,
    stage: 'Proposal',
    priority: 'High',
    owner: 'Riya Sharma',
    source: 'Website',
    nextFollowUp: 'Today, 4:00 PM',
    lastContacted: '2 hours ago',
    whatsappSent: true,
    tags: ['Enterprise', 'Hot Lead'],
    notesList: [
      {
        id: 'n-1',
        content: 'Requested custom onboarding timeline for 18 sales reps.',
        createdAt: 'Today, 11:30 AM',
        author: 'Riya Sharma',
      },
    ],
    attachments: [
      {
        id: 'att-1',
        name: 'KiteFlow_Proposal_v2.pdf',
        size: '1.4 MB',
        type: 'application/pdf',
        uploadedAt: 'Today, 1:15 PM',
      },
    ],
    timeline: [
      {
        id: 'tl-1',
        type: 'whatsapp',
        message: 'Sent Post-Call Summary via WhatsApp',
        timestamp: 'Today, 1:42 PM',
        actor: 'Riya Sharma',
      },
      {
        id: 'tl-2',
        type: 'status',
        message: 'Stage updated to Proposal',
        timestamp: 'Today, 12:00 PM',
        actor: 'Riya Sharma',
      },
      {
        id: 'tl-3',
        type: 'created',
        message: 'Lead captured from Website',
        timestamp: 'Yesterday, 4:10 PM',
        actor: 'System',
      },
    ],
  },
  {
    id: 'lead-2',
    name: 'Elena Rostova',
    company: 'Northstar Studio',
    email: 'elena@northstar.design',
    phone: '+1 415 890 2311',
    value: 8200,
    stage: 'Qualified',
    priority: 'Medium',
    owner: 'Kabir Verma',
    source: 'WhatsApp',
    nextFollowUp: 'Tomorrow, 11:00 AM',
    lastContacted: 'Yesterday',
    whatsappSent: true,
    tags: ['Design Agency', 'WhatsApp'],
    notesList: [
      {
        id: 'n-2',
        content: 'Interested in automated WhatsApp follow-up sequences.',
        createdAt: 'Yesterday, 5:00 PM',
        author: 'Kabir Verma',
      },
    ],
    attachments: [],
    timeline: [
      {
        id: 'tl-4',
        type: 'whatsapp',
        message: 'Sent Instant Lead Welcome via WhatsApp',
        timestamp: 'Yesterday, 4:15 PM',
        actor: 'Kabir Verma',
      },
      {
        id: 'tl-5',
        type: 'created',
        message: 'Lead captured from WhatsApp',
        timestamp: 'Yesterday, 4:10 PM',
        actor: 'System',
      },
    ],
  },
  {
    id: 'lead-3',
    name: 'Marcus Vance',
    company: 'Apex Hardware',
    email: 'm.vance@apexhw.com',
    phone: '+1 312 642 9981',
    value: 22000,
    stage: 'Negotiation',
    priority: 'High',
    owner: 'Riya Sharma',
    source: 'Instagram',
    nextFollowUp: 'Today, 5:30 PM',
    lastContacted: '4 hours ago',
    whatsappSent: false,
    tags: ['Decision Maker', 'Q4'],
    notesList: [
      {
        id: 'n-3',
        content: 'Reviewing annual seat count and rollout schedule.',
        createdAt: 'Today, 10:20 AM',
        author: 'Riya Sharma',
      },
    ],
    attachments: [],
    timeline: [
      {
        id: 'tl-6',
        type: 'status',
        message: 'Stage updated to Negotiation',
        timestamp: 'Today, 10:25 AM',
        actor: 'Riya Sharma',
      },
    ],
  },
  {
    id: 'lead-4',
    name: 'Priya Nair',
    company: 'Verdant Foods',
    email: 'priya@verdantfoods.in',
    phone: '+91 99001 78234',
    value: 6400,
    stage: 'New',
    priority: 'Medium',
    owner: 'Ananya Rao',
    source: 'Referral',
    nextFollowUp: 'Today, 6:15 PM',
    lastContacted: 'Just now',
    whatsappSent: false,
    tags: ['Referral'],
    notesList: [],
    attachments: [],
    timeline: [
      {
        id: 'tl-7',
        type: 'created',
        message: 'Referred by KiteFlow Logistics',
        timestamp: 'Today, 9:00 AM',
        actor: 'Ananya Rao',
      },
    ],
  },
  {
    id: 'lead-5',
    name: 'Daniel Chen',
    company: 'Lumina Health',
    email: 'dchen@luminahealth.co',
    phone: '+1 650 401 7742',
    value: 19800,
    stage: 'Won',
    priority: 'High',
    owner: 'Kabir Verma',
    source: 'Website',
    nextFollowUp: 'Next Monday',
    lastContacted: '1 day ago',
    whatsappSent: true,
    tags: ['Healthcare', 'Closed'],
    notesList: [
      {
        id: 'n-5',
        content: 'Signed off on Phase 1 rollout for 25 seats.',
        createdAt: 'Yesterday, 6:00 PM',
        author: 'Kabir Verma',
      },
    ],
    attachments: [],
    timeline: [
      {
        id: 'tl-8',
        type: 'status',
        message: 'Deal marked as Won',
        timestamp: 'Yesterday, 6:05 PM',
        actor: 'Kabir Verma',
      },
    ],
  },
  {
    id: 'lead-6',
    name: 'Sofia Alvarez',
    company: 'Solis Interiors',
    email: 'sofia@solisinteriors.es',
    phone: '+34 612 889 310',
    value: 11200,
    stage: 'Contacted',
    priority: 'Low',
    owner: 'Ananya Rao',
    source: 'Facebook',
    nextFollowUp: 'Tomorrow, 2:30 PM',
    lastContacted: '5 hours ago',
    whatsappSent: true,
    tags: ['Retail'],
    notesList: [],
    attachments: [],
    timeline: [
      {
        id: 'tl-9',
        type: 'created',
        message: 'Lead captured from Facebook ad campaign',
        timestamp: 'Today, 8:30 AM',
        actor: 'System',
      },
    ],
  },
  {
    id: 'lead-7',
    name: 'Liam O’Connor',
    company: 'Harbor Freight Tech',
    email: 'liam@harborft.com',
    phone: '+1 206 334 8910',
    value: 4500,
    stage: 'Lost',
    priority: 'Low',
    owner: 'Kabir Verma',
    source: 'Manual',
    nextFollowUp: 'Q1 Check-in',
    lastContacted: '3 days ago',
    whatsappSent: false,
    tags: ['Paused'],
    notesList: [
      {
        id: 'n-7',
        content: 'Postponed CRM migration until next quarter.',
        createdAt: '3 days ago',
        author: 'Kabir Verma',
      },
    ],
    attachments: [],
    timeline: [
      {
        id: 'tl-10',
        type: 'status',
        message: 'Stage updated to Lost',
        timestamp: '3 days ago',
        actor: 'Kabir Verma',
      },
    ],
  },
];

const initialTasks: TaskReminder[] = [
  {
    id: 'task-1',
    title: 'Send revised proposal deck & timeline',
    leadId: 'lead-1',
    leadName: 'Aarav Mehta — KiteFlow Logistics',
    dueDate: '2026-12-23',
    dueTime: '04:00 PM',
    type: 'Email',
    status: 'Pending',
    priority: 'High',
    completed: false,
    notes: 'Include 18-seat rollout schedule.',
  },
  {
    id: 'task-2',
    title: 'Discovery follow-up call',
    leadId: 'lead-3',
    leadName: 'Marcus Vance — Apex Hardware',
    dueDate: '2026-12-23',
    dueTime: '05:30 PM',
    type: 'Call',
    status: 'Pending',
    priority: 'High',
    completed: false,
    notes: 'Confirm legal review timeline.',
  },
  {
    id: 'task-3',
    title: 'Send WhatsApp intro & demo link',
    leadId: 'lead-4',
    leadName: 'Priya Nair — Verdant Foods',
    dueDate: '2026-12-24',
    dueTime: '11:00 AM',
    type: 'WhatsApp',
    status: 'Pending',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'task-4',
    title: 'Quarterly pipeline alignment meeting',
    leadId: 'lead-2',
    leadName: 'Elena Rostova — Northstar Studio',
    dueDate: '2026-12-22',
    dueTime: '02:00 PM',
    type: 'Meeting',
    status: 'Overdue',
    priority: 'High',
    completed: false,
    notes: 'Reschedule if no reply by EOD.',
  },
  {
    id: 'task-5',
    title: 'Check-in reminder on team onboarding',
    leadId: 'lead-5',
    leadName: 'Daniel Chen — Lumina Health',
    dueDate: '2026-12-21',
    dueTime: '03:00 PM',
    type: 'Reminder',
    status: 'Completed',
    priority: 'Low',
    completed: true,
  },
];

const initialTemplates: WhatsAppTemplate[] = [
  {
    id: 'tpl-1',
    name: 'Instant Lead Welcome',
    trigger: 'When a new lead is added',
    message:
      'Hi {{name}}, thanks for reaching out to SalesPulse! Would 11 AM tomorrow work for a quick 10-min walkthrough?',
    active: true,
    sentCount: 142,
  },
  {
    id: 'tpl-2',
    name: 'Post-Call Summary',
    trigger: 'After call logged as Completed',
    message:
      'Great speaking with you, {{name}}! Sharing our pipeline checklist here as promised. Let me know if you have any questions.',
    active: true,
    sentCount: 89,
  },
  {
    id: 'tpl-3',
    name: '48-Hour Gentle Nudge',
    trigger: 'When proposal has no reply for 48h',
    message:
      'Hey {{name}}, just floating this back to the top of your inbox—happy to hop on a quick call if anything needs tweaking.',
    active: false,
    sentCount: 54,
  },
];

const initialWhatsappLogs: WhatsAppLog[] = [
  {
    id: 'log-1',
    leadName: 'Aarav Mehta',
    phone: '+91 98201 44120',
    templateName: 'Post-Call Summary',
    sentAt: 'Today, 1:42 PM',
    status: 'Replied',
  },
  {
    id: 'log-2',
    leadName: 'Elena Rostova',
    phone: '+1 415 890 2311',
    templateName: 'Instant Lead Welcome',
    sentAt: 'Yesterday, 4:15 PM',
    status: 'Read',
  },
  {
    id: 'log-3',
    leadName: 'Sofia Alvarez',
    phone: '+34 612 889 310',
    templateName: 'Post-Call Summary',
    sentAt: 'Today, 10:05 AM',
    status: 'Delivered',
  },
];

export const useCrmStore = create<CrmState>()(
  persist(
    (set, get) => ({
      user: {
        name: 'Riya Sharma',
        company: 'SalesPulse Demo Team',
        email: 'riya@salespulse.demo',
      },
      leads: initialLeads,
      tasks: initialTasks,
      templates: initialTemplates,
      whatsappLogs: initialWhatsappLogs,

      setUser: (user) => set({ user }),

      addLead: (leadData) => {
        const ts = nowLabel();
        const newLead: Lead = {
          ...leadData,
          id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          tags: leadData.tags || [],
          notesList: [],
          attachments: [],
          lastContacted: 'Just now',
          whatsappSent: false,
          timeline: [
            {
              id: `tl-${Date.now()}`,
              type: 'created',
              message: `Lead created via ${leadData.source}`,
              timestamp: ts,
              actor: leadData.owner,
            },
          ],
        };
        set((state) => ({ leads: [newLead, ...state.leads] }));
      },

      importLeads: (imported) => {
        const ts = nowLabel();
        const newLeads: Lead[] = imported.map((item, idx) => ({
          ...item,
          id: `lead-imp-${Date.now()}-${idx}`,
          tags: item.tags || ['CSV Import'],
          notesList: [],
          attachments: [],
          lastContacted: 'Imported',
          whatsappSent: false,
          timeline: [
            {
              id: `tl-imp-${Date.now()}-${idx}`,
              type: 'created',
              message: 'Imported from CSV file',
              timestamp: ts,
              actor: 'CSV Import',
            },
          ],
        }));
        set((state) => ({ leads: [...newLeads, ...state.leads] }));
      },

      updateLead: (id, updates) => {
        const ts = nowLabel();
        set((state) => ({
          leads: state.leads.map((lead) => {
            if (lead.id !== id) return lead;
            return {
              ...lead,
              ...updates,
              lastContacted: 'Updated just now',
              timeline: [
                {
                  id: `tl-${Date.now()}`,
                  type: 'edited',
                  message: 'Lead details updated',
                  timestamp: ts,
                  actor: updates.owner || lead.owner,
                },
                ...lead.timeline,
              ],
            };
          }),
        }));
      },

      updateLeadStage: (id, stage) => {
        const ts = nowLabel();
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  stage,
                  lastContacted: 'Updated just now',
                  timeline: [
                    {
                      id: `tl-${Date.now()}`,
                      type: 'status',
                      message: `Stage moved to ${stage}`,
                      timestamp: ts,
                      actor: lead.owner,
                    },
                    ...lead.timeline,
                  ],
                }
              : lead
          ),
        }));
      },

      deleteLead: (id) => {
        set((state) => ({
          leads: state.leads.filter((lead) => lead.id !== id),
        }));
      },

      addLeadNote: (leadId, content, author = 'Sales Team') => {
        const trimmed = content.trim();
        if (!trimmed) return;
        const ts = nowLabel();
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  notesList: [
                    {
                      id: `note-${Date.now()}`,
                      content: trimmed,
                      createdAt: ts,
                      author,
                    },
                    ...lead.notesList,
                  ],
                  timeline: [
                    {
                      id: `tl-${Date.now()}`,
                      type: 'note',
                      message: `Note added: "${trimmed.slice(0, 48)}${trimmed.length > 48 ? '…' : ''}"`,
                      timestamp: ts,
                      actor: author,
                    },
                    ...lead.timeline,
                  ],
                }
              : lead
          ),
        }));
      },

      addLeadTag: (leadId, tag) => {
        const clean = tag.trim();
        if (!clean) return;
        const ts = nowLabel();
        set((state) => ({
          leads: state.leads.map((lead) => {
            if (lead.id !== leadId || lead.tags.includes(clean)) return lead;
            return {
              ...lead,
              tags: [...lead.tags, clean],
              timeline: [
                {
                  id: `tl-${Date.now()}`,
                  type: 'tag',
                  message: `Added tag "${clean}"`,
                  timestamp: ts,
                  actor: lead.owner,
                },
                ...lead.timeline,
              ],
            };
          }),
        }));
      },

      removeLeadTag: (leadId, tag) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId
              ? { ...lead, tags: lead.tags.filter((t) => t !== tag) }
              : lead
          ),
        }));
      },

      addLeadAttachment: (leadId, attachment) => {
        const ts = nowLabel();
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  attachments: [
                    {
                      ...attachment,
                      id: `att-${Date.now()}`,
                      uploadedAt: ts,
                    },
                    ...lead.attachments,
                  ],
                  timeline: [
                    {
                      id: `tl-${Date.now()}`,
                      type: 'attachment',
                      message: `Attached file "${attachment.name}"`,
                      timestamp: ts,
                      actor: lead.owner,
                    },
                    ...lead.timeline,
                  ],
                }
              : lead
          ),
        }));
      },

      removeLeadAttachment: (leadId, attachmentId) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId
              ? {
                  ...lead,
                  attachments: lead.attachments.filter((a) => a.id !== attachmentId),
                }
              : lead
          ),
        }));
      },

      addTask: (taskData) => {
        const newTask: TaskReminder = {
          ...taskData,
          id: `task-${Date.now()}`,
          completed: taskData.status === 'Completed',
        };
        set((state) => ({ tasks: [newTask, ...state.tasks] }));
      },

      toggleTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) => {
            if (task.id !== id) return task;
            const nextCompleted = !task.completed;
            return {
              ...task,
              completed: nextCompleted,
              status: nextCompleted ? 'Completed' : 'Pending',
            };
          }),
        }));
      },

      updateTaskStatus: (id, status) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status, completed: status === 'Completed' }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      toggleTemplate: (id) => {
        set((state) => ({
          templates: state.templates.map((tpl) =>
            tpl.id === id ? { ...tpl, active: !tpl.active } : tpl
          ),
        }));
      },

      sendWhatsAppMessage: (leadId, templateId) => {
        const { leads, templates } = get();
        const lead = leads.find((l) => l.id === leadId);
        const template = templates.find((t) => t.id === templateId);
        if (!lead || !template) return;

        const ts = nowLabel();
        const newLog: WhatsAppLog = {
          id: `log-${Date.now()}`,
          leadName: lead.name,
          phone: lead.phone,
          templateName: template.name,
          sentAt: 'Just now',
          status: 'Delivered',
        };

        set((state) => ({
          leads: state.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  whatsappSent: true,
                  lastContacted: 'Just now',
                  timeline: [
                    {
                      id: `tl-${Date.now()}`,
                      type: 'whatsapp',
                      message: `Sent "${template.name}" via WhatsApp`,
                      timestamp: ts,
                      actor: l.owner,
                    },
                    ...l.timeline,
                  ],
                }
              : l
          ),
          templates: state.templates.map((t) =>
            t.id === templateId ? { ...t, sentCount: t.sentCount + 1 } : t
          ),
          whatsappLogs: [newLog, ...state.whatsappLogs],
        }));
      },

      resetDemoData: () => {
        set({
          leads: initialLeads,
          tasks: initialTasks,
          templates: initialTemplates,
          whatsappLogs: initialWhatsappLogs,
        });
      },
    }),
    {
      name: 'salespulse-crm-storage-v3',
    }
  )
);

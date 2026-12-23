import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ScheduledWhatsAppMessage,
  WhatsAppCampaign,
  WhatsAppContact,
  WhatsAppMessageTemplate,
  WhatsAppThread,
} from '../types/whatsapp';

const nowTime = () =>
  new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

const initialContacts: WhatsAppContact[] = [
  {
    id: 'wa-c1',
    name: 'Aarav Mehta',
    company: 'KiteFlow Logistics',
    phone: '+91 98201 44120',
    owner: 'Riya Sharma',
    dealValue: 14500,
    tags: ['Proposal', 'Hot'],
  },
  {
    id: 'wa-c2',
    name: 'Elena Rostova',
    company: 'Northstar Studio',
    phone: '+1 415 890 2311',
    owner: 'Kabir Verma',
    dealValue: 8200,
    tags: ['Qualified'],
  },
  {
    id: 'wa-c3',
    name: 'Marcus Vance',
    company: 'Apex Hardware',
    phone: '+1 312 642 9981',
    owner: 'Riya Sharma',
    dealValue: 22000,
    tags: ['Negotiation'],
  },
  {
    id: 'wa-c4',
    name: 'Priya Nair',
    company: 'Verdant Foods',
    phone: '+91 99001 78234',
    owner: 'Ananya Rao',
    dealValue: 6400,
    tags: ['New', 'Referral'],
  },
  {
    id: 'wa-c5',
    name: 'Sofia Alvarez',
    company: 'Solis Interiors',
    phone: '+34 612 889 310',
    owner: 'Ananya Rao',
    dealValue: 11200,
    tags: ['Proposal'],
  },
];

const initialTemplates: WhatsAppMessageTemplate[] = [
  {
    id: 'tpl-1',
    name: 'Instant Lead Welcome',
    category: 'Welcome',
    body: 'Hi {{name}}, thanks for connecting with SalesPulse! Would 11 AM tomorrow work for a quick walkthrough for {{company}}?',
    variables: ['name', 'company'],
    active: true,
    sentCount: 142,
  },
  {
    id: 'tpl-2',
    name: 'Post-Call Summary',
    category: 'Follow-up',
    body: 'Great speaking with you, {{name}}! Sharing the {{company}} proposal ({{value}}) here. Let {{owner}} know if you have questions.',
    variables: ['name', 'company', 'value', 'owner'],
    active: true,
    sentCount: 89,
  },
  {
    id: 'tpl-3',
    name: '48-Hour Gentle Nudge',
    category: 'Reminder',
    body: 'Hey {{name}}, just floating our {{company}} proposal back up—happy to hop on a 5-min call today.',
    variables: ['name', 'company'],
    active: true,
    sentCount: 64,
  },
  {
    id: 'tpl-4',
    name: 'Year-End Onboarding Slot',
    category: 'Promotion',
    body: 'Hi {{name}}, we have 2 fast-track onboarding slots left this week for {{company}}. Want me to reserve one?',
    variables: ['name', 'company'],
    active: false,
    sentCount: 31,
  },
];

const initialThreads: WhatsAppThread[] = [
  {
    contactId: 'wa-c1',
    unread: 1,
    lastMessageAt: '1:45 PM',
    messages: [
      {
        id: 'm-1',
        sender: 'agent',
        text: 'Great speaking with you, Aarav! Sharing the KiteFlow Logistics proposal ($14,500) here.',
        timestamp: '1:40 PM',
        status: 'Read',
      },
      {
        id: 'm-2',
        sender: 'contact',
        text: 'Thanks Riya! Reviewing the 18-seat rollout timeline with my team now.',
        timestamp: '1:45 PM',
      },
    ],
  },
  {
    contactId: 'wa-c2',
    unread: 0,
    lastMessageAt: 'Yesterday',
    messages: [
      {
        id: 'm-3',
        sender: 'agent',
        text: 'Hi Elena, thanks for connecting with SalesPulse! Would 11 AM tomorrow work for a quick walkthrough for Northstar Studio?',
        timestamp: 'Yesterday, 4:15 PM',
        status: 'Read',
      },
      {
        id: 'm-4',
        sender: 'contact',
        text: 'Yes, 11 AM works great. See you then!',
        timestamp: 'Yesterday, 4:28 PM',
      },
    ],
  },
  {
    contactId: 'wa-c3',
    unread: 0,
    lastMessageAt: '10:15 AM',
    messages: [
      {
        id: 'm-5',
        sender: 'agent',
        text: 'Hey Marcus, confirming our 5:30 PM discovery follow-up call today.',
        timestamp: '10:15 AM',
        status: 'Delivered',
      },
    ],
  },
];

const initialCampaigns: WhatsAppCampaign[] = [
  {
    id: 'camp-1',
    name: 'December Proposal Follow-up',
    templateName: '48-Hour Gentle Nudge',
    audienceCount: 48,
    scheduledFor: 'Dec 21, 2026',
    status: 'Sent',
    delivered: 47,
    read: 42,
    replied: 19,
  },
  {
    id: 'camp-2',
    name: 'Inbound Website Leads Welcome',
    templateName: 'Instant Lead Welcome',
    audienceCount: 86,
    scheduledFor: 'Active Trigger',
    status: 'Sent',
    delivered: 85,
    read: 79,
    replied: 38,
  },
  {
    id: 'camp-3',
    name: 'Q1 Fast-Track Onboarding',
    templateName: 'Year-End Onboarding Slot',
    audienceCount: 25,
    scheduledFor: 'Dec 24, 2026 · 10:00 AM',
    status: 'Scheduled',
    delivered: 0,
    read: 0,
    replied: 0,
  },
];

const initialScheduled: ScheduledWhatsAppMessage[] = [
  {
    id: 'sch-1',
    recipientLabel: 'Aarav Mehta, Sofia Alvarez',
    recipientCount: 2,
    messagePreview: 'Hey {{name}}, just floating our {{company}} proposal back up...',
    scheduledDate: '2026-12-24',
    scheduledTime: '10:30 AM',
    status: 'Scheduled',
  },
  {
    id: 'sch-2',
    recipientLabel: 'Priya Nair',
    recipientCount: 1,
    messagePreview: 'Hi Priya, thanks for connecting with SalesPulse! Would 11 AM...',
    scheduledDate: '2026-12-24',
    scheduledTime: '02:00 PM',
    status: 'Scheduled',
  },
];

export const QUICK_REPLIES = [
  'Happy to hop on a quick 10-min call today!',
  'Sharing the updated proposal link right here.',
  'Does tomorrow at 11:00 AM work for a walkthrough?',
  'Thanks for confirming! Sending the calendar invite now.',
];

export const WHATSAPP_VARIABLES = ['{{name}}', '{{company}}', '{{owner}}', '{{value}}'];

export const renderTemplateVariables = (text: string, contact: WhatsAppContact): string => {
  return text
    .replace(/\{\{name\}\}/g, contact.name)
    .replace(/\{\{company\}\}/g, contact.company)
    .replace(/\{\{owner\}\}/g, contact.owner)
    .replace(/\{\{value\}\}/g, `$${contact.dealValue.toLocaleString()}`);
};

interface WhatsAppState {
  contacts: WhatsAppContact[];
  templates: WhatsAppMessageTemplate[];
  threads: WhatsAppThread[];
  campaigns: WhatsAppCampaign[];
  scheduledMessages: ScheduledWhatsAppMessage[];
  addTemplate: (tpl: Omit<WhatsAppMessageTemplate, 'id' | 'sentCount' | 'variables'>) => void;
  toggleTemplate: (id: string) => void;
  sendChatMessage: (contactId: string, text: string) => void;
  markThreadRead: (contactId: string) => void;
  sendBroadcast: (contactIds: string[], messageBody: string, templateName?: string) => void;
  scheduleBroadcast: (
    contactIds: string[],
    messageBody: string,
    scheduledDate: string,
    scheduledTime: string
  ) => void;
  createCampaign: (campaign: {
    name: string;
    templateId: string;
    contactIds: string[];
    scheduledFor: string;
    sendNow: boolean;
  }) => void;
  sendScheduledNow: (id: string) => void;
  cancelScheduled: (id: string) => void;
}

export const useWhatsAppStore = create<WhatsAppState>()(
  persist(
    (set, get) => ({
      contacts: initialContacts,
      templates: initialTemplates,
      threads: initialThreads,
      campaigns: initialCampaigns,
      scheduledMessages: initialScheduled,

      addTemplate: (tpl) => {
        const matches = tpl.body.match(/\{\{(\w+)\}\}/g) || [];
        const variables = Array.from(new Set(matches.map((m) => m.replace(/[{}]/g, ''))));
        const newTpl: WhatsAppMessageTemplate = {
          ...tpl,
          id: `tpl-${Date.now()}`,
          variables,
          sentCount: 0,
        };
        set((state) => ({ templates: [newTpl, ...state.templates] }));
      },

      toggleTemplate: (id) => {
        set((state) => ({
          templates: state.templates.map((t) =>
            t.id === id ? { ...t, active: !t.active } : t
          ),
        }));
      },

      markThreadRead: (contactId) => {
        set((state) => ({
          threads: state.threads.map((th) =>
            th.contactId === contactId ? { ...th, unread: 0 } : th
          ),
        }));
      },

      sendChatMessage: (contactId, text) => {
        const clean = text.trim();
        if (!clean) return;
        const contact = get().contacts.find((c) => c.id === contactId);
        const rendered = contact ? renderTemplateVariables(clean, contact) : clean;
        const time = nowTime();

        set((state) => {
          const exists = state.threads.some((t) => t.contactId === contactId);
          const newMsg = {
            id: `m-${Date.now()}`,
            sender: 'agent' as const,
            text: rendered,
            timestamp: time,
            status: 'Delivered' as const,
          };

          if (exists) {
            return {
              threads: state.threads.map((t) =>
                t.contactId === contactId
                  ? { ...t, lastMessageAt: time, messages: [...t.messages, newMsg] }
                  : t
              ),
            };
          }

          return {
            threads: [
              {
                contactId,
                unread: 0,
                lastMessageAt: time,
                messages: [newMsg],
              },
              ...state.threads,
            ],
          };
        });
      },

      sendBroadcast: (contactIds, messageBody, templateName = 'Custom Broadcast') => {
        const { contacts, sendChatMessage } = get();
        const selected = contacts.filter((c) => contactIds.includes(c.id));
        if (selected.length === 0) return;

        selected.forEach((c) => sendChatMessage(c.id, messageBody));

        const newCamp: WhatsAppCampaign = {
          id: `camp-${Date.now()}`,
          name: `Broadcast (${selected.length} contacts)`,
          templateName,
          audienceCount: selected.length,
          scheduledFor: 'Sent just now',
          status: 'Sent',
          delivered: selected.length,
          read: Math.max(1, Math.round(selected.length * 0.8)),
          replied: Math.round(selected.length * 0.35),
        };

        set((state) => ({
          campaigns: [newCamp, ...state.campaigns],
        }));
      },

      scheduleBroadcast: (contactIds, messageBody, scheduledDate, scheduledTime) => {
        const contacts = get().contacts.filter((c) => contactIds.includes(c.id));
        if (contacts.length === 0) return;
        const label = contacts.map((c) => c.name).slice(0, 2).join(', ');
        const suffix = contacts.length > 2 ? ` +${contacts.length - 2} more` : '';

        const item: ScheduledWhatsAppMessage = {
          id: `sch-${Date.now()}`,
          recipientLabel: `${label}${suffix}`,
          recipientCount: contacts.length,
          messagePreview: messageBody,
          scheduledDate,
          scheduledTime,
          status: 'Scheduled',
        };

        set((state) => ({
          scheduledMessages: [item, ...state.scheduledMessages],
        }));
      },

      createCampaign: ({ name, templateId, contactIds, scheduledFor, sendNow }) => {
        const { templates, contacts } = get();
        const tpl = templates.find((t) => t.id === templateId);
        const audience = contacts.filter((c) => contactIds.includes(c.id));
        if (!tpl || audience.length === 0) return;

        const newCamp: WhatsAppCampaign = {
          id: `camp-${Date.now()}`,
          name,
          templateName: tpl.name,
          audienceCount: audience.length,
          scheduledFor: sendNow ? 'Sent just now' : scheduledFor,
          status: sendNow ? 'Sent' : 'Scheduled',
          delivered: sendNow ? audience.length : 0,
          read: sendNow ? Math.max(1, Math.round(audience.length * 0.85)) : 0,
          replied: sendNow ? Math.round(audience.length * 0.4) : 0,
        };

        if (sendNow) {
          audience.forEach((c) => get().sendChatMessage(c.id, tpl.body));
        }

        set((state) => ({
          campaigns: [newCamp, ...state.campaigns],
          templates: state.templates.map((t) =>
            t.id === templateId && sendNow
              ? { ...t, sentCount: t.sentCount + audience.length }
              : t
          ),
        }));
      },

      sendScheduledNow: (id) => {
        set((state) => ({
          scheduledMessages: state.scheduledMessages.map((s) =>
            s.id === id ? { ...s, status: 'Sent' } : s
          ),
        }));
      },

      cancelScheduled: (id) => {
        set((state) => ({
          scheduledMessages: state.scheduledMessages.filter((s) => s.id !== id),
        }));
      },
    }),
    {
      name: 'salespulse-whatsapp-storage',
    }
  )
);

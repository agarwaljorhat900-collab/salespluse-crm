import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lead } from '../types/crm';
import type { ContactPerson, Customer, CustomerStatus } from '../types/customer';

const nowLabel = () =>
  new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Daniel Chen',
    company: 'Lumina Health',
    industry: 'Healthcare Tech',
    website: 'https://luminahealth.co',
    companySize: '50–150 employees',
    taxId: 'US-EIN-94-382910',
    status: 'VIP',
    lifetimeValue: 19800,
    accountOwner: 'Kabir Verma',
    lastInteraction: '1 day ago',
    tags: ['Healthcare', 'Annual', 'VIP'],
    address: {
      street: '450 Mission St, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'United States',
    },
    contacts: [
      {
        id: 'cp-1',
        name: 'Daniel Chen',
        role: 'VP of Operations',
        email: 'dchen@luminahealth.co',
        phone: '+1 650 401 7742',
        isPrimary: true,
      },
      {
        id: 'cp-2',
        name: 'Maya Lin',
        role: 'Sales Ops Lead',
        email: 'maya@luminahealth.co',
        phone: '+1 650 401 8891',
      },
    ],
    invoices: [
      { id: 'inv-1', invoiceNumber: 'INV-2026-001', date: 'Nov 15, 2026', amount: 12000, status: 'Issued' },
      { id: 'inv-2', invoiceNumber: 'INV-2026-014', date: 'Dec 10, 2026', amount: 7800, status: 'Draft' },
    ],
    activities: [
      {
        id: 'ca-1',
        channel: 'Meeting',
        summary: 'Completed Q4 onboarding kickoff for 25 sales seats.',
        date: 'Yesterday, 3:00 PM',
        owner: 'Kabir Verma',
      },
      {
        id: 'ca-2',
        channel: 'WhatsApp',
        summary: 'Shared workspace setup guide with Maya Lin.',
        date: 'Dec 19, 11:20 AM',
        owner: 'Kabir Verma',
      },
    ],
    timeline: [
      {
        id: 'ctl-1',
        type: 'activity',
        title: 'Completed Q4 onboarding kickoff meeting',
        actor: 'Kabir Verma',
        timestamp: 'Yesterday, 3:00 PM',
      },
      {
        id: 'ctl-2',
        type: 'file',
        title: 'Uploaded Master_Service_Agreement.pdf',
        actor: 'Kabir Verma',
        timestamp: 'Dec 18, 2:10 PM',
      },
    ],
    notes: [
      {
        id: 'cn-1',
        content: 'Team prefers weekly Tuesday morning check-ins during rollout.',
        author: 'Kabir Verma',
        createdAt: 'Dec 18, 2:15 PM',
      },
    ],
    files: [
      {
        id: 'cf-1',
        name: 'Master_Service_Agreement.pdf',
        size: '2.1 MB',
        uploadedAt: 'Dec 18, 2026',
      },
    ],
  },
  {
    id: 'cust-2',
    name: 'Meera Patel',
    company: 'Veloce Commerce',
    industry: 'E-Commerce',
    website: 'https://veloce.io',
    companySize: '150–300 employees',
    taxId: 'IN-GST-27AABCV1234F1Z5',
    status: 'Active',
    lifetimeValue: 32400,
    accountOwner: 'Riya Sharma',
    lastInteraction: '3 days ago',
    tags: ['Enterprise', 'Retail'],
    address: {
      street: '14th Main, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560038',
      country: 'India',
    },
    contacts: [
      {
        id: 'cp-3',
        name: 'Meera Patel',
        role: 'Head of Growth',
        email: 'meera@veloce.io',
        phone: '+91 98204 11900',
        isPrimary: true,
      },
    ],
    invoices: [
      { id: 'inv-3', invoiceNumber: 'INV-2026-008', date: 'Dec 01, 2026', amount: 32400, status: 'Issued' },
    ],
    activities: [
      {
        id: 'ca-3',
        channel: 'Call',
        summary: 'Reviewed WhatsApp automation reply rates (up 34%).',
        date: '3 days ago',
        owner: 'Riya Sharma',
      },
    ],
    timeline: [
      {
        id: 'ctl-3',
        type: 'activity',
        title: 'Logged 20-min review call with Meera Patel',
        actor: 'Riya Sharma',
        timestamp: '3 days ago',
      },
    ],
    notes: [
      {
        id: 'cn-2',
        content: 'Expanding to 2 regional sales pods in January.',
        author: 'Riya Sharma',
        createdAt: '3 days ago',
      },
    ],
    files: [
      {
        id: 'cf-2',
        name: 'Veloce_Q1_Expansion_Plan.xlsx',
        size: '640 KB',
        uploadedAt: 'Dec 15, 2026',
      },
    ],
  },
  {
    id: 'cust-3',
    name: 'Lucas Meyer',
    company: 'Nordic Freight',
    industry: 'Logistics',
    website: 'https://nordicfreight.eu',
    companySize: '20–50 employees',
    taxId: 'DE-VAT-298412093',
    status: 'Onboarding',
    lifetimeValue: 14200,
    accountOwner: 'Ananya Rao',
    lastInteraction: '5 hours ago',
    tags: ['Logistics', 'EU'],
    address: {
      street: 'Hafenstrasse 88',
      city: 'Hamburg',
      state: 'Hamburg',
      postalCode: '20359',
      country: 'Germany',
    },
    contacts: [
      {
        id: 'cp-4',
        name: 'Lucas Meyer',
        role: 'Managing Director',
        email: 'lucas@nordicfreight.eu',
        phone: '+49 170 4498120',
        isPrimary: true,
      },
    ],
    invoices: [
      { id: 'inv-4', invoiceNumber: 'INV-2026-019', date: 'Dec 22, 2026', amount: 14200, status: 'Scheduled' },
    ],
    activities: [
      {
        id: 'ca-4',
        channel: 'Email',
        summary: 'Sent CSV import template for historical deals.',
        date: '5 hours ago',
        owner: 'Ananya Rao',
      },
    ],
    timeline: [
      {
        id: 'ctl-4',
        type: 'activity',
        title: 'Sent CSV migration guide via Email',
        actor: 'Ananya Rao',
        timestamp: '5 hours ago',
      },
    ],
    notes: [],
    files: [],
  },
  {
    id: 'cust-4',
    name: 'Hannah Kim',
    company: 'Beacon Studio',
    industry: 'Creative Agency',
    website: 'https://beaconstudio.co',
    companySize: '10–25 employees',
    taxId: 'US-EIN-81-204918',
    status: 'At Risk',
    lifetimeValue: 9600,
    accountOwner: 'Riya Sharma',
    lastInteraction: '12 days ago',
    tags: ['Agency', 'Check-in Needed'],
    address: {
      street: '215 Mercer St',
      city: 'New York',
      state: 'NY',
      postalCode: '10012',
      country: 'United States',
    },
    contacts: [
      {
        id: 'cp-5',
        name: 'Hannah Kim',
        role: 'Founder',
        email: 'hannah@beaconstudio.co',
        phone: '+1 212 555 0198',
        isPrimary: true,
      },
    ],
    invoices: [
      { id: 'inv-5', invoiceNumber: 'INV-2026-004', date: 'Oct 28, 2026', amount: 9600, status: 'Issued' },
    ],
    activities: [
      {
        id: 'ca-5',
        channel: 'Email',
        summary: 'Scheduled health check-in email.',
        date: '12 days ago',
        owner: 'Riya Sharma',
      },
    ],
    timeline: [
      {
        id: 'ctl-5',
        type: 'activity',
        title: 'Flagged account for proactive check-in',
        actor: 'Riya Sharma',
        timestamp: '12 days ago',
      },
    ],
    notes: [
      {
        id: 'cn-3',
        content: 'Reach out this week to review new pipeline automation features.',
        author: 'Riya Sharma',
        createdAt: '5 days ago',
      },
    ],
    files: [],
  },
];

export interface NewCustomerInput {
  name: string;
  company: string;
  industry: string;
  website: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  lifetimeValue: number;
  accountOwner: string;
  city: string;
  country: string;
}

interface CustomerState {
  customers: Customer[];
  addCustomer: (input: NewCustomerInput) => void;
  convertFromLead: (lead: Lead) => Customer;
  updateCustomerStatus: (id: string, status: CustomerStatus) => void;
  addCustomerNote: (customerId: string, content: string, author?: string) => void;
  addCustomerTag: (customerId: string, tag: string) => void;
  removeCustomerTag: (customerId: string, tag: string) => void;
  addCustomerFile: (customerId: string, file: { name: string; size: string }) => void;
  removeCustomerFile: (customerId: string, fileId: string) => void;
  addContactPerson: (customerId: string, contact: Omit<ContactPerson, 'id'>) => void;
}

export const useCustomerStore = create<CustomerState>()(
  persist(
    (set) => ({
      customers: initialCustomers,

      addCustomer: (input) => {
        const ts = nowLabel();
        const newCust: Customer = {
          id: `cust-${Date.now()}`,
          name: input.name,
          company: input.company,
          industry: input.industry,
          website: input.website || 'https://example.com',
          companySize: '10–50 employees',
          taxId: 'Pending',
          status: input.status,
          lifetimeValue: Number(input.lifetimeValue) || 0,
          accountOwner: input.accountOwner,
          lastInteraction: 'Just now',
          tags: [input.industry],
          address: {
            street: '—',
            city: input.city || '—',
            state: '—',
            postalCode: '—',
            country: input.country || '—',
          },
          contacts: [
            {
              id: `cp-${Date.now()}`,
              name: input.name,
              role: 'Primary Contact',
              email: input.email,
              phone: input.phone,
              isPrimary: true,
            },
          ],
          invoices: [],
          activities: [],
          timeline: [
            {
              id: `ctl-${Date.now()}`,
              type: 'activity',
              title: 'Customer profile created',
              actor: input.accountOwner,
              timestamp: ts,
            },
          ],
          notes: [],
          files: [],
        };
        set((state) => ({ customers: [newCust, ...state.customers] }));
      },

      convertFromLead: (lead) => {
        const ts = nowLabel();
        const converted: Customer = {
          id: `cust-${Date.now()}`,
          name: lead.name,
          company: lead.company,
          industry: 'Converted Lead',
          website: '—',
          companySize: '10–50 employees',
          taxId: 'Pending',
          status: 'Active',
          lifetimeValue: lead.value,
          accountOwner: lead.owner,
          lastInteraction: lead.lastContacted,
          tags: [...lead.tags, `Source: ${lead.source}`],
          address: {
            street: '—',
            city: '—',
            state: '—',
            postalCode: '—',
            country: '—',
          },
          contacts: [
            {
              id: `cp-${Date.now()}`,
              name: lead.name,
              role: 'Primary Contact',
              email: lead.email,
              phone: lead.phone,
              isPrimary: true,
            },
          ],
          invoices: [],
          activities: lead.whatsappSent
            ? [
                {
                  id: `ca-${Date.now()}`,
                  channel: 'WhatsApp',
                  summary: 'WhatsApp follow-up communication inherited from Lead.',
                  date: lead.lastContacted,
                  owner: lead.owner,
                },
              ]
            : [],
          timeline: [
            {
              id: `ctl-conv-${Date.now()}`,
              type: 'activity',
              title: `Converted from Lead (${lead.source})`,
              actor: lead.owner,
              timestamp: ts,
            },
            ...lead.timeline.map((ev) => ({
              id: `ctl-${ev.id}`,
              type: 'activity' as const,
              title: ev.message,
              actor: ev.actor,
              timestamp: ev.timestamp,
            })),
          ],
          notes: lead.notesList.map((n) => ({
            id: `cn-${n.id}`,
            content: n.content,
            author: n.author,
            createdAt: n.createdAt,
          })),
          files: lead.attachments.map((a) => ({
            id: `cf-${a.id}`,
            name: a.name,
            size: a.size,
            uploadedAt: a.uploadedAt,
          })),
        };
        set((state) => ({ customers: [converted, ...state.customers] }));
        return converted;
      },

      updateCustomerStatus: (id, status) => {
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, status } : c)),
        }));
      },

      addCustomerNote: (customerId, content, author = 'Sales Team') => {
        const clean = content.trim();
        if (!clean) return;
        const ts = nowLabel();
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId
              ? {
                  ...c,
                  notes: [
                    { id: `cn-${Date.now()}`, content: clean, author, createdAt: ts },
                    ...c.notes,
                  ],
                  timeline: [
                    {
                      id: `ctl-${Date.now()}`,
                      type: 'note',
                      title: `Added note: "${clean.slice(0, 45)}${clean.length > 45 ? '…' : ''}"`,
                      actor: author,
                      timestamp: ts,
                    },
                    ...c.timeline,
                  ],
                }
              : c
          ),
        }));
      },

      addCustomerTag: (customerId, tag) => {
        const clean = tag.trim();
        if (!clean) return;
        const ts = nowLabel();
        set((state) => ({
          customers: state.customers.map((c) => {
            if (c.id !== customerId || c.tags.includes(clean)) return c;
            return {
              ...c,
              tags: [...c.tags, clean],
              timeline: [
                {
                  id: `ctl-${Date.now()}`,
                  type: 'tag',
                  title: `Added tag "${clean}"`,
                  actor: c.accountOwner,
                  timestamp: ts,
                },
                ...c.timeline,
              ],
            };
          }),
        }));
      },

      removeCustomerTag: (customerId, tag) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId ? { ...c, tags: c.tags.filter((t) => t !== tag) } : c
          ),
        }));
      },

      addCustomerFile: (customerId, file) => {
        const ts = nowLabel();
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId
              ? {
                  ...c,
                  files: [
                    { id: `cf-${Date.now()}`, name: file.name, size: file.size, uploadedAt: ts },
                    ...c.files,
                  ],
                  timeline: [
                    {
                      id: `ctl-${Date.now()}`,
                      type: 'file',
                      title: `Uploaded file "${file.name}"`,
                      actor: c.accountOwner,
                      timestamp: ts,
                    },
                    ...c.timeline,
                  ],
                }
              : c
          ),
        }));
      },

      removeCustomerFile: (customerId, fileId) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId
              ? { ...c, files: c.files.filter((f) => f.id !== fileId) }
              : c
          ),
        }));
      },

      addContactPerson: (customerId, contact) => {
        const ts = nowLabel();
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId
              ? {
                  ...c,
                  contacts: [...c.contacts, { ...contact, id: `cp-${Date.now()}` }],
                  timeline: [
                    {
                      id: `ctl-${Date.now()}`,
                      type: 'contact',
                      title: `Added contact person ${contact.name}`,
                      actor: c.accountOwner,
                      timestamp: ts,
                    },
                    ...c.timeline,
                  ],
                }
              : c
          ),
        }));
      },
    }),
    {
      name: 'salespulse-customers-storage',
    }
  )
);

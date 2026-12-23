export type CustomerStatus = 'Active' | 'Onboarding' | 'At Risk' | 'VIP';

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  isPrimary?: boolean;
}

export interface CustomerAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CustomerInvoicePlaceholder {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  status: 'Issued' | 'Draft' | 'Scheduled';
}

export interface CustomerTimelineEvent {
  id: string;
  type: 'activity' | 'note' | 'file' | 'tag' | 'contact';
  title: string;
  actor: string;
  timestamp: string;
}

export interface CustomerNote {
  id: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface CustomerFile {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
}

export interface CustomerActivity {
  id: string;
  channel: 'Call' | 'Email' | 'WhatsApp' | 'Meeting';
  summary: string;
  date: string;
  owner: string;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  industry: string;
  website: string;
  companySize: string;
  taxId: string;
  status: CustomerStatus;
  lifetimeValue: number;
  accountOwner: string;
  lastInteraction: string;
  tags: string[];
  address: CustomerAddress;
  contacts: ContactPerson[];
  invoices: CustomerInvoicePlaceholder[];
  activities: CustomerActivity[];
  timeline: CustomerTimelineEvent[];
  notes: CustomerNote[];
  files: CustomerFile[];
}

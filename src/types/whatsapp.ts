export interface WhatsAppContact {
  id: string;
  name: string;
  company: string;
  phone: string;
  owner: string;
  dealValue: number;
  tags: string[];
}

export interface WhatsAppMessageTemplate {
  id: string;
  name: string;
  category: 'Follow-up' | 'Welcome' | 'Reminder' | 'Promotion';
  body: string;
  variables: string[];
  active: boolean;
  sentCount: number;
}

export interface WhatsAppChatMessage {
  id: string;
  sender: 'agent' | 'contact';
  text: string;
  timestamp: string;
  status?: 'Sent' | 'Delivered' | 'Read';
}

export interface WhatsAppThread {
  contactId: string;
  unread: number;
  lastMessageAt: string;
  messages: WhatsAppChatMessage[];
}

export interface WhatsAppCampaign {
  id: string;
  name: string;
  templateName: string;
  audienceCount: number;
  scheduledFor: string;
  status: 'Sent' | 'Scheduled' | 'Draft';
  delivered: number;
  read: number;
  replied: number;
}

export interface ScheduledWhatsAppMessage {
  id: string;
  recipientLabel: string;
  recipientCount: number;
  messagePreview: string;
  scheduledDate: string;
  scheduledTime: string;
  status: 'Scheduled' | 'Sent';
}

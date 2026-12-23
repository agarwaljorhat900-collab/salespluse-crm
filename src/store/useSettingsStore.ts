import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface EmailTemplateItem {
  id: string;
  name: string;
  subject: string;
  body: string;
  active: boolean;
}

export interface UserPreferences {
  language: 'English (US)' | 'English (UK)' | 'Hindi' | 'Spanish' | 'German';
  timezone: string;
  dateFormat: 'MMM DD, YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD';
  emailNotifications: boolean;
  whatsappNotifications: boolean;
  taskReminders: boolean;
  weeklyDigest: boolean;
}

interface SettingsState {
  preferences: UserPreferences;
  emailTemplates: EmailTemplateItem[];
  lastBackupAt: string | null;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  addEmailTemplate: (tpl: Omit<EmailTemplateItem, 'id'>) => void;
  toggleEmailTemplate: (id: string) => void;
  setLastBackupAt: (ts: string) => void;
}

const initialEmailTemplates: EmailTemplateItem[] = [
  {
    id: 'et-1',
    name: 'Welcome & Intro',
    subject: 'Great connecting with {{company}}',
    body: 'Hi {{name}}, thanks for reaching out to SalesPulse! Let me know when works best for a 15-minute walkthrough.',
    active: true,
  },
  {
    id: 'et-2',
    name: 'Proposal Follow-up',
    subject: 'Following up on your SalesPulse proposal',
    body: 'Hi {{name}}, floating our proposal back to the top of your inbox. Happy to answer any questions.',
    active: true,
  },
  {
    id: 'et-3',
    name: 'Onboarding Checklist',
    subject: 'Welcome aboard — your SalesPulse setup guide',
    body: 'Hi {{name}}, excited to get {{company}} started! Here is your Day 1 checklist.',
    active: false,
  },
];

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      preferences: {
        language: 'English (US)',
        timezone: 'Asia/Kolkata (IST, UTC+5:30)',
        dateFormat: 'MMM DD, YYYY',
        emailNotifications: true,
        whatsappNotifications: true,
        taskReminders: true,
        weeklyDigest: false,
      },
      emailTemplates: initialEmailTemplates,
      lastBackupAt: null,

      updatePreferences: (prefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...prefs },
        })),

      addEmailTemplate: (tpl) =>
        set((state) => ({
          emailTemplates: [{ ...tpl, id: `et-${Date.now()}` }, ...state.emailTemplates],
        })),

      toggleEmailTemplate: (id) =>
        set((state) => ({
          emailTemplates: state.emailTemplates.map((t) =>
            t.id === id ? { ...t, active: !t.active } : t
          ),
        })),

      setLastBackupAt: (ts) => set({ lastBackupAt: ts }),
    }),
    {
      name: 'salespulse-settings-storage',
    }
  )
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '../types/auth';

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: 'Active' | 'Invited' | 'Suspended';
  lastActive: string;
}

export interface DepartmentRecord {
  id: string;
  name: string;
  head: string;
  memberCount: number;
  description: string;
}

export type PermissionModule =
  | 'Leads'
  | 'Customers'
  | 'Deals'
  | 'Tasks'
  | 'WhatsApp'
  | 'Reports'
  | 'Admin Panel';

export type RolePermissionsMap = Record<UserRole, Record<PermissionModule, boolean>>;

export interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  target: string;
  category: 'Security' | 'Role' | 'User' | 'System' | 'Branding';
  timestamp: string;
  ip: string;
}

export interface ActivityLogEntry {
  id: string;
  user: string;
  action: string;
  module: string;
  timestamp: string;
}

export interface CompanyInfo {
  name: string;
  industry: string;
  website: string;
  phone: string;
  address: string;
  timezone: string;
  currency: string;
}

export interface BrandingSettings {
  brandName: string;
  tagline: string;
  accentColor: '#F7D154' | '#F97316' | '#0A0A0A';
  themeMode: 'Light Minimal' | 'Warm Cream';
  compactCards: boolean;
}

export interface SystemConfig {
  autoAssignLeads: boolean;
  defaultFollowUpHours: number;
  enableAuditTrail: boolean;
  notifyEmail: boolean;
  notifyWhatsApp: boolean;
  notifyOverdueTasks: boolean;
}

export interface SecuritySettings {
  enforceTwoFactor: boolean;
  sessionTimeoutMinutes: number;
  requireStrongPasswords: boolean;
  allowCsvExport: boolean;
}

const nowLabel = () =>
  new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const initialUsers: AdminUserRecord[] = [
  {
    id: 'au-1',
    name: 'Riya Sharma',
    email: 'admin@salespulse.demo',
    role: 'Admin',
    department: 'Sales',
    status: 'Active',
    lastActive: 'Online now',
  },
  {
    id: 'au-2',
    name: 'Kabir Verma',
    email: 'manager@salespulse.demo',
    role: 'Sales Manager',
    department: 'Sales',
    status: 'Active',
    lastActive: '14 mins ago',
  },
  {
    id: 'au-3',
    name: 'Ananya Rao',
    email: 'exec@salespulse.demo',
    role: 'Sales Executive',
    department: 'Customer Success',
    status: 'Active',
    lastActive: '1 hour ago',
  },
  {
    id: 'au-4',
    name: 'Dev Patel',
    email: 'dev@salespulse.demo',
    role: 'Sales Executive',
    department: 'Growth & Marketing',
    status: 'Invited',
    lastActive: 'Invite sent',
  },
];

const initialDepartments: DepartmentRecord[] = [
  {
    id: 'dept-1',
    name: 'Sales',
    head: 'Riya Sharma',
    memberCount: 8,
    description: 'Outbound & inbound deal closing team.',
  },
  {
    id: 'dept-2',
    name: 'Customer Success',
    head: 'Ananya Rao',
    memberCount: 4,
    description: 'Onboarding, renewals, and account health.',
  },
  {
    id: 'dept-3',
    name: 'Growth & Marketing',
    head: 'Kabir Verma',
    memberCount: 3,
    description: 'Lead generation, WhatsApp & email campaigns.',
  },
];

const initialPermissions: RolePermissionsMap = {
  Admin: {
    Leads: true,
    Customers: true,
    Deals: true,
    Tasks: true,
    WhatsApp: true,
    Reports: true,
    'Admin Panel': true,
  },
  'Sales Manager': {
    Leads: true,
    Customers: true,
    Deals: true,
    Tasks: true,
    WhatsApp: true,
    Reports: true,
    'Admin Panel': false,
  },
  'Sales Executive': {
    Leads: true,
    Customers: true,
    Deals: true,
    Tasks: true,
    WhatsApp: true,
    Reports: false,
    'Admin Panel': false,
  },
};

const initialAuditLogs: AuditLogEntry[] = [
  {
    id: 'aud-1',
    action: 'Updated role permissions for Sales Manager',
    actor: 'Riya Sharma',
    target: 'Reports access enabled',
    category: 'Role',
    timestamp: 'Today, 2:15 PM',
    ip: '192.168.1.24',
  },
  {
    id: 'aud-2',
    action: 'Invited new team member',
    actor: 'Riya Sharma',
    target: 'dev@salespulse.demo',
    category: 'User',
    timestamp: 'Today, 11:40 AM',
    ip: '192.168.1.24',
  },
  {
    id: 'aud-3',
    action: 'Enabled strong password policy',
    actor: 'Riya Sharma',
    target: 'Security Settings',
    category: 'Security',
    timestamp: 'Yesterday, 6:10 PM',
    ip: '192.168.1.18',
  },
];

const initialActivityLogs: ActivityLogEntry[] = [
  {
    id: 'actl-1',
    user: 'Riya Sharma',
    action: 'Exported Monthly Analytics Report (PDF)',
    module: 'Reports',
    timestamp: '10 mins ago',
  },
  {
    id: 'actl-2',
    user: 'Kabir Verma',
    action: 'Moved Apex Hardware to Negotiation ($22,000)',
    module: 'Pipeline',
    timestamp: '38 mins ago',
  },
  {
    id: 'actl-3',
    user: 'Ananya Rao',
    action: 'Sent WhatsApp Welcome to Priya Nair',
    module: 'WhatsApp',
    timestamp: '2 hours ago',
  },
  {
    id: 'actl-4',
    user: 'Riya Sharma',
    action: 'Added follow-up task for KiteFlow Logistics',
    module: 'Tasks',
    timestamp: '3 hours ago',
  },
];

interface AdminState {
  users: AdminUserRecord[];
  departments: DepartmentRecord[];
  permissions: RolePermissionsMap;
  auditLogs: AuditLogEntry[];
  activityLogs: ActivityLogEntry[];
  companyInfo: CompanyInfo;
  branding: BrandingSettings;
  systemConfig: SystemConfig;
  security: SecuritySettings;
  addUser: (user: Omit<AdminUserRecord, 'id' | 'lastActive'>) => void;
  updateUserRole: (id: string, role: UserRole) => void;
  toggleUserStatus: (id: string) => void;
  addDepartment: (dept: Omit<DepartmentRecord, 'id'>) => void;
  deleteDepartment: (id: string) => void;
  togglePermission: (role: UserRole, module: PermissionModule) => void;
  updateCompanyInfo: (info: CompanyInfo) => void;
  updateBranding: (branding: BrandingSettings) => void;
  updateSystemConfig: (config: Partial<SystemConfig>) => void;
  updateSecurity: (sec: Partial<SecuritySettings>) => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      users: initialUsers,
      departments: initialDepartments,
      permissions: initialPermissions,
      auditLogs: initialAuditLogs,
      activityLogs: initialActivityLogs,
      companyInfo: {
        name: 'SalesPulse Demo Team',
        industry: 'B2B SaaS',
        website: 'https://salespulse.demo',
        phone: '+1 415 890 4400',
        address: '548 Market St, San Francisco, CA',
        timezone: 'Asia/Kolkata (IST)',
        currency: 'USD ($)',
      },
      branding: {
        brandName: 'SalesPulse CRM',
        tagline: 'Stop losing deals to forgotten follow-ups.',
        accentColor: '#F7D154',
        themeMode: 'Light Minimal',
        compactCards: false,
      },
      systemConfig: {
        autoAssignLeads: true,
        defaultFollowUpHours: 24,
        enableAuditTrail: true,
        notifyEmail: true,
        notifyWhatsApp: true,
        notifyOverdueTasks: true,
      },
      security: {
        enforceTwoFactor: false,
        sessionTimeoutMinutes: 60,
        requireStrongPasswords: true,
        allowCsvExport: true,
      },

      addUser: (user) => {
        const ts = nowLabel();
        set((state) => ({
          users: [{ ...user, id: `au-${Date.now()}`, lastActive: 'Just added' }, ...state.users],
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: `Added user ${user.name} (${user.role})`,
              actor: 'Admin',
              target: user.email,
              category: 'User',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },

      updateUserRole: (id, role) => {
        const ts = nowLabel();
        set((state) => {
          const target = state.users.find((u) => u.id === id);
          return {
            users: state.users.map((u) => (u.id === id ? { ...u, role } : u)),
            auditLogs: [
              {
                id: `aud-${Date.now()}`,
                action: `Changed role to ${role}`,
                actor: 'Admin',
                target: target?.email || id,
                category: 'Role',
                timestamp: ts,
                ip: '127.0.0.1',
              },
              ...state.auditLogs,
            ],
          };
        });
      },

      toggleUserStatus: (id) => {
        const ts = nowLabel();
        set((state) => {
          const target = state.users.find((u) => u.id === id);
          const nextStatus = target?.status === 'Active' ? 'Suspended' : 'Active';
          return {
            users: state.users.map((u) => (u.id === id ? { ...u, status: nextStatus } : u)),
            auditLogs: [
              {
                id: `aud-${Date.now()}`,
                action: `Marked user as ${nextStatus}`,
                actor: 'Admin',
                target: target?.email || id,
                category: 'User',
                timestamp: ts,
                ip: '127.0.0.1',
              },
              ...state.auditLogs,
            ],
          };
        });
      },

      addDepartment: (dept) => {
        const ts = nowLabel();
        set((state) => ({
          departments: [{ ...dept, id: `dept-${Date.now()}` }, ...state.departments],
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: `Created department "${dept.name}"`,
              actor: 'Admin',
              target: dept.head,
              category: 'System',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },

      deleteDepartment: (id) => {
        set((state) => ({
          departments: state.departments.filter((d) => d.id !== id),
        }));
      },

      togglePermission: (role, module) => {
        const ts = nowLabel();
        set((state) => ({
          permissions: {
            ...state.permissions,
            [role]: {
              ...state.permissions[role],
              [module]: !state.permissions[role][module],
            },
          },
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: `Toggled ${module} permission for ${role}`,
              actor: 'Admin',
              target: module,
              category: 'Role',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },

      updateCompanyInfo: (companyInfo) => {
        const ts = nowLabel();
        set((state) => ({
          companyInfo,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: 'Updated Company Information',
              actor: 'Admin',
              target: companyInfo.name,
              category: 'System',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },

      updateBranding: (branding) => {
        const ts = nowLabel();
        set((state) => ({
          branding,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: 'Updated Branding & Theme Settings',
              actor: 'Admin',
              target: branding.themeMode,
              category: 'Branding',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },

      updateSystemConfig: (config) => {
        set((state) => ({
          systemConfig: { ...state.systemConfig, ...config },
        }));
      },

      updateSecurity: (sec) => {
        const ts = nowLabel();
        set((state) => ({
          security: { ...state.security, ...sec },
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              action: 'Updated Security Configuration',
              actor: 'Admin',
              target: 'Security Policy',
              category: 'Security',
              timestamp: ts,
              ip: '127.0.0.1',
            },
            ...state.auditLogs,
          ],
        }));
      },
    }),
    {
      name: 'salespulse-admin-storage',
    }
  )
);

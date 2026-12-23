import React, { useState } from 'react';
import {
  Activity,
  Building2,
  Check,
  FileSearch,
  KeyRound,
  Palette,
  Plus,
  Shield,
  Sliders,
  Trash2,
  Users,
} from 'lucide-react';
import { type PermissionModule, useAdminStore } from '../../store/useAdminStore';
import type { UserRole } from '../../types/auth';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';

const ROLES: UserRole[] = ['Admin', 'Sales Manager', 'Sales Executive'];
const MODULES: PermissionModule[] = [
  'Leads',
  'Customers',
  'Deals',
  'Tasks',
  'WhatsApp',
  'Reports',
  'Admin Panel',
];

export const AdminPanelPage: React.FC = () => {
  const {
    users,
    departments,
    permissions,
    auditLogs,
    activityLogs,
    companyInfo,
    branding,
    systemConfig,
    security,
    addUser,
    updateUserRole,
    toggleUserStatus,
    addDepartment,
    deleteDepartment,
    togglePermission,
    updateCompanyInfo,
    updateBranding,
    updateSystemConfig,
    updateSecurity,
  } = useAdminStore();

  const [activeTab, setActiveTab] = useState<
    'users' | 'permissions' | 'branding' | 'system' | 'logs'
  >('users');

  // Add User Modal
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uRole, setURole] = useState<UserRole>('Sales Executive');
  const [uDept, setUDept] = useState(departments[0]?.name || 'Sales');

  // Add Department Modal
  const [deptModalOpen, setDeptModalOpen] = useState(false);
  const [dName, setDName] = useState('');
  const [dHead, setDHead] = useState('');
  const [dDesc, setDDesc] = useState('');

  // Company & Branding local drafts
  const [companyDraft, setCompanyDraft] = useState(companyInfo);
  const [brandingDraft, setBrandingDraft] = useState(branding);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [logSearch, setLogSearch] = useState('');

  const flashSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uName.trim() || !uEmail.trim()) return;
    addUser({
      name: uName.trim(),
      email: uEmail.trim(),
      role: uRole,
      department: uDept,
      status: 'Active',
    });
    setUName('');
    setUEmail('');
    setUserModalOpen(false);
    flashSaved('User added to workspace.');
  };

  const handleCreateDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dName.trim()) return;
    addDepartment({
      name: dName.trim(),
      head: dHead.trim() || 'Riya Sharma',
      memberCount: 1,
      description: dDesc.trim() || 'Department team',
    });
    setDName('');
    setDHead('');
    setDDesc('');
    setDeptModalOpen(false);
    flashSaved('Department created.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              Admin Panel
            </h1>
            <Badge variant="yellow">Workspace Control</Badge>
          </div>
          <p className="mt-1 text-sm text-neutral-500">
            Manage users, roles, permissions, departments, branding, security, and audit logs.
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="rounded-2xl border border-[#F7D154] bg-[#FEF8E2] px-4 py-3 text-xs font-semibold text-neutral-900">
          {savedNotice}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'users', label: 'Users & Departments', icon: Users },
            { id: 'permissions', label: 'Roles & Permissions', icon: KeyRound },
            { id: 'branding', label: 'Company & Branding', icon: Palette },
            { id: 'system', label: 'System, Notifications & Security', icon: Sliders },
            { id: 'logs', label: 'Audit & Activity Logs', icon: FileSearch },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-neutral-950 text-white'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Manage Users & Departments */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          {/* Manage Users */}
          <Card className="p-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-neutral-950">Manage Users</h2>
                <p className="text-xs text-neutral-500">
                  Assign roles, departments, and account status
                </p>
              </div>
              <Button variant="primary" size="sm" onClick={() => setUserModalOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Add User
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-neutral-100 bg-neutral-50/70 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="px-6 py-3.5">User</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Last Active</th>
                    <th className="px-6 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-neutral-50/60">
                      <td className="px-6 py-4">
                        <p className="font-bold text-neutral-950">{u.name}</p>
                        <p className="text-xs text-neutral-500">{u.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={u.role}
                          onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                          className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-900 outline-none cursor-pointer"
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-neutral-700">
                        {u.department}
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          variant={
                            u.status === 'Active'
                              ? 'green'
                              : u.status === 'Invited'
                              ? 'yellow'
                              : 'orange'
                          }
                        >
                          {u.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-xs text-neutral-500">{u.lastActive}</td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => toggleUserStatus(u.id)}
                          className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-700 hover:bg-neutral-950 hover:text-white cursor-pointer"
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Departments */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-950">Departments</h2>
                <p className="text-xs text-neutral-500">Organize reps into functional pods</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setDeptModalOpen(true)}>
                <Plus className="h-3.5 w-3.5" />
                Add Department
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {departments.map((d) => (
                <Card key={d.id} className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-neutral-950">{d.name}</h3>
                      <p className="text-xs text-neutral-500">Head: {d.head}</p>
                    </div>
                    <button
                      onClick={() => deleteDepartment(d.id)}
                      aria-label="Delete department"
                      className="rounded-lg p-1 text-neutral-400 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs text-neutral-600">{d.description}</p>
                  <div className="mt-4 border-t border-neutral-100 pt-3 text-[11px] font-semibold text-neutral-500">
                    {d.memberCount} members
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Roles & Permissions */}
      {activeTab === 'permissions' && (
        <Card className="p-0 overflow-hidden">
          <div className="border-b border-neutral-100 px-6 py-4">
            <h2 className="text-base font-bold text-neutral-950">Roles &amp; Permissions Matrix</h2>
            <p className="text-xs text-neutral-500">
              Click any toggle to configure module access per role
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-100 bg-neutral-50/70 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="px-6 py-3.5">Module</th>
                  {ROLES.map((r) => (
                    <th key={r} className="px-6 py-3.5 text-center">
                      {r}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {MODULES.map((mod) => (
                  <tr key={mod} className="hover:bg-neutral-50/60">
                    <td className="px-6 py-4 font-semibold text-neutral-950">{mod}</td>
                    {ROLES.map((role) => {
                      const enabled = permissions[role][mod];
                      return (
                        <td key={role} className="px-6 py-4 text-center">
                          <button
                            onClick={() => togglePermission(role, mod)}
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition cursor-pointer ${
                              enabled
                                ? 'border-neutral-950 bg-neutral-950 text-[#F7D154]'
                                : 'border-neutral-200 bg-white text-neutral-300 hover:border-neutral-400'
                            }`}
                            aria-label={`Toggle ${mod} for ${role}`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: Company Information, Branding & Theme Settings */}
      {activeTab === 'branding' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Company Information</h2>
            </div>

            <div className="space-y-3.5 text-sm">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Company Name
                </label>
                <input
                  value={companyDraft.name}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-600">
                    Industry
                  </label>
                  <input
                    value={companyDraft.industry}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, industry: e.target.value })
                    }
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-600">
                    Currency
                  </label>
                  <input
                    value={companyDraft.currency}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, currency: e.target.value })
                    }
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Website
                </label>
                <input
                  value={companyDraft.website}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, website: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Address
                </label>
                <input
                  value={companyDraft.address}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  updateCompanyInfo(companyDraft);
                  flashSaved('Company information saved.');
                }}
              >
                Save Company Info
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Palette className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">
                Branding &amp; Theme Settings
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Workspace Brand Name
                </label>
                <input
                  value={brandingDraft.brandName}
                  onChange={(e) =>
                    setBrandingDraft({ ...brandingDraft, brandName: e.target.value })
                  }
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none focus:border-neutral-950"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-neutral-600">
                  Primary Accent Color
                </label>
                <div className="flex gap-3">
                  {(
                    [
                      { hex: '#F7D154', label: 'Soft Yellow' },
                      { hex: '#F97316', label: 'Pulse Orange' },
                      { hex: '#0A0A0A', label: 'Carbon Black' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setBrandingDraft({ ...brandingDraft, accentColor: c.hex })}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        brandingDraft.accentColor === c.hex
                          ? 'border-neutral-950 bg-neutral-50'
                          : 'border-neutral-200'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-neutral-600">
                  Theme Mode
                </label>
                <select
                  value={brandingDraft.themeMode}
                  onChange={(e) =>
                    setBrandingDraft({
                      ...brandingDraft,
                      themeMode: e.target.value as 'Light Minimal' | 'Warm Cream',
                    })
                  }
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm outline-none"
                >
                  <option value="Light Minimal">Light Minimal (Default)</option>
                  <option value="Warm Cream">Warm Cream</option>
                </select>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold text-neutral-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={brandingDraft.compactCards}
                  onChange={(e) =>
                    setBrandingDraft({ ...brandingDraft, compactCards: e.target.checked })
                  }
                  className="h-4 w-4 accent-neutral-950"
                />
                Enable compact card density
              </label>

              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  updateBranding(brandingDraft);
                  flashSaved('Branding & theme settings updated.');
                }}
              >
                Save Branding
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: System Configuration, Notifications & Security */}
      {activeTab === 'system' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Sliders className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">
                System Configuration &amp; Notifications
              </h2>
            </div>

            <div className="space-y-3 text-xs">
              {(
                [
                  {
                    key: 'autoAssignLeads',
                    label: 'Auto-assign new leads in round-robin order',
                  },
                  {
                    key: 'enableAuditTrail',
                    label: 'Record all admin changes in Audit Logs',
                  },
                  {
                    key: 'notifyEmail',
                    label: 'Send Email notifications for assigned leads',
                  },
                  {
                    key: 'notifyWhatsApp',
                    label: 'Trigger WhatsApp alerts for missed follow-ups',
                  },
                  {
                    key: 'notifyOverdueTasks',
                    label: 'Show overdue task notifications in top navbar',
                  },
                ] as const
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 font-semibold text-neutral-800 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={systemConfig[item.key]}
                    onChange={(e) => updateSystemConfig({ [item.key]: e.target.checked })}
                    className="h-4 w-4 accent-neutral-950 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Shield className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Security Settings</h2>
            </div>

            <div className="space-y-3 text-xs">
              {(
                [
                  {
                    key: 'enforceTwoFactor',
                    label: 'Enforce 2FA for Admin & Sales Manager accounts',
                  },
                  {
                    key: 'requireStrongPasswords',
                    label: 'Require strong passwords (min 8 chars + number)',
                  },
                  {
                    key: 'allowCsvExport',
                    label: 'Allow CSV & Excel exports for Sales Executives',
                  },
                ] as const
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5 font-semibold text-neutral-800 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={security[item.key]}
                    onChange={(e) => updateSecurity({ [item.key]: e.target.checked })}
                    className="h-4 w-4 accent-neutral-950 cursor-pointer"
                  />
                </label>
              ))}

              <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-3.5">
                <label className="block font-semibold text-neutral-800 mb-1.5">
                  Session Timeout (Minutes)
                </label>
                <select
                  value={security.sessionTimeoutMinutes}
                  onChange={(e) =>
                    updateSecurity({ sessionTimeoutMinutes: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
                >
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes</option>
                  <option value={480}>8 hours</option>
                </select>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 5: Audit Logs & Activity Logs */}
      {activeTab === 'logs' && (
        <div className="space-y-6">
          <input
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="Filter audit & activity logs..."
            className="w-full max-w-md rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm outline-none focus:border-neutral-950"
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Audit Logs */}
            <Card className="p-0 overflow-hidden">
              <div className="border-b border-neutral-100 px-6 py-4">
                <h2 className="text-base font-bold text-neutral-950">Audit Logs</h2>
                <p className="text-xs text-neutral-500">
                  Security, role, user &amp; system configuration changes
                </p>
              </div>
              <div className="divide-y divide-neutral-100 max-h-96 overflow-y-auto">
                {auditLogs
                  .filter(
                    (l) =>
                      !logSearch ||
                      l.action.toLowerCase().includes(logSearch.toLowerCase()) ||
                      l.target.toLowerCase().includes(logSearch.toLowerCase())
                  )
                  .map((log) => (
                    <div key={log.id} className="px-6 py-4 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-neutral-950">{log.action}</span>
                        <Badge variant="yellow">{log.category}</Badge>
                      </div>
                      <p className="mt-1 text-neutral-500">
                        {log.actor} → {log.target} · {log.timestamp} · IP {log.ip}
                      </p>
                    </div>
                  ))}
              </div>
            </Card>

            {/* Activity Logs */}
            <Card className="p-0 overflow-hidden">
              <div className="border-b border-neutral-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-orange-500" />
                  <h2 className="text-base font-bold text-neutral-950">Activity Logs</h2>
                </div>
                <p className="text-xs text-neutral-500">Recent CRM team actions across modules</p>
              </div>
              <div className="divide-y divide-neutral-100 max-h-96 overflow-y-auto">
                {activityLogs
                  .filter(
                    (l) =>
                      !logSearch ||
                      l.action.toLowerCase().includes(logSearch.toLowerCase()) ||
                      l.user.toLowerCase().includes(logSearch.toLowerCase())
                  )
                  .map((act) => (
                    <div key={act.id} className="px-6 py-4 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-neutral-950">{act.action}</span>
                        <Badge variant="default">{act.module}</Badge>
                      </div>
                      <p className="mt-1 text-neutral-500">
                        {act.user} · {act.timestamp}
                      </p>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      <Modal
        isOpen={userModalOpen}
        onClose={() => setUserModalOpen(false)}
        title="Add Team Member"
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Full Name</label>
            <input
              required
              value={uName}
              onChange={(e) => setUName(e.target.value)}
              placeholder="e.g. Neha Kapoor"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">Work Email</label>
            <input
              required
              type="email"
              value={uEmail}
              onChange={(e) => setUEmail(e.target.value)}
              placeholder="neha@salespulse.demo"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Role</label>
              <select
                value={uRole}
                onChange={(e) => setURole(e.target.value as UserRole)}
                className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Department
              </label>
              <select
                value={uDept}
                onChange={(e) => setUDept(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setUserModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add User
            </Button>
          </div>
        </form>
      </Modal>

      {/* Add Department Modal */}
      <Modal
        isOpen={deptModalOpen}
        onClose={() => setDeptModalOpen(false)}
        title="Add Department"
      >
        <form onSubmit={handleCreateDept} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Department Name
            </label>
            <input
              required
              value={dName}
              onChange={(e) => setDName(e.target.value)}
              placeholder="e.g. Enterprise Partnerships"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Department Head
            </label>
            <input
              value={dHead}
              onChange={(e) => setDHead(e.target.value)}
              placeholder="e.g. Kabir Verma"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-neutral-600">
              Description
            </label>
            <input
              value={dDesc}
              onChange={(e) => setDDesc(e.target.value)}
              placeholder="Short description..."
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setDeptModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Department
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import {
  Bell,
  Building2,
  Database,
  Download,
  Globe,
  Lock,
  Mail,
  MessageCircle,
  Palette,
  Plus,
  RotateCcw,
  Upload,
  User,
} from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useCrmStore } from '../../store/useCrmStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useWhatsAppStore } from '../../store/useWhatsAppStore';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const BACKUP_KEYS = [
  'salespulse-crm-storage-v3',
  'salespulse-customers-storage',
  'salespulse-deals-storage',
  'salespulse-whatsapp-storage',
  'salespulse-calendar-storage',
  'salespulse-admin-storage',
  'salespulse-settings-storage',
];

export const SettingsPage: React.FC = () => {
  const authUser = useAuthStore((s) => s.user);
  const resetDemoData = useCrmStore((s) => s.resetDemoData);
  const { companyInfo, branding, updateCompanyInfo, updateBranding } = useAdminStore();
  const {
    preferences,
    emailTemplates,
    lastBackupAt,
    updatePreferences,
    addEmailTemplate,
    toggleEmailTemplate,
    setLastBackupAt,
  } = useSettingsStore();
  const { templates: waTemplates, toggleTemplate: toggleWaTemplate } = useWhatsAppStore();

  const [activeTab, setActiveTab] = useState<
    'profile' | 'notifications' | 'company' | 'templates' | 'appearance' | 'backup'
  >('profile');
  const [notice, setNotice] = useState<string | null>(null);

  // Profile & Password local state
  const [profileName, setProfileName] = useState(authUser?.name || 'Riya Sharma');
  const [profileEmail, setProfileEmail] = useState(authUser?.email || 'admin@salespulse.demo');
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  // Company & Branding drafts
  const [companyDraft, setCompanyDraft] = useState(companyInfo);
  const [brandingDraft, setBrandingDraft] = useState(branding);

  // New Email Template
  const [etName, setEtName] = useState('');
  const [etSubject, setEtSubject] = useState('');
  const [etBody, setEtBody] = useState('');

  const importInputRef = useRef<HTMLInputElement | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    flash('Profile details saved.');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw.length < 8 || !/\d/.test(newPw)) {
      flash('Password must be at least 8 characters and include a number.');
      return;
    }
    if (newPw !== confirmPw) {
      flash('New passwords do not match.');
      return;
    }
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    flash('Password updated successfully (Phase 1 local mode).');
  };

  const handleCreateEmailTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!etName.trim() || !etSubject.trim()) return;
    addEmailTemplate({
      name: etName.trim(),
      subject: etSubject.trim(),
      body: etBody.trim() || 'Hi {{name}}, following up!',
      active: true,
    });
    setEtName('');
    setEtSubject('');
    setEtBody('');
    flash('Email template added.');
  };

  const handleExportBackup = () => {
    const payload: Record<string, unknown> = {
      exportedAt: new Date().toISOString(),
      app: 'SalesPulse CRM',
      data: {},
    };
    const dataMap: Record<string, unknown> = {};
    BACKUP_KEYS.forEach((key) => {
      const raw = localStorage.getItem(key);
      if (raw) {
        try {
          dataMap[key] = JSON.parse(raw);
        } catch {
          dataMap[key] = raw;
        }
      }
    });
    payload.data = dataMap;

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `salespulse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    const ts = new Date().toLocaleString();
    setLastBackupAt(ts);
    flash('Workspace backup exported as JSON.');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as {
          data?: Record<string, unknown>;
        };
        if (!parsed.data || typeof parsed.data !== 'object') {
          flash('Invalid backup file format.');
          return;
        }
        Object.entries(parsed.data).forEach(([key, val]) => {
          if (BACKUP_KEYS.includes(key)) {
            localStorage.setItem(key, JSON.stringify(val));
          }
        });
        flash('Backup imported! Refreshing workspace data...');
        setTimeout(() => window.location.reload(), 1000);
      } catch {
        flash('Could not parse JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Manage your profile, password, notifications, company details, templates, theme,
          language, timezone, and backups.
        </p>
      </div>

      {notice && (
        <div className="rounded-2xl border border-[#F7D154] bg-[#FEF8E2] px-4 py-3 text-xs font-semibold text-neutral-900">
          {notice}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'profile', label: 'Profile & Password', icon: User },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'company', label: 'Company', icon: Building2 },
            { id: 'templates', label: 'Email & WhatsApp Templates', icon: Mail },
            { id: 'appearance', label: 'Theme, Language & Timezone', icon: Palette },
            { id: 'backup', label: 'Backup, Import & Export', icon: Database },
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

      {/* 1. Profile & Password */}
      {activeTab === 'profile' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <User className="h-5 w-5 text-orange-500" />
                <h2 className="text-base font-bold text-neutral-950">Profile</h2>
              </div>
              <Badge variant="yellow">{authUser?.role || 'Admin'}</Badge>
            </div>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Full Name
                </label>
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Work Email
                </label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <Button type="submit" variant="primary" size="sm">
                Save Profile
              </Button>
            </form>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <Lock className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Change Password</h2>
            </div>
            <form onSubmit={handleUpdatePassword} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-600">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="Min 8 chars + number"
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-neutral-600">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                  />
                </div>
              </div>
              <Button type="submit" variant="primary" size="sm">
                Update Password
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* 2. Notifications */}
      {activeTab === 'notifications' && (
        <Card className="p-6 max-w-2xl space-y-4">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-bold text-neutral-950">Notification Preferences</h2>
          </div>

          <div className="space-y-3 text-xs">
            {(
              [
                {
                  key: 'emailNotifications',
                  label: 'Email alerts for new leads & stage updates',
                },
                {
                  key: 'whatsappNotifications',
                  label: 'WhatsApp reply & delivery notifications',
                },
                {
                  key: 'taskReminders',
                  label: 'Daily task & overdue follow-up reminders',
                },
                {
                  key: 'weeklyDigest',
                  label: 'Weekly pipeline & revenue summary digest',
                },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4 font-semibold text-neutral-800 cursor-pointer"
              >
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={preferences[item.key]}
                  onChange={(e) => updatePreferences({ [item.key]: e.target.checked })}
                  className="h-4 w-4 accent-neutral-950 cursor-pointer"
                />
              </label>
            ))}
          </div>
        </Card>
      )}

      {/* 3. Company */}
      {activeTab === 'company' && (
        <Card className="p-6 max-w-2xl">
          <div className="mb-4 flex items-center gap-2.5">
            <Building2 className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-bold text-neutral-950">Company Details</h2>
          </div>
          <div className="space-y-3.5 text-sm">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Company Name
                </label>
                <input
                  value={companyDraft.name}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Industry
                </label>
                <input
                  value={companyDraft.industry}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, industry: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">
                  Website
                </label>
                <input
                  value={companyDraft.website}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, website: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-neutral-600">Phone</label>
                <input
                  value={companyDraft.phone}
                  onChange={(e) => setCompanyDraft({ ...companyDraft, phone: e.target.value })}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Address</label>
              <input
                value={companyDraft.address}
                onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                updateCompanyInfo(companyDraft);
                flash('Company settings saved.');
              }}
            >
              Save Company Details
            </Button>
          </div>
        </Card>
      )}

      {/* 4. Email & WhatsApp Templates */}
      {activeTab === 'templates' && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Email Templates */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Email Templates</h2>
            </div>

            <form onSubmit={handleCreateEmailTemplate} className="space-y-2.5 rounded-2xl bg-neutral-50 p-4">
              <input
                required
                value={etName}
                onChange={(e) => setEtName(e.target.value)}
                placeholder="Template name"
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none"
              />
              <input
                required
                value={etSubject}
                onChange={(e) => setEtSubject(e.target.value)}
                placeholder="Email subject line"
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs outline-none"
              />
              <textarea
                rows={2}
                value={etBody}
                onChange={(e) => setEtBody(e.target.value)}
                placeholder="Email body with {{name}}..."
                className="w-full rounded-xl border border-neutral-200 bg-white p-2.5 text-xs outline-none"
              />
              <Button type="submit" variant="primary" size="sm">
                <Plus className="h-3.5 w-3.5" />
                Add Email Template
              </Button>
            </form>

            <div className="space-y-2.5">
              {emailTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-2xl border border-neutral-100 bg-white p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-950">{tpl.name}</span>
                    <button
                      onClick={() => toggleEmailTemplate(tpl.id)}
                      className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer"
                    >
                      {tpl.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                  <p className="mt-1 font-medium text-neutral-700">Subject: {tpl.subject}</p>
                  <p className="mt-1 text-neutral-500">{tpl.body}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* WhatsApp Templates */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-bold text-neutral-950">WhatsApp Templates</h2>
            </div>
            <div className="space-y-2.5">
              {waTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50/60 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-950">{tpl.name}</span>
                    <button
                      onClick={() => toggleWaTemplate(tpl.id)}
                      className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer"
                    >
                      {tpl.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                  <p className="mt-1.5 text-neutral-600">{tpl.body}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* 5. Theme, Language & Timezone */}
      {activeTab === 'appearance' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Theme Settings</h2>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-neutral-600">
                Accent Color
              </label>
              <div className="flex flex-wrap gap-2">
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
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: c.hex }} />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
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
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
              >
                <option value="Light Minimal">Light Minimal</option>
                <option value="Warm Cream">Warm Cream</option>
              </select>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                updateBranding(brandingDraft);
                flash('Theme preferences saved.');
              }}
            >
              Save Theme
            </Button>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Language &amp; Timezone</h2>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Language</label>
              <select
                value={preferences.language}
                onChange={(e) =>
                  updatePreferences({
                    language: e.target.value as typeof preferences.language,
                  })
                }
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
              >
                <option value="English (US)">English (US)</option>
                <option value="English (UK)">English (UK)</option>
                <option value="Hindi">Hindi</option>
                <option value="Spanish">Spanish</option>
                <option value="German">German</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Timezone</label>
              <select
                value={preferences.timezone}
                onChange={(e) => updatePreferences({ timezone: e.target.value })}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
              >
                <option value="Asia/Kolkata (IST, UTC+5:30)">Asia/Kolkata (IST, UTC+5:30)</option>
                <option value="America/New_York (EST, UTC-5)">America/New_York (EST, UTC-5)</option>
                <option value="America/Los_Angeles (PST, UTC-8)">
                  America/Los_Angeles (PST, UTC-8)
                </option>
                <option value="Europe/London (GMT, UTC+0)">Europe/London (GMT, UTC+0)</option>
                <option value="Europe/Berlin (CET, UTC+1)">Europe/Berlin (CET, UTC+1)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Date Format
              </label>
              <select
                value={preferences.dateFormat}
                onChange={(e) =>
                  updatePreferences({
                    dateFormat: e.target.value as typeof preferences.dateFormat,
                  })
                }
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none"
              >
                <option value="MMM DD, YYYY">MMM DD, YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
          </Card>
        </div>
      )}

      {/* 6. Backup, Import & Export */}
      {activeTab === 'backup' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Backup &amp; Export</h2>
            </div>
            <p className="text-xs leading-relaxed text-neutral-600">
              Download a full JSON snapshot of your leads, customers, deals, tasks, calendar
              events, WhatsApp logs, and settings stored in LocalStorage.
            </p>
            {lastBackupAt && (
              <p className="text-xs font-semibold text-neutral-500">
                Last backup: {lastBackupAt}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="sm" onClick={handleExportBackup}>
                <Download className="h-3.5 w-3.5" />
                Export JSON Backup
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  resetDemoData();
                  flash('Demo data restored.');
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </Button>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-orange-500" />
              <h2 className="text-base font-bold text-neutral-950">Import Backup</h2>
            </div>
            <p className="text-xs leading-relaxed text-neutral-600">
              Restore your SalesPulse CRM workspace from a previously exported `.json` backup
              file.
            </p>
            <input
              ref={importInputRef}
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => importInputRef.current?.click()}
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON Backup
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

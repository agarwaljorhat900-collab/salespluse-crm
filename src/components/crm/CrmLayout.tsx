import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Briefcase,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  Command,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import mockData from '../../data/mockDashboardData.json';
import { useAuthStore } from '../../store/useAuthStore';
import { useCrmStore } from '../../store/useCrmStore';
import { useThemeStore } from '../../store/useThemeStore';
import { toast } from '../../store/useToastStore';
import { Badge } from '../ui/Badge';
import { Logo } from '../ui/Logo';
import { CommandPalette } from './CommandPalette';

const navItems = [
  { label: 'Dashboard', to: '/app', icon: LayoutDashboard, end: true },
  { label: 'Leads', to: '/app/leads', icon: Users, end: false },
  { label: 'Customers', to: '/app/customers', icon: UserCheck, end: false },
  { label: 'Deals', to: '/app/deals', icon: Briefcase, end: false },
  { label: 'Tasks', to: '/app/tasks', icon: CheckSquare, end: false },
  { label: 'Calendar', to: '/app/calendar', icon: CalendarDays, end: false },
  { label: 'WhatsApp', to: '/app/whatsapp', icon: MessageCircle, end: false },
  { label: 'Email', to: '/app/email', icon: Mail, end: false },
  { label: 'Reports', to: '/app/reports', icon: BarChart3, end: false },
  { label: 'Admin Panel', to: '/app/admin', icon: ShieldCheck, end: false },
  { label: 'Settings', to: '/app/settings', icon: Settings, end: false },
];

interface SidebarContentProps {
  onNavClick?: () => void;
  onBackToSite: () => void;
  onLogout: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  onNavClick,
  onBackToSite,
  onLogout,
}) => (
  <>
    <div>
      <div className="mb-6 flex items-center justify-between px-1">
        <Logo />
        {onNavClick && (
          <button
            onClick={onNavClick}
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav aria-label="CRM Sidebar Navigation" className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white dark:bg-[#F7D154] dark:text-neutral-950 dark:font-semibold'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>

    <div className="space-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800">
      <button
        onClick={onBackToSite}
        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Landing Page
      </button>
      <button
        onClick={onLogout}
        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-50 dark:hover:bg-orange-950/30 cursor-pointer"
      >
        <LogOut className="h-3.5 w-3.5" />
        Sign Out
      </button>
    </div>
  </>
);

export const CrmLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockData.notifications);

  const navigate = useNavigate();
  const authUser = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const leads = useCrmStore((s) => s.leads);
  const darkMode = useThemeStore((s) => s.darkMode);
  const toggleDarkMode = useThemeStore((s) => s.toggleDarkMode);

  // Global keyboard shortcuts: Ctrl+K (Command Palette), Ctrl+J (Dark Mode)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        toggleDarkMode();
        toast.info(darkMode ? 'Light mode enabled' : 'Dark mode enabled');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [darkMode, toggleDarkMode]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const leadMatches = leads
      .filter((l) => l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q))
      .slice(0, 3)
      .map((l) => ({ id: l.id, title: l.name, sub: `${l.company} · Lead`, to: '/app/leads' }));
    const customerMatches = mockData.customers
      .filter((c) => c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q))
      .slice(0, 2)
      .map((c) => ({
        id: c.id,
        title: c.name,
        sub: `${c.company} · Customer`,
        to: '/app/customers',
      }));
    return [...leadMatches, ...customerMatches];
  }, [searchQuery, leads]);

  const initials = (authUser?.name || 'SP')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    toast.info('Signed out', 'See you next time!');
    navigate('/login', { replace: true });
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast.success('All notifications marked as read');
  };

  return (
    <div className="flex min-h-screen bg-neutral-50/70 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#F7D154] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-neutral-950"
      >
        Skip to main content
      </a>

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 lg:flex">
        <SidebarContent onBackToSite={() => navigate('/')} onLogout={handleLogout} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-neutral-950/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col justify-between overflow-y-auto bg-white p-5 shadow-xl dark:bg-neutral-900">
            <SidebarContent
              onNavClick={() => setSidebarOpen(false)}
              onBackToSite={() => navigate('/')}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-neutral-200 bg-white/90 px-4 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/90 sm:px-8">
          <div className="flex flex-1 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Search */}
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                aria-label="Global CRM search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search leads, customers, deals..."
                className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2 pl-10 pr-4 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:focus:border-[#F7D154]"
              />

              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-12 z-40 rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
                  {searchResults.map((res) => (
                    <button
                      key={res.id}
                      onClick={() => {
                        setSearchQuery('');
                        navigate(res.to);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer"
                    >
                      <span className="font-semibold text-neutral-950 dark:text-white">
                        {res.title}
                      </span>
                      <span className="text-xs text-neutral-500">{res.sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls: Command Palette, Dark Mode, Notifications & Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              title="Command Palette (Ctrl+K)"
              className="hidden items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 sm:inline-flex cursor-pointer"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl+K</span>
            </button>

            <button
              onClick={() => {
                toggleDarkMode();
                toast.info(darkMode ? 'Light mode enabled' : 'Dark mode enabled');
              }}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title="Toggle Dark Mode (Ctrl+J)"
              className="rounded-full border border-neutral-200 bg-white p-2 text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-[#F7D154] cursor-pointer"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative rounded-full border border-neutral-200 bg-white p-2 text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-neutral-950 dark:text-white">
                      Notifications
                    </span>
                    <button
                      onClick={markAllRead}
                      className="text-xs font-semibold text-orange-600 hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-xl p-3 text-xs ${
                          n.unread
                            ? 'bg-[#FEF8E2]/80 dark:bg-neutral-800'
                            : 'bg-neutral-50 dark:bg-neutral-800/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-neutral-950 dark:text-white">
                            {n.title}
                          </span>
                          <span className="text-[10px] text-neutral-400">{n.time}</span>
                        </div>
                        <p className="mt-1 text-neutral-600 dark:text-neutral-400">
                          {n.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotifOpen(false);
                }}
                aria-label="Open profile menu"
                className="flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white py-1 pl-1.5 pr-3 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 cursor-pointer"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-[#F7D154]">
                  {initials}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-bold leading-tight text-neutral-950 dark:text-white">
                    {authUser?.name || 'Demo User'}
                  </p>
                  <p className="text-[10px] leading-tight text-neutral-500 dark:text-neutral-400">
                    {authUser?.role || 'Admin'}
                  </p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-40 w-56 rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="border-b border-neutral-100 px-3 py-2.5 dark:border-neutral-800">
                    <p className="text-xs font-bold text-neutral-950 dark:text-white">
                      {authUser?.name}
                    </p>
                    <p className="truncate text-[11px] text-neutral-500">{authUser?.email}</p>
                    {authUser?.role && (
                      <Badge variant="yellow" className="mt-1.5 px-2 py-0.5 text-[10px]">
                        {authUser.role}
                      </Badge>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/app/settings');
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    Workspace Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
};

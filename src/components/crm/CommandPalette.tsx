import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  CalendarDays,
  CheckSquare,
  Command,
  LayoutDashboard,
  MessageCircle,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react';
import { useThemeStore } from '../../store/useThemeStore';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const darkMode = useThemeStore((s) => s.darkMode);
  const toggleDarkMode = useThemeStore((s) => s.toggleDarkMode);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const actions = useMemo(
    () => [
      { id: 'nav-dash', label: 'Go to Dashboard', shortcut: 'G D', icon: LayoutDashboard, run: () => navigate('/app') },
      { id: 'nav-leads', label: 'Go to Leads', shortcut: 'G L', icon: Users, run: () => navigate('/app/leads') },
      { id: 'nav-cust', label: 'Go to Customers', shortcut: 'G U', icon: UserCheck, run: () => navigate('/app/customers') },
      { id: 'nav-deals', label: 'Go to Sales Pipeline (Deals)', shortcut: 'G P', icon: Briefcase, run: () => navigate('/app/deals') },
      { id: 'nav-tasks', label: 'Go to Tasks', shortcut: 'G T', icon: CheckSquare, run: () => navigate('/app/tasks') },
      { id: 'nav-cal', label: 'Go to Calendar', shortcut: 'G C', icon: CalendarDays, run: () => navigate('/app/calendar') },
      { id: 'nav-wa', label: 'Go to WhatsApp Hub', shortcut: 'G W', icon: MessageCircle, run: () => navigate('/app/whatsapp') },
      { id: 'nav-rep', label: 'Go to Analytics & Reports', shortcut: 'G R', icon: BarChart3, run: () => navigate('/app/reports') },
      { id: 'nav-adm', label: 'Go to Admin Panel', shortcut: 'G A', icon: ShieldCheck, run: () => navigate('/app/admin') },
      { id: 'nav-set', label: 'Go to Settings', shortcut: 'G S', icon: Settings, run: () => navigate('/app/settings') },
      {
        id: 'act-theme',
        label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        shortcut: 'Ctrl+J',
        icon: darkMode ? Sun : Moon,
        run: () => toggleDarkMode(),
      },
    ],
    [navigate, darkMode, toggleDarkMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(q));
  }, [actions, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-neutral-950/45 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3.5 dark:border-neutral-800">
              <Search className="h-4 w-4 text-neutral-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a module..."
                className="flex-1 bg-transparent text-sm text-neutral-950 outline-none placeholder:text-neutral-400 dark:text-white"
              />
              <kbd className="rounded-lg border border-neutral-200 px-2 py-0.5 text-[10px] font-semibold text-neutral-400 dark:border-neutral-700">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      item.run();
                      handleClose();
                    }}
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm transition hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <span className="flex items-center gap-3 font-medium text-neutral-900 dark:text-neutral-100">
                      <Icon className="h-4 w-4 text-orange-500" />
                      {item.label}
                    </span>
                    <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                      {item.shortcut}
                    </span>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <p className="py-8 text-center text-xs text-neutral-400">
                  No matching commands found.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 bg-neutral-50/70 px-4 py-2.5 text-[11px] text-neutral-400 dark:border-neutral-800 dark:bg-neutral-950/40">
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" /> Quick Jump
              </span>
              <span>Press Ctrl+K anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

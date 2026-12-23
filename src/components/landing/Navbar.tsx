import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuthStore } from '../../store/useAuthStore';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

interface NavbarProps {
  onGetAccess: () => void;
}

const navLinks = [
  { label: 'The CRM', href: '#the-crm' },
  { label: "What's Inside", href: '#whats-inside' },
  { label: 'How to Start', href: '#how-to-start' },
];

export const Navbar: React.FC<NavbarProps> = ({ onGetAccess }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="focus:outline-none">
          <Logo />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Button */}
        <div className="hidden items-center gap-3 md:flex">
          {!isAuthenticated && (
            <Link
              to="/login"
              className="px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              Sign In
            </Link>
          )}
          <Button variant="primary" size="md" onClick={onGetAccess}>
            {isAuthenticated ? 'Open CRM' : 'Get Access'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="rounded-xl p-2 text-neutral-700 hover:bg-neutral-100 md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-neutral-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-3 px-4 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                {!isAuthenticated && (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full rounded-full border border-neutral-200 py-3 text-center text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
                  >
                    Sign In
                  </Link>
                )}
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onGetAccess();
                  }}
                >
                  {isAuthenticated ? 'Open CRM' : 'Get Access'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

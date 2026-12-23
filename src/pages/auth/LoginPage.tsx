import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import type { UserRole } from '../../types/auth';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

const demoAccounts: { role: UserRole; email: string }[] = [
  { role: 'Admin', email: 'admin@salespulse.demo' },
  { role: 'Sales Manager', email: 'manager@salespulse.demo' },
  { role: 'Sales Executive', email: 'exec@salespulse.demo' },
];

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const rememberedEmail = useAuthStore((s) => s.rememberedEmail);

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const redirectTo = (location.state as { from?: string } | null)?.from || '/app';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: rememberedEmail || '',
      password: '',
      rememberMe: Boolean(rememberedEmail),
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setAuthError(null);
    const result = await login(data);
    if (!result.ok) {
      setAuthError(result.error || 'Unable to sign in.');
      return;
    }
    navigate(redirectTo, { replace: true });
  };

  const fillDemoAccount = (email: string) => {
    setAuthError(null);
    setValue('email', email, { shouldValidate: true });
    setValue('password', 'Password123!', { shouldValidate: true });
    setValue('rememberMe', true);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your SalesPulse CRM workspace."
    >
      {/* Quick Demo Role Switcher */}
      <div className="mb-6 rounded-2xl border border-[#F7D154]/60 bg-[#FEF8E2]/70 p-3.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-700">
          Quick Demo Sign-in (Click a role)
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {demoAccounts.map((acc) => (
            <button
              key={acc.role}
              type="button"
              onClick={() => fillDemoAccount(acc.email)}
              className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-900 transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white cursor-pointer"
            >
              {acc.role}
            </button>
          ))}
        </div>
      </div>

      {authError && (
        <div className="mb-5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs font-medium text-orange-700">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Work Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
              })}
              placeholder="you@company.com"
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
            />
          </div>
          {errors.email && <p className="mt-1 text-xs text-orange-600">{errors.email.message}</p>}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-orange-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-11 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-800 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-orange-600">{errors.password.message}</p>
          )}
        </div>

        <label className="flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register('rememberMe')}
            className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
          />
          <span>Remember me on this device</span>
        </label>

        <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
          Sign In
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-semibold text-neutral-950 underline decoration-[#F7D154] decoration-2 underline-offset-4 hover:text-orange-600">
          Create workspace
        </Link>
      </p>
    </AuthLayout>
  );
};

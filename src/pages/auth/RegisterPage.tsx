import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Building2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import type { UserRole } from '../../types/auth';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

interface RegisterFormValues {
  name: string;
  company: string;
  email: string;
  role: UserRole;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
}

const roles: UserRole[] = ['Admin', 'Sales Manager', 'Sales Executive'];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const registerUser = useAuthStore((s) => s.register);

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      role: 'Admin',
      rememberMe: true,
    },
  });

  const passwordValue = watch('password');

  const onSubmit = async (data: RegisterFormValues) => {
    setAuthError(null);
    const result = await registerUser({
      name: data.name,
      company: data.company,
      email: data.email,
      password: data.password,
      role: data.role,
      rememberMe: data.rememberMe,
    });

    if (!result.ok) {
      setAuthError(result.error || 'Unable to create account.');
      return;
    }

    navigate('/app', { replace: true });
  };

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Get instant access to SalesPulse CRM with role-based permissions."
    >
      {authError && (
        <div className="mb-5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs font-medium text-orange-700">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'At least 2 characters' },
                })}
                placeholder="Riya Sharma"
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />
            </div>
            {errors.name && <p className="mt-1 text-xs text-orange-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Company
            </label>
            <div className="relative">
              <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                {...register('company', { required: 'Company is required' })}
                placeholder="KiteFlow"
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />
            </div>
            {errors.company && (
              <p className="mt-1 text-xs text-orange-600">{errors.company.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Work Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="email"
              {...register('email', {
                required: 'Work email is required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
              })}
              placeholder="riya@company.com"
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
            />
          </div>
          {errors.email && <p className="mt-1 text-xs text-orange-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Role
          </label>
          <select
            {...register('role', { required: 'Please select a role' })}
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm font-medium text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white cursor-pointer"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters' },
                  pattern: {
                    value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
                    message: 'Include a letter and a number',
                  },
                })}
                placeholder="Min 8 chars"
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-10 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-800 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-orange-600">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Confirm Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('confirmPassword', {
                required: 'Please confirm password',
                validate: (val) => val === passwordValue || 'Passwords do not match',
              })}
              placeholder="Repeat password"
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-orange-600">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register('rememberMe')}
            className="h-4 w-4 rounded border-neutral-300 accent-neutral-950 cursor-pointer"
          />
          <span>Keep me signed in</span>
        </label>

        <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
          Create Account
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-neutral-950 underline decoration-[#F7D154] decoration-2 underline-offset-4 hover:text-orange-600">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

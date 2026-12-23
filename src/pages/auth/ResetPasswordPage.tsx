import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Lock } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

interface ResetFormValues {
  token: string;
  password: string;
  confirmPassword: string;
}

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialToken = searchParams.get('token') || '';
  const resetPassword = useAuthStore((s) => s.resetPassword);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetFormValues>({
    defaultValues: {
      token: initialToken,
    },
  });

  const passwordValue = watch('password');

  const onSubmit = (data: ResetFormValues) => {
    setError(null);
    const result = resetPassword(data.token.trim(), data.password);
    if (!result.ok) {
      setError(result.error || 'Could not reset password.');
      return;
    }
    setSuccess(true);
  };

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password for your SalesPulse CRM account."
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs font-medium text-orange-700">
          {error}
        </div>
      )}

      {success ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Password Updated
            </div>
            <p className="mt-1.5 text-xs text-emerald-800">
              Your password has been reset. You can now sign in with your new credentials.
            </p>
          </div>
          <Link to="/login">
            <Button variant="primary" size="lg" className="w-full">
              Go to Sign In
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!initialToken && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Reset Token
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  {...register('token', { required: 'Reset token is required' })}
                  placeholder="Paste reset token"
                  className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
                />
              </div>
              {errors.token && (
                <p className="mt-1 text-xs text-orange-600">{errors.token.message}</p>
              )}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
              New Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password', {
                  required: 'New password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters' },
                  pattern: {
                    value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
                    message: 'Include a letter and a number',
                  },
                })}
                placeholder="Min 8 characters"
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-11 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-800 cursor-pointer"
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
              Confirm New Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (val) => val === passwordValue || 'Passwords do not match',
              })}
              placeholder="Repeat new password"
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-orange-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
            Update Password
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      )}
    </AuthLayout>
  );
};

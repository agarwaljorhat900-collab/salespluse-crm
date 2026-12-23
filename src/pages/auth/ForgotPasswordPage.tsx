import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';

interface ForgotFormValues {
  email: string;
}

export const ForgotPasswordPage: React.FC = () => {
  const requestPasswordReset = useAuthStore((s) => s.requestPasswordReset);
  const [error, setError] = useState<string | null>(null);
  const [resetToken, setResetToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormValues>();

  const onSubmit = (data: ForgotFormValues) => {
    setError(null);
    const result = requestPasswordReset(data.email);
    if (!result.ok || !result.resetToken) {
      setError(result.error || 'Could not process reset request.');
      return;
    }
    setResetToken(result.resetToken);
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your work email and we'll generate a secure password reset link."
    >
      {error && (
        <div className="mb-5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs font-medium text-orange-700">
          {error}
        </div>
      )}

      {resetToken ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Reset Link Generated (Phase 1 Demo)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">
              In production this link is emailed to you. Click below to proceed directly to reset
              your password:
            </p>
          </div>

          <Link to={`/reset-password?token=${encodeURIComponent(resetToken)}`}>
            <Button variant="secondary" size="lg" className="w-full">
              Continue to Reset Password
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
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
                placeholder="admin@salespulse.demo"
                className="w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 py-3 pl-10 pr-4 text-sm text-neutral-950 outline-none transition focus:border-neutral-950 focus:bg-white"
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-orange-600">{errors.email.message}</p>}
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Send Reset Link
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-neutral-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Sign In
        </Link>
      </div>
    </AuthLayout>
  );
};

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'yellow' | 'orange' | 'green' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const styles: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-neutral-100 text-neutral-800 border-neutral-200',
    yellow: 'bg-[#FEF8E2] text-neutral-900 border-[#F7D154]/60',
    orange: 'bg-orange-50 text-orange-700 border-orange-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    neutral: 'bg-neutral-950 text-white border-neutral-950',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

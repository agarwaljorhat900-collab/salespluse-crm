import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'bg-[#0A0A0A] text-white hover:bg-neutral-800 shadow-sm',
    secondary: 'bg-[#F7D154] text-neutral-950 hover:bg-[#f2c635] shadow-sm font-semibold',
    accent: 'bg-orange-500 text-white hover:bg-orange-600 shadow-sm',
    outline: 'border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50 hover:border-neutral-300',
    ghost: 'bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'text-xs px-3.5 py-2',
    md: 'text-sm px-5 py-2.5',
    lg: 'text-base px-7 py-3.5',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};

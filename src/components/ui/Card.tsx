import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
  return (
    <div
      className={`rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-900 ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.08)] dark:hover:border-neutral-700'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

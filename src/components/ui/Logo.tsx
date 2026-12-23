import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A0A0A] shadow-sm">
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#F7D154] ring-2 ring-white" />
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      </div>
      {showText && (
        <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight text-neutral-950">
          SalesPulse <span className="font-semibold text-neutral-500">CRM</span>
        </span>
      )}
    </div>
  );
};

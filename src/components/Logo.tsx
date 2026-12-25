import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  imageSrc?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  size = 'md',
  imageSrc = '/assets/icons/icon-512.png',
}) => {
  const [imageError, setImageError] = useState(false);

  const containerSizes = {
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
    xl: 'w-20 h-20',
  };

  const textSizes = {
    sm: 'text-lg sm:text-xl tracking-[-0.02em]',
    md: 'text-xl sm:text-2xl tracking-[-0.02em]',
    lg: 'text-2xl sm:text-3xl tracking-[-0.025em]',
    xl: 'text-3xl sm:text-4xl tracking-[-0.025em]',
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <div
        className={`bs-scallop-mask relative flex items-center justify-center ${containerSizes[size]} bg-[var(--bs-brand)] shrink-0 overflow-hidden transition-transform duration-150 hover:scale-[1.03] p-0`}
      >
        {!imageError && imageSrc ? (
          <img
            src={imageSrc}
            alt={COMPANY_INFO.name}
            referrerPolicy="no-referrer"
            onError={() => {
              if (imageSrc !== '/assets/icons/icon-512.png') {
                const img = new Image();
                img.src = '/assets/icons/icon-512.png';
                img.onload = () => setImageError(false);
                img.onerror = () => setImageError(true);
              } else {
                setImageError(true);
              }
            }}
            className="w-full h-full object-cover block"
          />
        ) : (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#121118" stroke="#c2c0ff" strokeWidth="2" />
            <path d="M 60 25 A 28 28 0 1 0 78 58 L 56 58 L 56 50 L 68 50 A 18 18 0 1 1 56 32 Z" fill="#ffffff" />
            <path d="M 52 42 L 64 42 L 72 50 L 64 58 L 52 58 L 60 50 Z" fill="#c2c0ff" />
            <circle cx="50" cy="50" r="5" fill="#4b46c8" />
          </svg>
        )}
      </div>

      {showText && (
        <div className="flex flex-col justify-center">
          <div className={`font-semibold leading-none flex items-center gap-1.5 ${textSizes[size]}`}>
            <span className="text-[var(--bs-ink)] transition-colors">Bansify</span>
          </div>
          {size === 'lg' || size === 'xl' ? (
            <span className="text-[12px] font-medium text-[var(--bs-muted)] mt-0.5">
              Official · Sovereign software
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';

export interface LogoProps {
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Show the brand text next to the icon */
  showText?: boolean;
  /** Show the tagline */
  showTagline?: boolean;
  /** Link destination (defaults to /dashboard, or / if not authenticated) */
  href?: string;
  /** Dark mode variant (white text for dark backgrounds) */
  variant?: 'light' | 'dark';
  /** Additional CSS class names */
  className?: string;
  /** If true, only render the icon */
  iconOnly?: boolean;
  /** Use the raster image asset instead of vector SVG */
  useImage?: boolean;
}

export const LogoIcon: React.FC<{ size?: number; className?: string; useImage?: boolean }> = ({
  size = 36,
  className = '',
  useImage = false,
}) => {
  if (useImage) {
    return (
      <img
        src="/logo.png"
        alt="Smart Career Guidance"
        width={size}
        height={size}
        className={`rounded-xl object-contain shadow-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
    >
      <defs>
        {/* Background rounded squircle */}
        <linearGradient id="sr-bg-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>

        {/* Graduation Cap Top Isometric */}
        <linearGradient id="sr-cap-top" x1="12" y1="14" x2="36" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="45%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>

        {/* Cap Base */}
        <linearGradient id="sr-cap-base" x1="16" y1="22" x2="28" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>

        {/* Compass Needle - Left Facet */}
        <linearGradient id="sr-needle-l" x1="16" y1="36" x2="26" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>

        {/* Compass Needle - Right Facet */}
        <linearGradient id="sr-needle-r" x1="24" y1="30" x2="34" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>

        {/* Roadmap Ribbon */}
        <linearGradient id="sr-road" x1="22" y1="36" x2="36" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Rounded squircle tile */}
      <rect width="48" height="48" rx="11" fill="url(#sr-bg-grad)" />

      {/* Cap Isometric Top */}
      <path d="M24 10 L37 17 L25 24 L12 17 Z" fill="url(#sr-cap-top)" />

      {/* Circuit Trace on Cap */}
      <line x1="24" y1="14" x2="29" y2="16.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="29" cy="16.5" r="1.4" fill="#FFFFFF" fillOpacity="0.95" />

      {/* Cap Base */}
      <path d="M17 19.8 V27 C17 28.5 20 30.5 24 30.5 C24.8 30.5 25.5 30.4 26.2 30.2 L26.2 24.2 Z" fill="url(#sr-cap-base)" opacity="0.85" />

      {/* Tassel */}
      <path d="M14 18 L13 25 C12.5 26 14 26.5 14 25.5 Z" fill="#A78BFA" />
      <circle cx="13.5" cy="26" r="1.2" fill="#C4B5FD" />

      {/* Winding Roadmap Ribbon */}
      <path d="M22 36 C24 36 28 35 30 33 C33 30 31 28 34 26 C35.5 25 36.5 25 37 25.5 C36.2 27 34.5 29 32.5 31.5 C29.5 35 25 38 21.5 38 Z" fill="url(#sr-road)" opacity="0.92" />
      
      {/* Waypoint Nodes */}
      <circle cx="25.5" cy="34" r="1" fill="#FFFFFF" />
      <circle cx="29.5" cy="30" r="1.2" fill="#A7F3D0" />
      <circle cx="35" cy="25.5" r="1.5" fill="#34D399" />

      {/* 3D Directional Compass Needle */}
      <path d="M16 35 L24 23.5 L24 12 Z" fill="url(#sr-needle-l)" />
      <path d="M24 12 L34 14.5 L24 23.5 Z" fill="url(#sr-needle-r)" />

      {/* Pivot Core */}
      <circle cx="24" cy="23.5" r="2.4" fill="#0F172A" />
      <circle cx="24" cy="23.5" r="1.2" fill="#38BDF8" />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = true,
  href,
  variant = 'light',
  className = '',
  iconOnly = false,
  useImage = false,
}) => {
  const iconSizes = {
    xs: 26,
    sm: 32,
    md: 38,
    lg: 46,
    xl: 56,
  };

  const titleSizes = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const taglineSizes = {
    xs: 'text-[9px]',
    sm: 'text-[10px]',
    md: 'text-[11px]',
    lg: 'text-xs',
    xl: 'text-sm',
  };

  const iconPx = iconSizes[size];

  const content = (
    <div className={`flex items-center gap-2.5 group select-none ${className}`}>
      <div className="relative flex items-center justify-center filter drop-shadow-sm">
        <LogoIcon size={iconPx} useImage={useImage} />
      </div>

      {showText && !iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-black tracking-tight ${titleSizes[size]} ${
                variant === 'dark' ? 'text-white' : 'text-slate-900'
              } transition-colors group-hover:text-indigo-600`}
            >
              SmartCareer
            </span>
            <span className={`font-black tracking-tight ${titleSizes[size]} bg-gradient-to-r from-indigo-500 via-sky-400 to-teal-400 bg-clip-text text-transparent`}>
              Guidance
            </span>
          </div>

          {showTagline && (
            <span
              className={`font-medium tracking-tight mt-1 leading-none ${taglineSizes[size]} ${
                variant === 'dark' ? 'text-indigo-200/80' : 'text-slate-500'
              }`}
            >
              Personalized Career Roadmap
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link to={href} className="inline-block transition-opacity hover:opacity-95">
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;

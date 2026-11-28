import React from 'react';

/**
 * Reusable SectionHeading component
 * Provides consistent typography, pill badge, and subtle subtitle
 */
export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignClasses = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignClasses[align]} ${className}`}>
      {badge && (
        <span
          className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            dark
              ? 'bg-medha-orange/15 text-medha-orange border border-medha-orange/30'
              : 'bg-medha-orange/10 text-medha-orange border border-medha-orange/20'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${
          dark ? 'text-white' : 'text-medha-text'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-medha-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}


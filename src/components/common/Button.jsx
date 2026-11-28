import React from 'react';

/**
 * Reusable Button component for Medha Enterprises
 * Variants: 'primary' (Orange), 'secondary' (White/Outline), 'blue' (Brand Blue)
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100';

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variantClasses = {
    primary: 'bg-medha-orange text-white hover:bg-medha-orange-hover shadow-md hover:shadow-lg focus:ring-medha-orange',
    secondary: 'bg-white text-medha-navy border border-medha-border hover:bg-medha-light hover:border-medha-navy/20 shadow-sm hover:shadow focus:ring-medha-blue',
    blue: 'bg-medha-blue text-white hover:bg-medha-blue-hover shadow-md hover:shadow-lg focus:ring-medha-blue',
    outline: 'bg-transparent text-white border-2 border-white/80 hover:bg-white hover:text-medha-navy shadow-sm focus:ring-white',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 mr-2 transition-transform duration-200" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 ml-2 transition-transform duration-200" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses} {...props}>
      {content}
    </button>
  );
}


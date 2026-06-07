import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<React.PropsWithChildren<ButtonProps>> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = `
    font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2
    cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variantStyles = {
    primary: `
      bg-primary-500 text-white hover:bg-primary-600 
      active:bg-primary-700 focus:ring-offset-dark-950
    `,
    secondary: `
      border-2 border-primary-500 text-primary-500 bg-transparent
      hover:bg-primary-500 hover:text-white active:bg-primary-600
    `,
    danger: `
      bg-danger text-white hover:bg-red-600
      active:bg-red-700
    `,
    ghost: `
      text-primary-500 bg-transparent hover:bg-primary-500 hover:text-white
    `,
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <div className="h-4 w-4 animate-pulse-green rounded-full bg-current"></div>
          Loading...
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
};

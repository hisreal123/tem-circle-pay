import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export function Badge({
  variant = 'default',
  size = 'md',
  icon,
  className = '',
  children,
  ...props
}: React.PropsWithChildren<BadgeProps>) {
  const variantStyles = {
    success: 'bg-green-900 bg-opacity-30 text-accent-success border border-accent-success border-opacity-50',
    warning: 'bg-yellow-900 bg-opacity-30 text-warning border border-warning border-opacity-50',
    danger: 'bg-red-900 bg-opacity-30 text-danger border border-danger border-opacity-50',
    info: 'bg-blue-900 bg-opacity-30 text-info border border-info border-opacity-50',
    default: 'bg-gray-700 bg-opacity-30 text-gray-300 border border-gray-600 border-opacity-50',
  };

  const sizeStyles = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full font-medium
        transition-all duration-200
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
}

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'avatar',
  initials = 'U',
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`
          rounded-full object-cover
          border-2 border-primary-500 border-opacity-30
          ${sizeStyles[size]}
          ${className}
        `}
      />
    );
  }

  return (
    <div
      className={`
        rounded-full flex items-center justify-center font-semibold
        bg-gradient-green text-white
        border-2 border-primary-500 border-opacity-40
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {initials.substring(0, 2).toUpperCase()}
    </div>
  );
};

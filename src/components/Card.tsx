import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient';
  hoverable?: boolean;
  glow?: boolean;
}

export const Card: React.FC<React.PropsWithChildren<CardProps>> = ({
  variant = 'default',
  hoverable = false,
  glow = false,
  className = '',
  ...props
}) => {
  const baseStyles = `
    rounded-xl border transition-all duration-200
  `;

  const variantStyles = {
    default: `
      bg-dark-800 border-primary-500 border-opacity-20
      shadow-lg
    `,
    glass: `
      bg-white bg-opacity-5 backdrop-blur-xl
      border-white border-opacity-10
      shadow-xl
    `,
    gradient: `
      bg-gradient-green
      border-primary-400 border-opacity-40
      shadow-green-glow
    `,
  };

  const interactiveStyles = hoverable ? `
    hover:shadow-green-glow-lg hover:border-primary-500
    hover:border-opacity-40 cursor-pointer
  ` : '';

  const glowStyles = glow ? 'shadow-green-glow' : '';

  return (
    <div
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${interactiveStyles}
        ${glowStyles}
        ${className}
      `}
      {...props}
    />
  );
};

export const CardHeader: React.FC<React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>> = ({
  className = '',
  ...props
}) => (
  <div className={`px-6 py-4 border-b border-primary-500 border-opacity-10 ${className}`} {...props} />
);

export const CardContent: React.FC<React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>> = ({
  className = '',
  ...props
}) => (
  <div className={`px-6 py-4 ${className}`} {...props} />
);

export const CardFooter: React.FC<React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>> = ({
  className = '',
  ...props
}) => (
  <div className={`px-6 py-4 border-t border-primary-500 border-opacity-10 ${className}`} {...props} />
);

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-200 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-500">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full px-4 py-2.5 rounded-lg
            bg-dark-700 bg-opacity-50 border-2
            border-primary-500 border-opacity-30
            text-white placeholder-gray-400
            focus:outline-none focus:border-primary-500
            focus:border-opacity-100 focus:ring-2 focus:ring-primary-500
            focus:ring-opacity-30 transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-danger border-opacity-100' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-danger text-sm mt-1">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-gray-400 text-sm mt-1">{helperText}</p>
      )}
    </div>
  );
};

export const Textarea: React.FC<
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }
> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-200 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-4 py-2.5 rounded-lg
          bg-dark-700 bg-opacity-50 border-2
          border-primary-500 border-opacity-30
          text-white placeholder-gray-400
          focus:outline-none focus:border-primary-500
          focus:border-opacity-100 focus:ring-2 focus:ring-primary-500
          focus:ring-opacity-30 transition-all duration-200
          disabled:opacity-50 disabled:cursor-not-allowed
          resize-none
          ${error ? 'border-danger border-opacity-100' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-danger text-sm mt-1">{error}</p>
      )}
    </div>
  );
};

import type { ReactNode, ButtonHTMLAttributes, ElementType } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'purple';
  children: ReactNode;
  as?: ElementType;
}

const variantClasses = {
  primary: 'bg-amber-600 hover:bg-amber-700 text-white',
  secondary: 'bg-blue-600 hover:bg-blue-700 text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  success: 'bg-green-600 hover:bg-green-700 text-white',
  purple: 'bg-purple-600 hover:bg-purple-700 text-white',
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  disabled,
  as: Component = 'button',
  ...props
}: ButtonProps) {
  const baseClasses =
    'px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClass = variantClasses[variant];

  return (
    <Component
      className={`${baseClasses} ${variantClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
}

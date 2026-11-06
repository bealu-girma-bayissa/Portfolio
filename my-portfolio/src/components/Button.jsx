import { forwardRef } from 'react';

/**
 * Reusable Button component with multiple variants
 * Supports rendering as button or link (anchor)
 * @param {Object} props
 * @param {string} props.variant - 'primary' | 'secondary' | 'outline' | 'text'
 * @param {string} props.size - 'sm' | 'md' | 'lg'
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.as - 'button' | 'a' - Element to render as (default: 'button')
 */
const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled = false,
  as = 'button',
  ...props
}, ref) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm hover:shadow-md',
    secondary:
      'border-2 border-white/30 text-white hover:border-white hover:bg-white/10 focus:ring-white/50 backdrop-blur-sm',
    outline:
      'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
    text:
      'text-primary-600 hover:text-primary-700 hover:bg-primary-50 focus:ring-primary-500',
  };

  const sizeStyles = {
    sm:  'px-3 py-1.5 text-sm',
    md:  'px-4 py-2 text-base',
    lg:  'px-6 py-3 text-lg',
  };

  const Component = as;
  const ariaDisabled = as === 'a' && disabled ? 'true' : undefined;

  return (
    <Component
      ref={ref}
      {...(as === 'button' && { disabled })}
      {...(as === 'a' && { 'aria-disabled': ariaDisabled })}
      className={`${baseStyles} ${variantStyles[variant] ?? variantStyles.primary} ${sizeStyles[size]} ${as === 'a' && disabled ? 'pointer-events-none' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

Button.displayName = 'Button';

export default Button;

import { AiOutlineLoading3Quarters } from 'react-icons/ai';

/**
 * Button component with primary, secondary, outline, and ghost variants
 */
const Button = ({
  children,
  variant = 'primary',
  size = '',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  }[variant];

  const sizeClass = {
    sm: 'btn-sm',
    lg: 'btn-lg',
    '': '',
  }[size];

  return (
    <button
      className={`${variantClass} ${sizeClass} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <AiOutlineLoading3Quarters className="animate-spin" size={16} />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;

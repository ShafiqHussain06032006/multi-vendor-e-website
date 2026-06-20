import { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

/**
 * Text input component
 */
export const Input = ({
  label,
  id,
  error,
  className = '',
  ...props
}) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="form-label">{label}</label>}
    <input
      id={id}
      className={`input-field ${error ? 'input-error' : ''} ${className}`}
      {...props}
    />
    {error && <p className="form-error">⚠ {error}</p>}
  </div>
);

/**
 * Password input with show/hide toggle
 */
export const PasswordInput = ({ label, id, error, className = '', ...props }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="w-full">
      {label && <label htmlFor={id} className="form-label">{label}</label>}
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          className={`input-field pr-12 ${error ? 'input-error' : ''} ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-textSecondary hover:text-primary transition-colors"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
        </button>
      </div>
      {error && <p className="form-error">⚠ {error}</p>}
    </div>
  );
};

/**
 * File upload input with preview
 */
export const FileInput = ({ label, id, preview, onChange, accept = 'image/*', error }) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="form-label">{label}</label>}
    <label
      htmlFor={id}
      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary hover:bg-primary/5 transition-all duration-200"
    >
      {preview ? (
        <img src={preview} alt="Preview" className="h-full w-full object-cover rounded-xl" />
      ) : (
        <div className="text-center text-textSecondary">
          <p className="text-sm font-medium">Click to upload or drag & drop</p>
          <p className="text-xs mt-1">PNG, JPG, WebP (max 2MB)</p>
        </div>
      )}
    </label>
    <input id={id} type="file" accept={accept} onChange={onChange} className="hidden" />
    {error && <p className="form-error">⚠ {error}</p>}
  </div>
);

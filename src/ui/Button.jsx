import React from 'react';

// 1. Color maps
const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  success: 'btn-success',
  danger: 'btn-error',
  warning: 'btn-warning',
  neutral: 'btn-neutral',
  accent: 'btn-accent',
  info: 'btn-info',
};

// 2. Style maps
const styles = {
  outline: 'btn-outline',
  soft: 'btn-soft',
  dash: 'btn-dash',
  ghost: 'btn-ghost',
  active: 'btn-active',
  link: 'btn-link',
};

// 3. Size maps (Added!)
const sizes = {
  xs: 'btn-xs', // Extra small
  sm: 'btn-sm', // Small
  md: 'btn-md', // Medium (Default)
  lg: 'btn-lg', // Large
  xl: 'btn-xl', // Extra large
};

const Button = ({ variant, styleType, size, children, ...props }) => {
  
  // Look up the daisyUI classes using the props passed in
  const variantClass = variants[variant] || '';
  const styleClass = styles[styleType] || '';
  const sizeClass = sizes[size] || '';

  return (
    <button 
      className={`btn ${variantClass} ${styleClass} ${sizeClass}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
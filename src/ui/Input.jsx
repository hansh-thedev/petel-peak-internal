const variants = {
  neutral: "input-neutral",
  primary: "input-primary",
  secondary: "input-secondary",
  accent: "input-accent",
  info: "input-info",
  success: "input-success",
  warning: "input-warning",
  error: "input-error",
  ghost: "input-ghost",
};
const sizes = {
  xs: "input-xs",
  sm: "input-sm",
  md: "input-md", // Default
  lg: "input-lg",
  xl: "input-xl",
};
export default function Input({
  placeholder,
  className,
  type,
  size,
  variant,
  ...props
}) {
  const sizeClass = sizes[size] || sizes.md;
  const variantClass = variants[variant] || variants.neutral;
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`input ${className} ${sizeClass} ${variantClass}`}
      {...props}
    />
  );
}

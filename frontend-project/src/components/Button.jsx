const variants = {
  primary:
    "bg-teal-700 text-white border-teal-700 hover:bg-teal-800 disabled:bg-teal-400",
  secondary:
    "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 disabled:text-slate-400",
  danger: "bg-white text-red-600 border-red-200 hover:bg-red-50",
  ghost: "bg-transparent text-slate-600 border-transparent hover:bg-slate-100",
};

const Button = ({
  onClick,
  buttonType = "button",
  disabled = false,
  children,
  variant = "primary",
  className = "",
}) => {
  return (
    <button
      type={buttonType}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

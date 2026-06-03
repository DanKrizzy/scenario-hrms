const variants = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  error: "border-red-200 bg-red-50 text-red-800",
  info: "border-slate-200 bg-slate-50 text-slate-700",
};

const Alert = ({ type = "info", message, onDismiss }) => {
  if (!message) return null;

  const className = `flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${variants[type]}`;

  return (
    <div role="alert" className={className}>
      <p className="leading-relaxed">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 text-xs font-medium uppercase tracking-wide opacity-70 hover:opacity-100"
          aria-label="Dismiss"
        >
          Dismiss
        </button>
      )}
    </div>
  );
};

export default Alert;

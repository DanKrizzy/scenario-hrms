const Input = ({
  id,
  inputType = "text",
  placeholder,
  value,
  onChange,
  disabled = false,
  hasError = false,
  min,
  max,
  step,
}) => {
  const base =
    "w-full rounded-md border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100";
  const border = hasError
    ? "border-red-400 focus:border-red-500"
    : "border-slate-300 focus:border-teal-600";

  return (
    <input
      id={id}
      type={inputType}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      min={min}
      max={max}
      step={step}
      className={`${base} ${border}`}
    />
  );
};

export default Input;

const Select = ({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  disabled = false,
  hasError = false,
}) => {
  const base =
    "w-full rounded-md border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors disabled:cursor-not-allowed disabled:bg-slate-100";
  const border = hasError
    ? "border-red-400 focus:border-red-500"
    : "border-slate-300 focus:border-teal-600";

  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`${base} ${border}`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;

import Input from "./Input";
import Select from "./Select";

const FormField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  options,
  hint,
  disabled = false,
  min,
  max,
  step,
}) => {
  const inputId = name || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      {type === "select" ? (
        <Select
          id={inputId}
          value={value}
          onChange={onChange}
          options={options}
          placeholder={placeholder}
          disabled={disabled}
          hasError={Boolean(error)}
        />
      ) : (
        <Input
          id={inputId}
          inputType={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          hasError={Boolean(error)}
          min={min}
          max={max}
          step={step}
        />
      )}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default FormField;

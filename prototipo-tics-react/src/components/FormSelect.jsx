export default function FormSelect({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  className = "",
  error = "",
}) {
  return (
    <div className={`mb-3 ${className}`}>
      <label htmlFor={name} className="form-label">{label}</label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`form-select ${error ? "is-invalid" : ""}`}
        required={required}
      >
        <option value="">Seleccione...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export default function FormDate({
  label,
  name,
  value,
  onChange,
  required = false,
  className = "",
  error = "",
  min,
  max,
}) {
  return (
    <div className={`mb-3 ${className}`}>
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <input
        type="date"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        className={`form-control ${error ? "is-invalid" : ""}`}
        required={required}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

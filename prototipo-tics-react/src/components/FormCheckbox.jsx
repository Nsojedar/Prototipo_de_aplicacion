export default function FormCheckbox({
  label,
  name,
  checked = false,
  onChange,
  required = false,
  className = "",
  error = "",
}) {
  return (
    <div className={`form-check mb-2 ${className}`}>
      <input
        className={`form-check-input ${error ? "is-invalid" : ""}`}
        type="checkbox"
        id={name}
        name={name}
        checked={checked}
        onChange={onChange}
        required={required}
      />

      <label className="form-check-label" htmlFor={name}>
        {label}
      </label>

      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default function FormInput({
  label,
  type = "text",
  name,
  value,
  onChange,
  required = false,
  placeholder = "",
  error = "",
}) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>

      <input
        className={`form-control ${error ? "is-invalid" : ""}`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
      />

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

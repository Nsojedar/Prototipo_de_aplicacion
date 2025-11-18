export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  rows = 3,
  placeholder = "",
  required = false,
  className = "",
  error = "",
  minLength = 0,
  maxLength = 1000, // solo para validar y mostrar contador
}) {
  const handleChange = (e) => {
    onChange({
      target: {
        name,
        value: e.target.value,
        minLength,
        maxLength,
      },
    });
  };

  return (
    <div className={`mb-3 ${className}`}>
      <label htmlFor={name} className="form-label">
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        rows={rows}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        className={`form-control ${error ? "is-invalid" : ""}`}
      />

      {/* Contador */}
      <div
        className="text-end mt-1"
        style={{
          fontSize: "0.85rem",
          color: value.length > maxLength ? "red" : "#6c757d",
        }}
      >
        {value.length}/{maxLength}
      </div>

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

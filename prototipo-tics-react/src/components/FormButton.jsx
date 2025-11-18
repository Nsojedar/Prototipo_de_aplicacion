export default function FormButton({
  label,
  type = "button",
  onClick,
  variant = "primary", //opciones validas: primary, secondary, danger, success, outline
  size = "md", // opciones validas:sm, md, lg
  disabled = false,
  className = "",
}) {
  // Mapeo de tamaños a clases de Bootstrap
  const sizeClass = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "";

  const variantClass = variant.startsWith("outline")
    ? `btn-${variant}`
    : `btn-${variant}`;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn ${variantClass} ${sizeClass} ${className}`}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

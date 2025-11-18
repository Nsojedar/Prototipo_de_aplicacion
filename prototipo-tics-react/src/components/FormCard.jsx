export default function FormCard({ title, children, footer }) {
  return (
    <div className="card shadow-sm mb-3">
      {title && (
        <div className="card-header">
          <h5 className="mb-0">{title}</h5>
        </div>
      )}

      <div className="card-body">
        {children}
      </div>

      {footer && (
        <div className="card-footer text-end">
          {footer}
        </div>
      )}
    </div>
  );
}

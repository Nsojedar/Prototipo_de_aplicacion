import FormButton from "./FormButton";

export default function DataList({ 
  items = [], 
  renderItem,
  onEdit, 
  onDelete 
}) {
  if (!items.length) {
    return <div className="alert alert-secondary">No hay datos aún.</div>;
  }

  return (
    <ul className="list-group">
      {items.map((item) => (
        <li
          key={item.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>{renderItem(item)}</div>

          <div className="btn-group">
            <FormButton
              label="Editar"
              type="button"
              onClick={() => onEdit(item)}
              variant="outline-primary"
              size="sm"
            />
            <FormButton
              label="Eliminar"
              type="button"
              onClick={() => onDelete(item.id)}
              variant="outline-danger"
              size="sm"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

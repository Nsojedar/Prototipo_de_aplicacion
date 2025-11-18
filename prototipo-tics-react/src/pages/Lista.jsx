import { useEffect, useState } from "react";
import DataList from "../components/DataList";
import { getAllDocs, deleteDocById } from "../services/crudService";
import { useNavigate } from "react-router-dom";
import FormButton from "../components/FormButton";

export default function Lista() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    const data = await getAllDocs();
    setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const onEdit = (doc) => {
    sessionStorage.setItem("editDoc", JSON.stringify(doc));
    navigate("/formulario");
  };

  const onDelete = async (id) => {
    if (window.confirm("¿Eliminar registro?")) {
      await deleteDocById(id);
      await load();
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Registros</h5>
          <FormButton
            label="Refrescar registros"
            type="button"
            onClick={load}
            variant="outline-secondary"
            size="sm"
          />
        </div>
        <DataList
          items={items}
          onEdit={onEdit}
          onDelete={onDelete}
          renderItem={(doc) => (
            <>
              <strong>{doc.nombre}</strong>{" "}
              <span className="text-muted">({doc.email})</span>
              <div className="small text-muted">{doc.notas || "—"}</div>
            </>
          )}
        />
      </div>
    </div>
  );
}

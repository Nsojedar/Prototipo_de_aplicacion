import { useEffect, useState } from "react";
import DataList from "../components/DataList";
import { getAllDocs, deleteDocById } from "../services/crudService";
import { useNavigate } from "react-router-dom";
import FormButton from "../components/FormButton";
import FormModal from "../components/FormModal";

export default function Lista() {
  const [items, setItems] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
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

  const onDelete = (id) => {
    setDeleteId(id); // guardamos el id
    setOpenModal(true); // abrimos el modal
  };

  const confirmDelete = async () => {
    await deleteDocById(deleteId);
    await load();
    setOpenModal(false);
    setDeleteId(null);
  };

  return (
    <>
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

      {/* MODAL DE CONFIRMACIÓN */}
      <FormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        title="Confirmar eliminación"
        variant="danger"
        size="sm"
        footer={
          <>
            <FormButton
              label="Cancelar"
              variant="secondary"
              onClick={() => setOpenModal(false)}
            />
            <FormButton
              label="Eliminar"
              variant="danger"
              onClick={confirmDelete}
            />
          </>
        }
      >
        <p>¿Estás seguro de que deseas eliminar este registro?</p>
      </FormModal>
    </>
  );
}

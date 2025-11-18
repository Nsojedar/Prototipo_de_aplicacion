import { useState } from "react";
import FormInput from "../components/FormInput";
import FormSelect from "../components/FormSelect";
import FormTextarea from "../components/FormTextarea";
import FormCheckbox from "../components/FormCheckbox";
import FormButton from "../components/FormButton";
import FormCard from "../components/FormCard";

export default function FormularioCurso() {
  const [form, setForm] = useState({
    curso: "",
    estudiante: "",
    fechaInicio: "",
    duracion: "",
    comentarios: "",
  });
  const [confirmo, setConfirmo] = useState(false);
  const [errors, setErrors] = useState({});

  const cursos = [
    { value: "matematicas", label: "Matemáticas" },
    { value: "fisica", label: "Física" },
    { value: "quimica", label: "Química" },
  ];

  // Validación simple
  const validateField = (name, value, min, max) => {
    let msg = "";
    switch (name) {
      case "curso":
        if (!value) msg = "Selecciona un curso";
        break;
      case "estudiante":
        if (!value) msg = "Ingresa el nombre del estudiante";
        break;
      case "fechaInicio":
        if (!value) msg = "Selecciona la fecha de inicio";
        break;
      case "duracion":
        if (!value) msg = "Indica la duración del curso";
        else if (value <= 0) msg = "La duración debe ser positiva";
        break;
      case "comentarios":
        if (min && value.length < min)
          msg = `Debe tener al menos ${min} caracteres`;
        else if (max && value.length > max) msg = `Máximo ${max} caracteres`;
        break;
      case "confirmo":
        if (!value) msg = "Debes confirmar la inscripción";
        break;
    }
    return msg;
  };

  const onChange = (e) => {
    const { name, value, minLength, maxLength } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({
      ...err,
      [name]: validateField(name, value, minLength, maxLength),
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      curso: validateField("curso", form.curso),
      estudiante: validateField("estudiante", form.estudiante),
      fechaInicio: validateField("fechaInicio", form.fechaInicio),
      duracion: validateField("duracion", form.duracion),
      comentarios: validateField("comentarios", form.comentarios, 0, 200),
      confirmo: validateField("confirmo", confirmo),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some((msg) => msg)) return;

    alert("Inscripción enviada correctamente");
    setForm({
      curso: "",
      estudiante: "",
      fechaInicio: "",
      duracion: "",
      comentarios: "",
    });
    setConfirmo(false);
    setErrors({});
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <FormCard title="Inscripción a Curso">
          <form onSubmit={onSubmit} noValidate>
            <FormSelect
              label="Curso"
              name="curso"
              value={form.curso}
              onChange={onChange}
              options={cursos}
              required
              error={errors.curso}
            />

            <FormInput
              label="Estudiante"
              name="estudiante"
              value={form.estudiante}
              onChange={onChange}
              required
              placeholder="Nombre completo"
              error={errors.estudiante}
            />

            <FormInput
              label="Fecha de inicio"
              type="date"
              name="fechaInicio"
              value={form.fechaInicio}
              onChange={onChange}
              required
              error={errors.fechaInicio}
            />

            <FormInput
              label="Duración (semanas)"
              type="number"
              name="duracion"
              value={form.duracion}
              onChange={onChange}
              required
              min={1}
              error={errors.duracion}
            />

            <FormTextarea
              label="Comentarios"
              name="comentarios"
              value={form.comentarios}
              onChange={onChange}
              rows={2}
              placeholder="Notas adicionales..."
              maxLength={200}
              error={errors.comentarios}
            />

            <FormCheckbox
              label="Confirmo la inscripción"
              name="confirmo"
              checked={confirmo}
              onChange={(e) => {
                const v = e.target.checked;
                setConfirmo(v);
                setErrors((er) => ({
                  ...er,
                  confirmo: validateField("confirmo", v),
                }));
              }}
              required
              error={errors.confirmo}
            />

            <FormButton
              label="Enviar inscripción"
              type="submit"
              variant="primary"
              size="md"
            />
          </form>
        </FormCard>
      </div>
    </div>
  );
}

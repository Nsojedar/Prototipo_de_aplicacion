import { useEffect, useState } from "react";
import FormInput from "../components/FormInput";
import FormButton from "../components/FormButton";
import FormCheckbox from "../components/FormCheckbox";
import FormTextarea from "../components/FormTextarea";
import FormSelect from "../components/FormSelect";
import FormDate from "../components/FormDate";
import FormCard from "../components/FormCard";
import { createDoc, updateDocById } from "../services/crudService";

export default function Formulario() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    password: "",
    pais: "",
    categoria: "",
    notas: "",
    fechaNacimiento: "",
    genero: "",
  });
  const [acepto, setAcepto] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  // Opciones select y radio
  const paises = [
    { value: "ec", label: "Ecuador" },
    { value: "pe", label: "Perú" },
    { value: "co", label: "Colombia" },
  ];

  const categorias = [
    { value: "cliente", label: "Cliente" },
    { value: "proveedor", label: "Proveedor" },
    { value: "empleado", label: "Empleado" },
  ];

  const generos = [
    { value: "masculino", label: "Masculino" },
    { value: "femenino", label: "Femenino" },
    { value: "otro", label: "Otro" },
  ];

  useEffect(() => {
    const stored = sessionStorage.getItem("editDoc");
    if (stored) {
      const d = JSON.parse(stored);
      setForm({
        nombre: d.nombre || "",
        email: d.email || "",
        telefono: d.telefono || "",
        password: d.password || "",
        pais: d.pais || "",
        categoria: d.categoria || "",
        notas: d.notas || "",
        fechaNacimiento: d.fechaNacimiento || "",
        genero: d.genero || "",
      });
      setEditingId(d.id);
      setAcepto(d.acepto || false);
      sessionStorage.removeItem("editDoc");
    }
  }, []);

  const validateField = (name, value, min, max) => {
    let msg = "";
    switch (name) {
      case "nombre":
        if (!value) msg = "El nombre es obligatorio";
        else if (value.length < 3) msg = "Debe tener al menos 3 caracteres";
        break;
      case "email":
        if (!value) msg = "El email es obligatorio";
        else if (!/^[\w-.]+@[\w-]+\.[a-z]{2,}$/i.test(value))
          msg = "Email no válido";
        break;
      case "telefono":
        if (!value) msg = "El teléfono es obligatorio";
        else if (!/^\d+$/.test(value)) msg = "Solo números permitidos";
        else if (value.length < 7) msg = "Mínimo 7 dígitos";
        break;
      case "password":
        if (!value) msg = "La contraseña es obligatoria";
        else if (value.length < 6) msg = "Mínimo 6 caracteres";
        break;
      case "pais":
        if (!value) msg = "Seleccione un país";
        break;
      case "categoria":
        if (!value) msg = "Seleccione una categoría";
        break;
      case "notas":
        if (min && value.length < min)
          msg = `Debe tener al menos ${min} caracteres`;
        else if (max && value.length > max)
          msg = `Se pasó del máximo permitido (${max} caracteres)`;
        break;
      case "fechaNacimiento":
        if (!value) msg = "Seleccione una fecha";
        break;
      case "genero":
        if (!value) msg = "Seleccione un género";
        break;
      case "acepto":
        if (!value) msg = "Debe aceptar para continuar";
        break;
    }
    return msg;
  };

  const onChange = (e) => {
    const { name, value, minLength, maxLength, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    if (name === "acepto") setAcepto(val);
    else setForm((f) => ({ ...f, [name]: val }));

    setErrors((err) => ({
      ...err,
      [name]: validateField(name, val, minLength, maxLength),
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      nombre: validateField("nombre", form.nombre),
      email: validateField("email", form.email),
      telefono: validateField("telefono", form.telefono),
      password: validateField("password", form.password),
      pais: validateField("pais", form.pais),
      categoria: validateField("categoria", form.categoria),
      notas: validateField("notas", form.notas, 10, 1000),
      fechaNacimiento: validateField("fechaNacimiento", form.fechaNacimiento),
      genero: validateField("genero", form.genero),
      acepto: validateField("acepto", acepto),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((msg) => msg)) return;

    try {
      if (editingId) await updateDocById(editingId, { ...form, acepto });
      else await createDoc({ ...form, acepto });

      alert(editingId ? "Actualizado correctamente" : "Creado correctamente");

      setForm({
        nombre: "",
        email: "",
        telefono: "",
        password: "",
        pais: "",
        categoria: "",
        notas: "",
        fechaNacimiento: "",
        genero: "",
      });
      setAcepto(false);
      setEditingId(null);
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Error al guardar");
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <FormCard title={editingId ? "Editar registro" : "Nuevo registro"}>
          <form onSubmit={onSubmit} noValidate>
            <FormInput
              label="Nombre"
              name="nombre"
              value={form.nombre}
              onChange={onChange}
              required
              placeholder="Ingrese su nombre..."
              error={errors.nombre}
            />

            <FormInput
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              placeholder="Ingrese su email..."
              error={errors.email}
            />

            <FormInput
              label="Teléfono"
              name="telefono"
              value={form.telefono}
              onChange={onChange}
              required
              placeholder="Ingrese su teléfono..."
              error={errors.telefono}
            />

            <FormInput
              label="Contraseña"
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              required
              placeholder="Ingrese su contraseña..."
              error={errors.password}
            />

            <FormSelect
              label="País"
              name="pais"
              value={form.pais}
              onChange={onChange}
              options={paises}
              required
              error={errors.pais}
            />

            <FormSelect
              label="Categoría"
              name="categoria"
              value={form.categoria}
              onChange={onChange}
              options={categorias}
              required
              error={errors.categoria}
            />

            <FormTextarea
              label="Notas"
              name="notas"
              value={form.notas}
              onChange={onChange}
              rows={3}
              placeholder="Observaciones..."
              minLength={10}
              maxLength={1000}
              error={errors.notas}
            />

            <FormDate
              label="Fecha de nacimiento"
              name="fechaNacimiento"
              value={form.fechaNacimiento}
              onChange={onChange}
              required
              error={errors.fechaNacimiento}
            />

            <FormSelect
              label="Género"
              name="genero"
              value={form.genero}
              onChange={onChange}
              options={generos}
              required
              error={errors.genero}
            />

            <FormCheckbox
              label="Confirmo que la información es correcta"
              name="acepto"
              checked={acepto}
              onChange={onChange}
              required
              error={errors.acepto}
            />

            <FormButton
              label="Guardar"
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

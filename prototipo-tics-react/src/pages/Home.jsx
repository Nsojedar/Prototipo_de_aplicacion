export default function Home(){
  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h5 className="card-title">Prototipo funcional (React + Firebase)</h5>
            <p className="card-text">
              Este proyecto base está listo para que el equipo agregue componentes reutilizables,
              validaciones y CRUD con Firebase/Firestore.
            </p>
            <ul>
              <li>Rutas listas: Inicio, Formulario y Lista</li>
              <li>Estructura modular por componentes</li>
              <li>Servicios para datos en <code>src/services</code></li>
              <li>Uso de React Router para navegación</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h6 className="text-uppercase text-muted">Siguiente paso</h6>
            <ol className="mb-0">
              <li>Completar configuración de Firebase en <code>firebaseConfig.js</code>.</li>
              <li>Usar el servicio CRUD desde el Formulario.</li>
              <li>Mostrar datos en la Lista.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

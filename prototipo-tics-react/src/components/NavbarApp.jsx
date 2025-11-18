import { Link, NavLink } from "react-router-dom";
import FormButton from "./FormButton";

export default function NavbarApp() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Prototipo TICs
        </Link>
        <FormButton
          type="button"
          className="navbar-toggler"
          variant="outline-secondary"
          size="sm"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          label={<span className="navbar-toggler-icon"></span>}
        />
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/formulario">
                Formulario
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/formulario1">
                Formulario1
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/lista">
                Lista
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

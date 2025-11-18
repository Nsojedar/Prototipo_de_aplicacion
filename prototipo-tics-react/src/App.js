import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./pages/Home";
import Formulario from "./pages/Formulario";
import Formulario1 from "./pages/Formulario1";
import Lista from "./pages/Lista";
import NavbarApp from "./components/NavbarApp";

function App() {
  return (
    <Router>
      <NavbarApp />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formulario" element={<Formulario />} />
          <Route path="/formulario1" element={<Formulario1 />} />
          <Route path="/lista" element={<Lista />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

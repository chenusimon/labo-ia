import { Link, Route, Routes } from 'react-router-dom';
import { RequireAuth } from './auth';
import Layout from './componentes/Layout';
import Inicio from './paginas/Inicio';
import Proyectos from './paginas/Proyectos';
import Tecnologias from './paginas/Tecnologias';
import Contacto from './paginas/Contacto';
import Login from './paginas/Login';
import Registro from './paginas/Registro';
import PedirRecurso from './paginas/PedirRecurso';
import Cuenta from './paginas/Cuenta';
import Admin from './paginas/Admin';
import AdminHistorial from './paginas/AdminHistorial';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/tecnologias" element={<Tecnologias />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route element={<RequireAuth />}>
          <Route path="/pedir" element={<PedirRecurso />} />
          <Route path="/cuenta" element={<Cuenta />} />
        </Route>
        <Route element={<RequireAuth rol="admin" />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/historial" element={<AdminHistorial />} />
        </Route>

        <Route
          path="*"
          element={
            <div className="stack">
              <h1>No encontramos esa página</h1>
              <Link to="/">Volver al inicio</Link>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}

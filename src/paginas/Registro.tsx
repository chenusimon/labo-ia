import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { inicioDe, useAuth } from '../auth';

export default function Registro() {
  const { user, cargando, registrar } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

  const [nombre, setNombre] = useState('');
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  if (cargando) return null;
  if (user) return <Navigate to={from ?? inicioDe(user.rol)} replace />;

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      await registrar(usuario, nombre, clave);
    } catch (err) {
      setError((err as Error).message);
      setEnviando(false);
    }
  }

  return (
    <form className="card card-top form" onSubmit={enviar}>
      <h1>Crear cuenta</h1>
      <p>Con tu cuenta podés pedir recursos y anotarte a visitas.</p>
      <label>
        Nombre y apellido
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" maxLength={80} required />
      </label>
      <label>
        Usuario
        <input value={usuario} onChange={(e) => setUsuario(e.target.value)} autoComplete="username" minLength={3} maxLength={30} required />
      </label>
      <label>
        Contraseña (mínimo 6 caracteres)
        <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="new-password" minLength={6} required />
      </label>
      {error && <p className="msg msg-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-mag" disabled={enviando}>
        {enviando ? 'Creando…' : 'Crear cuenta'}
      </button>
      <p className="small">
        ¿Ya tenés cuenta? <Link to="/login" state={{ from }}>Iniciá sesión</Link>
      </p>
    </form>
  );
}

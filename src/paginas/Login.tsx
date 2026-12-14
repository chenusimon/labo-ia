import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { inicioDe, useAuth } from '../auth';

export default function Login() {
  const { user, cargando, login } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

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
      await login(usuario, clave);
    } catch (err) {
      setError((err as Error).message);
      setEnviando(false);
    }
  }

  return (
    <form className="card card-top form" onSubmit={enviar}>
      <h1>Iniciar sesión</h1>
      <p>{from ? 'Iniciá sesión para continuar.' : 'Necesitás una cuenta para pedir recursos y ver tus pedidos.'}</p>
      <label>
        Usuario
        <input value={usuario} onChange={(e) => setUsuario(e.target.value)} autoComplete="username" required />
      </label>
      <label>
        Contraseña
        <input type="password" value={clave} onChange={(e) => setClave(e.target.value)} autoComplete="current-password" required />
      </label>
      {error && <p className="msg msg-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-mag" disabled={enviando}>
        {enviando ? 'Ingresando…' : 'Ingresar'}
      </button>
      <p className="small">
        ¿No tenés cuenta? <Link to="/registro" state={{ from }}>Creá una</Link>
      </p>
    </form>
  );
}

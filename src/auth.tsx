import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { api } from './api';
import type { Usuario } from './types';

interface Estado {
  user: Usuario | null;
  cargando: boolean;
  login: (usuario: string, clave: string) => Promise<Usuario>;
  registrar: (usuario: string, nombre: string, clave: string) => Promise<Usuario>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<Estado | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    api.me().then(setUser).catch(() => setUser(null)).finally(() => setCargando(false));
  }, []);

  const login = async (usuario: string, clave: string) => {
    const u = await api.login(usuario, clave);
    setUser(u);
    return u;
  };
  const registrar = async (usuario: string, nombre: string, clave: string) => {
    const u = await api.registro(usuario, nombre, clave);
    setUser(u);
    return u;
  };
  const logout = async () => {
    await api.logout();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, cargando, login, registrar, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): Estado {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

export const inicioDe = (rol: Usuario['rol']) => (rol === 'admin' ? '/admin' : '/cuenta');

export function RequireAuth({ rol }: { rol?: Usuario['rol'] }) {
  const { user, cargando } = useAuth();
  const location = useLocation();

  if (cargando) return <p className="msg" style={{ marginTop: 24 }}>Cargando…</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (rol && user.rol !== rol) return <Navigate to={inicioDe(user.rol)} replace />;
  return <Outlet />;
}

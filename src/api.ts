import type { Config, PedidoVista, Proyecto, Recurso, Usuario } from './types';

async function pedir<T>(url: string, metodo = 'GET', cuerpo?: unknown): Promise<T> {
  const r = await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  const datos = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(datos.error ?? 'Algo salió mal. Probá de nuevo.');
  return datos as T;
}

export const api = {
  me: () => pedir<{ user: Usuario | null }>('/api/me').then((d) => d.user),
  login: (usuario: string, clave: string) => pedir<{ user: Usuario }>('/api/login', 'POST', { usuario, clave }).then((d) => d.user),
  registro: (usuario: string, nombre: string, clave: string) =>
    pedir<{ user: Usuario }>('/api/registro', 'POST', { usuario, nombre, clave }).then((d) => d.user),
  logout: () => pedir('/api/logout', 'POST'),

  recursos: () => pedir<Recurso[]>('/api/recursos'),
  proyectos: () => pedir<Proyecto[]>('/api/proyectos'),
  config: () => pedir<Config>('/api/config'),

  crearPedido: (p: { recursoId: string; fecha: string; horario: string; motivo: string }) => pedir('/api/pedidos', 'POST', p),
  misPedidos: () => pedir<PedidoVista[]>('/api/pedidos/mios'),
  adminPedidos: () => pedir<PedidoVista[]>('/api/admin/pedidos'),
  resolverPedido: (id: string, estado: 'aprobado' | 'rechazado') => pedir(`/api/admin/pedidos/${id}`, 'PATCH', { estado }),
};

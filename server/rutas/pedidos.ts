import crypto from 'node:crypto';
import { Router, type Response } from 'express';
import { soloAdmin, soloLogueados, usuarioActual, type UsuarioGuardado } from '../auth';
import { guardar, leer } from '../db';
import type { Categoria, Config, Pedido, PedidoVista, Recurso } from '../../src/types';

export const pedidos = Router();

const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date());
const invalido = (res: Response, mensaje: string) => res.status(400).json({ error: mensaje });

function categoria(p: Pedido): Categoria {
  if (p.estado === 'pendiente') return 'pendiente';
  if (p.estado === 'aprobado' && p.fecha >= hoy()) return 'proximo';
  return 'historial';
}

function conNombres(lista: Pedido[]): PedidoVista[] {
  const recursos = leer<Recurso[]>('recursos');
  const users = leer<UsuarioGuardado[]>('users');
  return [...lista]
    .sort((a, b) => a.fecha.localeCompare(b.fecha))
    .map((p) => ({
      ...p,
      recurso: recursos.find((r) => r.id === p.recursoId)?.nombre ?? p.recursoId,
      alumno: users.find((u) => u.id === p.usuarioId)?.nombre ?? '(usuario eliminado)',
      categoria: categoria(p),
    }));
}

pedidos.post('/pedidos', soloLogueados, (req, res) => {
  const { recursoId, fecha, horario, motivo } = req.body ?? {};

  if (!leer<Recurso[]>('recursos').some((r) => r.id === recursoId)) return invalido(res, 'Elegí un recurso');
  if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return invalido(res, 'Elegí una fecha');
  if (fecha < hoy()) return invalido(res, 'La fecha tiene que ser de hoy en adelante');
  if (!leer<Config>('config').horarios.includes(horario)) return invalido(res, 'Elegí un horario');
  if (typeof motivo !== 'string' || !motivo.trim()) return invalido(res, 'Contanos para qué lo necesitás');
  if (motivo.length > 500) return invalido(res, 'El motivo es muy largo (máximo 500 caracteres)');

  const nuevo: Pedido = {
    id: crypto.randomUUID(),
    recursoId,
    usuarioId: usuarioActual(res).id,
    fecha,
    horario,
    motivo: motivo.trim(),
    estado: 'pendiente',
  };
  guardar('pedidos', [...leer<Pedido[]>('pedidos'), nuevo]);
  res.status(201).json(nuevo);
});

pedidos.get('/pedidos/mios', soloLogueados, (_req, res) => {
  const mios = leer<Pedido[]>('pedidos').filter((p) => p.usuarioId === usuarioActual(res).id);
  res.json(conNombres(mios));
});

pedidos.get('/admin/pedidos', soloAdmin, (_req, res) => {
  res.json(conNombres(leer<Pedido[]>('pedidos')));
});

pedidos.patch('/admin/pedidos/:id', soloAdmin, (req, res) => {
  const { estado } = req.body ?? {};
  if (estado !== 'aprobado' && estado !== 'rechazado') return invalido(res, 'Estado inválido');

  const todos = leer<Pedido[]>('pedidos');
  const pedido = todos.find((p) => p.id === req.params.id);
  if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });
  if (pedido.estado !== 'pendiente') return res.status(409).json({ error: 'Ese pedido ya fue resuelto' });

  pedido.estado = estado;
  guardar('pedidos', todos);
  res.json(pedido);
});

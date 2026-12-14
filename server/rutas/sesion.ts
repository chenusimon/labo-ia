import crypto from 'node:crypto';
import { Router } from 'express';
import { cerrarSesion, claveCorrecta, hashClave, iniciarSesion, sinClave, type UsuarioGuardado } from '../auth';
import { guardar, leer } from '../db';
import type { Usuario } from '../../src/types';

export const sesion = Router();

sesion.post('/login', (req, res) => {
  const { usuario, clave } = req.body ?? {};
  const guardado =
    typeof usuario === 'string' && typeof clave === 'string'
      ? leer<UsuarioGuardado[]>('users').find((u) => u.usuario.toLowerCase() === usuario.trim().toLowerCase())
      : undefined;

  if (!guardado || !claveCorrecta(clave, guardado.clave)) {
    res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    return;
  }
  iniciarSesion(res, guardado.id);
  res.json({ user: sinClave(guardado) });
});

sesion.post('/registro', (req, res) => {
  const { usuario, nombre, clave } = req.body ?? {};
  const error = (mensaje: string, estado = 400) => res.status(estado).json({ error: mensaje });

  if (typeof usuario !== 'string' || typeof nombre !== 'string' || typeof clave !== 'string') return error('Completá todos los datos');
  if (!/^[a-zA-Z0-9._-]{3,30}$/.test(usuario.trim())) return error('El usuario debe tener de 3 a 30 caracteres: letras, números, punto, guion o guion bajo');
  if (!nombre.trim() || nombre.trim().length > 80) return error('Escribí tu nombre y apellido');
  if (clave.length < 6 || clave.length > 200) return error('La contraseña debe tener al menos 6 caracteres');

  const users = leer<UsuarioGuardado[]>('users');
  if (users.some((u) => u.usuario.toLowerCase() === usuario.trim().toLowerCase())) return error('Ese usuario ya existe', 409);

  const nuevo: UsuarioGuardado = {
    id: crypto.randomUUID(),
    usuario: usuario.trim(),
    nombre: nombre.trim(),
    rol: 'alumno',
    clave: hashClave(clave),
  };
  guardar('users', [...users, nuevo]);
  iniciarSesion(res, nuevo.id);
  res.status(201).json({ user: sinClave(nuevo) });
});

sesion.post('/logout', (_req, res) => {
  cerrarSesion(res);
  res.json({ ok: true });
});

sesion.get('/me', (_req, res) => {
  res.json({ user: (res.locals.usuario as Usuario | undefined) ?? null });
});

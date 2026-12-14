import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import type { Usuario } from '../src/types';
import { leer } from './db';

export interface UsuarioGuardado extends Usuario {
  clave: string;
}

const PRODUCCION = process.env.NODE_ENV === 'production';
const SECRETO = process.env.SESSION_SECRET ?? 'secreto-solo-para-desarrollo';
if (PRODUCCION && !process.env.SESSION_SECRET) throw new Error('Falta la variable SESSION_SECRET');

const SIETE_DIAS = 7 * 24 * 60 * 60;

export function hashClave(clave: string): string {
  const sal = crypto.randomBytes(16).toString('hex');
  return `${sal}:${crypto.scryptSync(clave, sal, 64).toString('hex')}`;
}

export function claveCorrecta(clave: string, guardada: string): boolean {
  const [sal, hash] = guardada.split(':');
  return crypto.timingSafeEqual(crypto.scryptSync(clave, sal, 64), Buffer.from(hash, 'hex'));
}

export const sinClave = ({ id, usuario, nombre, rol }: UsuarioGuardado): Usuario => ({ id, usuario, nombre, rol });


const firmar = (texto: string) => crypto.createHmac('sha256', SECRETO).update(texto).digest('hex');
const iguales = (a: string, b: string) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function iniciarSesion(res: Response, usuarioId: string): void {
  const vence = Math.floor(Date.now() / 1000) + SIETE_DIAS;
  const dato = `${usuarioId}.${vence}`;
  res.cookie('sesion', `${dato}.${firmar(dato)}`, { httpOnly: true, sameSite: 'lax', secure: PRODUCCION, maxAge: SIETE_DIAS * 1000 });
}

export function cerrarSesion(res: Response): void {
  res.clearCookie('sesion');
}

export function cargarUsuario(req: Request, res: Response, next: NextFunction): void {
  const cookie = (req.headers.cookie ?? '').split('; ').find((c) => c.startsWith('sesion='));
  const [id, vence, firma] = (cookie?.slice('sesion='.length) ?? '').split('.');

  if (id && vence && firma && iguales(firma, firmar(`${id}.${vence}`)) && Number(vence) > Date.now() / 1000) {
    const usuario = leer<UsuarioGuardado[]>('users').find((u) => u.id === id);
    if (usuario) res.locals.usuario = sinClave(usuario);
  }
  next();
}

export const usuarioActual = (res: Response) => res.locals.usuario as Usuario;


export function soloLogueados(_req: Request, res: Response, next: NextFunction): void {
  if (!res.locals.usuario) {
    res.status(401).json({ error: 'Necesitás iniciar sesión' });
    return;
  }
  next();
}

export function soloAdmin(req: Request, res: Response, next: NextFunction): void {
  soloLogueados(req, res, () => {
    if (usuarioActual(res).rol !== 'admin') {
      res.status(403).json({ error: 'Solo para administradores' });
      return;
    }
    next();
  });
}

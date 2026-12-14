import crypto from 'node:crypto';
import { hashClave, type UsuarioGuardado } from './auth';
import { guardar, leer } from './db';

const args = process.argv.slice(2);
const esAdmin = args.includes('--admin');
const [usuario, clave, ...nombre] = args.filter((a) => a !== '--admin');

if (!usuario || !clave) {
  console.error('Uso: npm run add-user -- <usuario> <contraseña> ["Nombre y apellido"] [--admin]');
  process.exit(1);
}

const users = leer<UsuarioGuardado[]>('users');
const existente = users.find((u) => u.usuario.toLowerCase() === usuario.toLowerCase());

if (existente) {
  existente.clave = hashClave(clave);
  if (esAdmin) existente.rol = 'admin';
  console.log(`Usuario "${existente.usuario}" actualizado (${existente.rol}).`);
} else {
  const rol = esAdmin ? 'admin' : 'alumno';
  users.push({ id: crypto.randomUUID(), usuario, nombre: nombre.join(' ') || usuario, rol, clave: hashClave(clave) });
  console.log(`Usuario "${usuario}" creado (${rol}).`);
}
guardar('users', users);

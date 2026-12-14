import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

type Tabla = 'users' | 'pedidos' | 'recursos' | 'proyectos' | 'config';
const archivo = (tabla: Tabla) => path.join(raiz, 'data', `${tabla}.json`);

export function leer<T>(tabla: Tabla): T {
  return JSON.parse(fs.readFileSync(archivo(tabla), 'utf8')) as T;
}

export function guardar(tabla: Tabla, datos: unknown): void {
  fs.writeFileSync(archivo(tabla), JSON.stringify(datos, null, 2) + '\n');
}

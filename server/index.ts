import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { cargarUsuario } from './auth';
import { raiz } from './db';
import { contenido } from './rutas/contenido';
import { pedidos } from './rutas/pedidos';
import { sesion } from './rutas/sesion';

const app = express();
app.use(express.json());
app.use(cargarUsuario);

app.use('/api', sesion, contenido, pedidos);
app.use('/api', (_req, res) => res.status(404).json({ error: 'No existe' }));


const dist = path.join(raiz, 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const PUERTO = Number(process.env.PORT ?? 3001);
app.listen(PUERTO, () => console.log(`Servidor en http://localhost:${PUERTO}`));

import { Router } from 'express';
import { leer } from '../db';

export const contenido = Router();

contenido.get('/recursos', (_req, res) => res.json(leer('recursos')));
contenido.get('/proyectos', (_req, res) => res.json(leer('proyectos')));
contenido.get('/config', (_req, res) => res.json(leer('config')));

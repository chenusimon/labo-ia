import { useCallback, useEffect, useState } from 'react';
import type { Estado } from './types';

export function fmtFecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

export const ETIQUETA: Record<Estado, string> = {
  pendiente: 'Esperando aprobación',
  aprobado: 'Aprobado',
  rechazado: 'Rechazado',
};

export function useCarga<T>(pedir: () => Promise<T>) {
  const [datos, setDatos] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  const recargar = useCallback(() => {
    pedir()
      .then((d) => {
        setDatos(d);
        setError(null);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(recargar, [recargar]);
  return { datos, error, recargar };
}

import { Link } from 'react-router-dom';
import Banda from '../componentes/Banda';
import { api } from '../api';
import { ETIQUETA, fmtFecha, useCarga } from '../utils';
import type { Categoria, PedidoVista } from '../types';

function Columna({ titulo, items }: { titulo: string; items: PedidoVista[] }) {
  return (
    <section className="card col">
      <h2>{titulo}</h2>
      {items.length === 0 && <p className="small">No hay nada por acá.</p>}
      {items.map((p) => (
        <div key={p.id} className="item">
          <p>
            <strong>{p.recurso}</strong> · {fmtFecha(p.fecha)}
          </p>
          <p className="small">
            {p.horario} · {ETIQUETA[p.estado]}
          </p>
        </div>
      ))}
    </section>
  );
}

export default function Cuenta() {
  const { datos, error } = useCarga(api.misPedidos);
  const de = (c: Categoria) => datos?.filter((p) => p.categoria === c) ?? [];

  return (
    <>
      <Banda titulo="Mi cuenta" volver="/">
        <Link to="/pedir" className="btn btn-yel">
          Pedir un recurso
        </Link>
      </Banda>
      <div className="stack">
        {error && <p className="msg msg-error" role="alert">{error}</p>}
        <div className="grid-3">
          <Columna titulo="Historial" items={de('historial').reverse()} />
          <Columna titulo="Pendientes" items={de('pendiente')} />
          <Columna titulo="Próximos" items={de('proximo')} />
        </div>
      </div>
    </>
  );
}

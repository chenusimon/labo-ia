import { useState } from 'react';
import { Link } from 'react-router-dom';
import Banda from '../componentes/Banda';
import { api } from '../api';
import { fmtFecha, useCarga } from '../utils';
import type { PedidoVista } from '../types';

function Datos({ p }: { p: PedidoVista }) {
  return (
    <p>
      <strong>{p.recurso}</strong>
      <br />
      {p.alumno}
      <br />
      {fmtFecha(p.fecha)} · {p.horario}
      {p.motivo && (
        <>
          <br />
          <span className="small">{p.motivo}</span>
        </>
      )}
    </p>
  );
}

export default function Admin() {
  const { datos, error, recargar } = useCarga(api.adminPedidos);
  const [fallo, setFallo] = useState<string | null>(null);

  const pendientes = datos?.filter((p) => p.categoria === 'pendiente') ?? [];
  const proximos = datos?.filter((p) => p.categoria === 'proximo') ?? [];

  async function resolver(id: string, estado: 'aprobado' | 'rechazado') {
    setFallo(null);
    try {
      await api.resolverPedido(id, estado);
    } catch (e) {
      setFallo((e as Error).message);
    }
    recargar();
  }

  return (
    <>
      <Banda titulo="Administración" volver="/">
        <Link to="/admin/historial" className="btn btn-yel">
          Historial
        </Link>
      </Banda>
      <div className="stack">
        {(error || fallo) && <p className="msg msg-error" role="alert">{error ?? fallo}</p>}
        <div className="admin-cols">
          <section className="card col">
            <h2>Pendientes</h2>
            {datos && pendientes.length === 0 && <p className="small">No hay pedidos pendientes.</p>}
            {pendientes.map((p) => (
              <div key={p.id} className="item">
                <Datos p={p} />
                <div className="acciones">
                  <button type="button" className="btn btn-ok btn-sm" onClick={() => resolver(p.id, 'aprobado')}>
                    Aceptar
                  </button>
                  <button type="button" className="btn btn-bad btn-sm" onClick={() => resolver(p.id, 'rechazado')}>
                    Rechazar
                  </button>
                </div>
              </div>
            ))}
          </section>
          <section className="card col">
            <h2>Próximos</h2>
            {datos && proximos.length === 0 && <p className="small">No hay pedidos aprobados próximos.</p>}
            <div className="grid-items">
              {proximos.map((p) => (
                <div key={p.id} className="item">
                  <Datos p={p} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

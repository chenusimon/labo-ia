import { useState } from 'react';
import Banda from '../componentes/Banda';
import { api } from '../api';
import { ETIQUETA, fmtFecha, useCarga } from '../utils';

export default function AdminHistorial() {
  const { datos, error } = useCarga(api.adminPedidos);
  const { datos: recursos } = useCarga(api.recursos);

  const [recurso, setRecurso] = useState('');
  const [alumno, setAlumno] = useState('');
  const [estado, setEstado] = useState('');
  const [fecha, setFecha] = useState('');

  const items = (datos ?? [])
    .filter((p) => p.categoria === 'historial')
    .filter((p) => !recurso || p.recursoId === recurso)
    .filter((p) => !alumno || p.alumno.toLowerCase().includes(alumno.trim().toLowerCase()))
    .filter((p) => !estado || p.estado === estado)
    .filter((p) => !fecha || p.fecha === fecha)
    .reverse();

  return (
    <>
      <Banda titulo="Historial" volver="/admin" />
      <div className="stack">
        {error && <p className="msg msg-error" role="alert">{error}</p>}

        <section className="card filtros" aria-label="Filtros">
          <h2>Filtros</h2>
          <div className="filtros-campos">
            <label>
              Recurso
              <select value={recurso} onChange={(e) => setRecurso(e.target.value)}>
                <option value="">Todos</option>
                {recursos?.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Alumno
              <input value={alumno} onChange={(e) => setAlumno(e.target.value)} />
            </label>
            <label>
              Estado
              <select value={estado} onChange={(e) => setEstado(e.target.value)}>
                <option value="">Todos</option>
                <option value="aprobado">Aprobado</option>
                <option value="rechazado">Rechazado</option>
              </select>
            </label>
            <label>
              Fecha
              <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            </label>
          </div>
        </section>

        <section className="card col">
          {datos && items.length === 0 && <p className="small">No hay pedidos que coincidan.</p>}
          <div className="grid-items wide">
            {items.map((p) => (
              <div key={p.id} className="item">
                <p>
                  <strong>{p.recurso}</strong>
                  <br />
                  {p.alumno}
                  <br />
                  {fmtFecha(p.fecha)} · {p.horario}
                </p>
                <p className="small">{ETIQUETA[p.estado]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

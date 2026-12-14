import { Link } from 'react-router-dom';
import Banda from '../componentes/Banda';
import Imagen from '../componentes/Imagen';
import { api } from '../api';
import { useCarga } from '../utils';

export default function Tecnologias() {
  const { datos, error } = useCarga(api.recursos);
  const tecnologias = datos?.filter((r) => r.tipo === 'tecnologia');

  return (
    <>
      <Banda titulo="Tecnologías" />
      <div className="stack">
        {error && <p className="msg msg-error" role="alert">{error}</p>}
        {!datos && !error && <p className="msg">Cargando…</p>}
        <div className="grid-2">
          {tecnologias?.map((t) => (
            <article key={t.id} className="card tech">
              <div className="tech-media">
                <Imagen src={t.imagen} alt={t.nombre} etiqueta="Foto" />
              </div>
              <div className="tech-text">
                <h2>{t.nombre}</h2>
                <p className="small">{t.descripcion}</p>
                <Link to={`/pedir?recurso=${t.id}`} className="btn btn-navy btn-sm">
                  Pedir recurso
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

import Banda from '../componentes/Banda';
import Imagen from '../componentes/Imagen';
import { useCarga, } from '../utils';
import { api } from '../api';

export default function Proyectos() {
  const { datos, error } = useCarga(api.proyectos);

  return (
    <>
      <Banda titulo="Proyectos destacados" />
      <div className="stack">
        {error && <p className="msg msg-error" role="alert">{error}</p>}
        {!datos && !error && <p className="msg">Cargando…</p>}
        {datos?.map((p) => (
          <article key={p.id} className="card feature">
            <div className="feature-text">
              <h2>{p.titulo}</h2>
              <p>{p.descripcion}</p>
              <p className="mono small">Tecnologías: {p.tecnologias.join(', ')}</p>
            </div>
            <div className="feature-media wide">
              <Imagen src={p.imagen} alt={p.titulo} etiqueta="Foto del proyecto" />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

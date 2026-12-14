import { Link } from 'react-router-dom';
import Imagen from '../componentes/Imagen';

const TARJETAS = [
  { titulo: 'Proyectos', texto: 'Mirá lo que hicieron los alumnos de TIC usando los equipos del laboratorio.', boton: 'Ver proyectos destacados', a: '/proyectos', imagen: '/imagenes/inicio-tarjeta-proyectos.png' },
  { titulo: 'Recursos', texto: 'Robots, impresoras 3D y escáneres disponibles para tus proyectos. Mirá cómo son y pedí los que necesites.', boton: 'Ver tecnologías', a: '/tecnologias', imagen: '/imagenes/inicio-tarjeta-recursos.png' },
  { titulo: 'Contacto', texto: 'Visitá el laboratorio, sacate dudas o reservá tecnologías.', boton: 'Ir a contacto', a: '/contacto', imagen: '/imagenes/inicio-tarjeta-contacto.png' },
];

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="mono">&lt;Tecnología // Innovación // Creatividad/&gt;</p>
          <h1>Conocé el Laboratorio de IA</h1>
          <p className="hero-sub">
            Robots cuadrúpedos, humanoides, impresoras 3D y escáneres. Mirá lo que hay adentro y pedí lo que necesites para tu proyecto.
          </p>
          <div className="dots" aria-hidden="true">
            <span /> <span /> <span /> <span />
          </div>
        </div>
        <div className="hero-media">
          <Imagen src="/imagenes/inicio-foto-laboratorio.png" alt="El laboratorio de IA" etiqueta="Foto del laboratorio" />
        </div>
      </section>

      <div className="stack">
        {TARJETAS.map((t) => (
          <section key={t.titulo} className="card feature">
            <div className="feature-text">
              <h2>{t.titulo}</h2>
              <p>{t.texto}</p>
              <Link to={t.a} className="btn btn-navy">
                {t.boton}
              </Link>
            </div>
            <div className="feature-media">
              <Imagen src={t.imagen} etiqueta="Imagen" />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

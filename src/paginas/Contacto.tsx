import { Link } from 'react-router-dom';
import Banda from '../componentes/Banda';
import Imagen from '../componentes/Imagen';
import { api } from '../api';
import { useCarga } from '../utils';

export default function Contacto() {
  const { datos: config } = useCarga(api.config);

  return (
    <>
      <Banda titulo="Contacto" />
      <div className="stack">
        <section className="card feature">
          <div className="feature-text">
            <h2>Visitanos</h2>
            <p>Alumnos de cualquier orientación pueden anotarse para conocer el laboratorio. Necesitás iniciar sesión.</p>
            <Link to="/pedir?recurso=visita" className="btn btn-navy">
              Anotarme a una visita
            </Link>
          </div>
          <div className="feature-media">
            <Imagen src="/imagenes/contacto-visitanos.png" etiqueta="Imagen" />
          </div>
        </section>

        <section className="card faq">
          <h2>Preguntas frecuentes</h2>
          {config?.contacto.faq.map((f) => (
            <p key={f.pregunta}>
              <strong>{f.pregunta}</strong>
              <br />
              {f.respuesta}
            </p>
          ))}
          {config && (
            <p>
              ¿Más dudas? Escribinos a <strong>{config.contacto.mail}</strong>
            </p>
          )}
        </section>

        <section className="card feature">
          <div className="feature-text">
            <h2>Reservar tecnologías</h2>
            <p>Elegí el equipo que necesitás para tu proyecto y pedilo desde la sección de tecnologías.</p>
            <Link to="/tecnologias" className="btn btn-navy">
              Ver tecnologías
            </Link>
          </div>
          <div className="feature-media">
            <Imagen src="/imagenes/contacto-reservar-tecnologias.png" etiqueta="Imagen" />
          </div>
        </section>
      </div>
    </>
  );
}

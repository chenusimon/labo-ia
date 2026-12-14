import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useCarga } from '../utils';

export default function PedirRecurso() {
  const [params] = useSearchParams();
  const { datos: recursos, error: errorCarga } = useCarga(api.recursos);
  const { datos: config } = useCarga(api.config);

  const [elegido, setElegido] = useState(params.get('recurso') ?? '');
  const [fecha, setFecha] = useState('');
  const [horario, setHorario] = useState('');
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const recursoId = recursos?.some((r) => r.id === elegido) ? elegido : recursos?.[0]?.id ?? '';
  const horarioElegido = config?.horarios.includes(horario) ? horario : config?.horarios[0] ?? '';

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      await api.crearPedido({ recursoId, fecha, horario: horarioElegido, motivo });
      setEnviado(true);
      setFecha('');
      setMotivo('');
    } catch (err) {
      setError((err as Error).message);
      setEnviado(false);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="card card-top form" onSubmit={enviar}>
      <h1>Pedir un recurso</h1>
      <p>Tu pedido queda pendiente hasta que lo apruebe un administrador.</p>
      {errorCarga && <p className="msg msg-error" role="alert">{errorCarga}</p>}

      <label>
        Recurso
        <select value={recursoId} onChange={(e) => setElegido(e.target.value)}>
          {recursos?.map((r) => (
            <option key={r.id} value={r.id}>
              {r.nombre}
            </option>
          ))}
        </select>
      </label>
      <label>
        Fecha
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
      </label>
      <label>
        Horario
        <select value={horarioElegido} onChange={(e) => setHorario(e.target.value)}>
          {config?.horarios.map((h) => (
            <option key={h}>{h}</option>
          ))}
        </select>
      </label>
      <label>
        Para qué lo necesitás
        <textarea value={motivo} onChange={(e) => setMotivo(e.target.value)} maxLength={500} required />
      </label>

      {error && <p className="msg msg-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-mag" disabled={enviando || !recursoId}>
        {enviando ? 'Enviando…' : 'Enviar pedido'}
      </button>
      {enviado && (
        <p className="msg" role="status">
          Pedido enviado. Lo vas a ver en “Pendientes” de tu cuenta. <Link to="/cuenta">Ir a mi cuenta</Link>
        </p>
      )}
    </form>
  );
}

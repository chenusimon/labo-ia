

export interface Usuario {
  id: string;
  usuario: string;
  nombre: string;
  rol: 'admin' | 'alumno';
}

export interface Recurso {
  id: string;
  nombre: string;
  tipo: 'tecnologia' | 'visita';
  descripcion: string;
  imagen?: string;
}

export interface Proyecto {
  id: string;
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  imagen?: string;
}

export type Estado = 'pendiente' | 'aprobado' | 'rechazado';
/** pendiente: espera respuesta · proximo: aprobado de hoy en adelante · historial: el resto */
export type Categoria = 'pendiente' | 'proximo' | 'historial';

export interface Pedido {
  id: string;
  recursoId: string;
  usuarioId: string;
  fecha: string; // AAAA-MM-DD
  horario: string;
  motivo: string;
  estado: Estado;
}

export interface PedidoVista extends Pedido {
  recurso: string; // nombre del recurso
  alumno: string; // nombre del alumno
  categoria: Categoria;
}

export interface Config {
  horarios: string[];
  contacto: {
    mail: string;
    faq: { pregunta: string; respuesta: string }[];
  };
}

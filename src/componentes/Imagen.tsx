import { useState } from 'react';

export default function Imagen({ src, alt = '', etiqueta }: { src?: string; alt?: string; etiqueta: string }) {
  const [fallo, setFallo] = useState(false);
  return (
    <div className="media">
      {src && !fallo ? <img src={src} alt={alt} onError={() => setFallo(true)} /> : <span>{etiqueta}</span>}
    </div>
  );
}

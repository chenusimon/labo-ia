import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function Banda({ titulo, volver, children }: { titulo: string; volver?: string; children?: ReactNode }) {
  return (
    <div className="band">
      <div className="band-left">
        {volver && (
          <Link to={volver} className="back" aria-label="Volver">
            ‹
          </Link>
        )}
        <h1>{titulo}</h1>
      </div>
      {children}
    </div>
  );
}

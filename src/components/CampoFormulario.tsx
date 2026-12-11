import type { ReactNode } from 'react';

interface CampoFormularioProps {
  id: string;
  rotulo: string;
  erro?: string;
  dica?: string;
  obrigatorio?: boolean;
  className?: string;
  children: ReactNode;
}

export function CampoFormulario({
  id,
  rotulo,
  erro,
  dica,
  obrigatorio = true,
  className = '',
  children,
}: CampoFormularioProps) {
  return (
    <div className={`campo ${erro ? 'campo--invalido' : ''} ${className}`.trim()}>
      <label htmlFor={id}>
        {rotulo}
        {obrigatorio && (
          <span className="campo__obrigatorio" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {dica && !erro && <small className="campo__dica">{dica}</small>}
      {erro && (
        <small id={`${id}-erro`} className="campo__erro" role="alert">
          {erro}
        </small>
      )}
    </div>
  );
}

import type { ReactNode } from 'react';

interface EstadoVazioProps {
  titulo: string;
  mensagem?: string;
  acao?: ReactNode;
}

export function EstadoVazio({ titulo, mensagem, acao }: EstadoVazioProps) {
  return (
    <div className="estado-vazio">
      <h2>{titulo}</h2>
      {mensagem && <p>{mensagem}</p>}
      {acao}
    </div>
  );
}

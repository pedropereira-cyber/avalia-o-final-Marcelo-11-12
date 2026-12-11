import type { ReactNode } from 'react';

interface CabecalhoPaginaProps {
  titulo: string;
  subtitulo?: string;
  acoes?: ReactNode;
}

export function CabecalhoPagina({ titulo, subtitulo, acoes }: CabecalhoPaginaProps) {
  return (
    <div className="cabecalho-pagina">
      <div>
        <h1>{titulo}</h1>
        {subtitulo && <p className="cabecalho-pagina__subtitulo">{subtitulo}</p>}
      </div>
      {acoes && <div className="cabecalho-pagina__acoes">{acoes}</div>}
    </div>
  );
}

interface CarregandoProps {
  mensagem?: string;
}

export function Carregando({ mensagem = 'Carregando...' }: CarregandoProps) {
  return (
    <div className="carregando" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{mensagem}</span>
    </div>
  );
}

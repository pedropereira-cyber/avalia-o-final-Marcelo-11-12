import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
  aberto: boolean;
  titulo: string;
  mensagem: string;
  textoConfirmar?: string;
  processando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  processando = false,
  onConfirmar,
  onCancelar,
}: ConfirmDialogProps) {
  const botaoCancelarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    botaoCancelarRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !processando) onCancelar();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [aberto, processando, onCancelar]);

  if (!aberto) return null;

  return (
    <div className="modal-fundo" onClick={() => !processando && onCancelar()}>
      <div
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        aria-describedby="modal-mensagem"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-titulo">{titulo}</h2>
        <p id="modal-mensagem">{mensagem}</p>
        <div className="modal__acoes">
          <button
            ref={botaoCancelarRef}
            type="button"
            className="botao botao--secundario"
            onClick={onCancelar}
            disabled={processando}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="botao botao--perigo"
            onClick={onConfirmar}
            disabled={processando}
          >
            {processando ? 'Processando...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}

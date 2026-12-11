import type { Notificacao } from '../types/notificacao';

interface ToastContainerProps {
  notificacoes: Notificacao[];
  onFechar: (id: number) => void;
}

export function ToastContainer({ notificacoes, onFechar }: ToastContainerProps) {
  return (
    <div className="toast-container" aria-live="polite" aria-atomic="false">
      {notificacoes.map((n) => (
        <div
          key={n.id}
          className={`toast toast--${n.tipo}`}
          role={n.tipo === 'erro' ? 'alert' : 'status'}
        >
          <span>{n.mensagem}</span>
          <button
            type="button"
            className="toast__fechar"
            onClick={() => onFechar(n.id)}
            aria-label="Fechar notificação"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

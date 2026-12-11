import { createContext, useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { ToastContainer } from '../components/ToastContainer';
import type { Notificacao, TipoNotificacao } from '../types/notificacao';

const DURACAO_MS = 4000;

export interface NotificacaoContextValue {
  notificar: (tipo: TipoNotificacao, mensagem: string) => void;
}

export const NotificacaoContext = createContext<NotificacaoContextValue | null>(null);

interface NotificacaoProviderProps {
  children: ReactNode;
}

export function NotificacaoProvider({ children }: NotificacaoProviderProps) {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const proximoId = useRef(1);

  const remover = useCallback((id: number) => {
    setNotificacoes((atuais) => atuais.filter((n) => n.id !== id));
  }, []);

  const notificar = useCallback(
    (tipo: TipoNotificacao, mensagem: string) => {
      const id = proximoId.current++;
      setNotificacoes((atuais) => [...atuais, { id, tipo, mensagem }]);
      window.setTimeout(() => remover(id), DURACAO_MS);
    },
    [remover],
  );

  const value = useMemo(() => ({ notificar }), [notificar]);

  return (
    <NotificacaoContext.Provider value={value}>
      {children}
      <ToastContainer notificacoes={notificacoes} onFechar={remover} />
    </NotificacaoContext.Provider>
  );
}

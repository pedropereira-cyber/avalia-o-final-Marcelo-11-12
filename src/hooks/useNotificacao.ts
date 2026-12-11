import { useContext } from 'react';
import { NotificacaoContext, type NotificacaoContextValue } from '../context/NotificacaoContext';

export function useNotificacao(): NotificacaoContextValue {
  const contexto = useContext(NotificacaoContext);
  if (!contexto) {
    throw new Error('useNotificacao deve ser utilizado dentro de <NotificacaoProvider>.');
  }
  return contexto;
}

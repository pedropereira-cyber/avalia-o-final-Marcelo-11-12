import { useEffect, useState } from 'react';
import { ApiError, isAbortError, obterMensagemErro } from '../services/api';
import { produtoService } from '../services/produtoService';
import type { Produto } from '../types/produto';

interface UseProdutoResultado {
  produto: Produto | null;
  carregando: boolean;
  erro: string | null;
  naoEncontrado: boolean;
}

export function useProduto(id: string | undefined): UseProdutoResultado {
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    if (!id) {
      setNaoEncontrado(true);
      setCarregando(false);
      return;
    }

    const controller = new AbortController();

    async function carregar(idProduto: string) {
      setCarregando(true);
      setErro(null);
      setNaoEncontrado(false);
      try {
        const dados = await produtoService.buscarPorId(idProduto, controller.signal);
        setProduto(dados);
      } catch (error) {
        if (isAbortError(error)) return;
        if (error instanceof ApiError && error.status === 404) {
          setNaoEncontrado(true);
        } else {
          setErro(obterMensagemErro(error));
        }
      } finally {
        if (!controller.signal.aborted) setCarregando(false);
      }
    }

    carregar(id);
    return () => controller.abort();
  }, [id]);

  return { produto, carregando, erro, naoEncontrado };
}

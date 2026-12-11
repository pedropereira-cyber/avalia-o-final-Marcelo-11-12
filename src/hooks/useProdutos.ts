import { useCallback, useEffect, useState } from 'react';
import { isAbortError, obterMensagemErro } from '../services/api';
import { produtoService } from '../services/produtoService';
import type { Produto } from '../types/produto';

interface UseProdutosResultado {
  produtos: Produto[];
  carregando: boolean;
  erro: string | null;
  recarregar: () => void;
  excluirProduto: (id: string) => Promise<void>;
}

export function useProdutos(): UseProdutosResultado {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const dados = await produtoService.listar(controller.signal);
        setProdutos(dados);
      } catch (error) {
        if (isAbortError(error)) return;
        setErro(obterMensagemErro(error));
      } finally {
        if (!controller.signal.aborted) setCarregando(false);
      }
    }

    carregar();
    return () => controller.abort();
  }, [versao]);

  const recarregar = useCallback(() => setVersao((v) => v + 1), []);

  const excluirProduto = useCallback(async (id: string) => {
    await produtoService.excluir(id);
    setProdutos((atuais) => atuais.filter((produto) => produto.id !== id));
  }, []);

  return { produtos, carregando, erro, recarregar, excluirProduto };
}

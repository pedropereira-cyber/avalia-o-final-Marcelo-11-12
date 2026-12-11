import { useMemo, useState } from 'react';
import type { Produto } from '../types/produto';

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function useFiltroProdutos(produtos: Produto[]) {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');

  const categorias = useMemo(
    () => [...new Set(produtos.map((p) => p.categoria))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [produtos],
  );

  const produtosFiltrados = useMemo(() => {
    const termo = normalizar(busca);
    return produtos.filter((produto) => {
      const atendeBusca = !termo || normalizar(produto.nome).includes(termo);
      const atendeCategoria = !categoria || produto.categoria === categoria;
      return atendeBusca && atendeCategoria;
    });
  }, [produtos, busca, categoria]);

  const filtrosAtivos = busca.trim() !== '' || categoria !== '';

  function limparFiltros() {
    setBusca('');
    setCategoria('');
  }

  return {
    busca,
    setBusca,
    categoria,
    setCategoria,
    categorias,
    produtosFiltrados,
    filtrosAtivos,
    limparFiltros,
  };
}

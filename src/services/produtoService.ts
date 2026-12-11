import type { Produto, ProdutoPayload } from '../types/produto';
import { request } from './api';

const RECURSO = '/produtos';

function normalizarSku(sku: string): string {
  return sku.trim().toUpperCase();
}

export const produtoService = {
  listar(signal?: AbortSignal): Promise<Produto[]> {
    return request<Produto[]>(RECURSO, { signal });
  },

  buscarPorId(id: string, signal?: AbortSignal): Promise<Produto> {
    return request<Produto>(`${RECURSO}/${encodeURIComponent(id)}`, { signal });
  },

  criar(dados: ProdutoPayload): Promise<Produto> {
    return request<Produto>(RECURSO, {
      method: 'POST',
      body: JSON.stringify(dados),
    });
  },

  atualizar(id: string, dados: ProdutoPayload): Promise<Produto> {
    return request<Produto>(`${RECURSO}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify({ ...dados, id }),
    });
  },

  excluir(id: string): Promise<void> {
    return request<void>(`${RECURSO}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  async skuDisponivel(sku: string, idIgnorado?: string): Promise<boolean> {
    const skuNormalizado = normalizarSku(sku);
    const encontrados = await request<Produto[]>(
      `${RECURSO}?sku=${encodeURIComponent(skuNormalizado)}`,
    );
    return !encontrados.some(
      (produto) => normalizarSku(produto.sku) === skuNormalizado && produto.id !== idIgnorado,
    );
  },
};

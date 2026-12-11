export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  quantidade: number;
  sku: string;
  dataCadastro: string;
}

export type ProdutoPayload = Omit<Produto, 'id'>;

export type ProdutoDados = Omit<Produto, 'id' | 'dataCadastro'>;

export interface ProdutoFormValues {
  nome: string;
  descricao: string;
  categoria: string;
  preco: string;
  quantidade: string;
  sku: string;
}

export type CampoProdutoForm = keyof ProdutoFormValues;

export type ProdutoFormErrors = Partial<Record<CampoProdutoForm, string>>;

export interface IndicadoresEstoque {
  totalProdutos: number;
  totalUnidades: number;
  produtosEstoqueBaixo: number;
}

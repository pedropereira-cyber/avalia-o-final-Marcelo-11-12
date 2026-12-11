import { LIMITE_ESTOQUE_BAIXO } from '../constants/estoque';
import type {
  IndicadoresEstoque,
  Produto,
  ProdutoDados,
  ProdutoFormErrors,
  ProdutoFormValues,
} from '../types/produto';

export const VALORES_INICIAIS_FORM: ProdutoFormValues = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  quantidade: '',
  sku: '',
};

function paraNumero(valor: string): number {
  return Number(valor.trim().replace(',', '.'));
}

export function validarProduto(valores: ProdutoFormValues): ProdutoFormErrors {
  const erros: ProdutoFormErrors = {};

  const nome = valores.nome.trim();
  if (!nome) erros.nome = 'Informe o nome do produto.';
  else if (nome.length < 3) erros.nome = 'O nome deve ter pelo menos 3 caracteres.';

  const descricao = valores.descricao.trim();
  if (!descricao) erros.descricao = 'Informe a descrição do produto.';
  else if (descricao.length < 10)
    erros.descricao = 'A descrição deve ter pelo menos 10 caracteres.';

  if (!valores.categoria.trim()) erros.categoria = 'Selecione uma categoria.';

  if (!valores.preco.trim()) {
    erros.preco = 'Informe o preço.';
  } else {
    const preco = paraNumero(valores.preco);
    if (Number.isNaN(preco)) erros.preco = 'Informe um preço válido.';
    else if (preco <= 0) erros.preco = 'O preço deve ser maior que zero.';
  }

  if (!valores.quantidade.trim()) {
    erros.quantidade = 'Informe a quantidade.';
  } else {
    const quantidade = paraNumero(valores.quantidade);
    if (!Number.isInteger(quantidade)) erros.quantidade = 'A quantidade deve ser um número inteiro.';
    else if (quantidade < 0) erros.quantidade = 'A quantidade não pode ser negativa.';
  }

  if (!valores.sku.trim()) erros.sku = 'Informe o código SKU.';

  return erros;
}

export function possuiErros(erros: ProdutoFormErrors): boolean {
  return Object.values(erros).some(Boolean);
}

export function formParaDados(valores: ProdutoFormValues): ProdutoDados {
  return {
    nome: valores.nome.trim(),
    descricao: valores.descricao.trim(),
    categoria: valores.categoria.trim(),
    preco: Math.round(paraNumero(valores.preco) * 100) / 100,
    quantidade: paraNumero(valores.quantidade),
    sku: valores.sku.trim().toUpperCase(),
  };
}

export function produtoParaForm(produto: Produto): ProdutoFormValues {
  return {
    nome: produto.nome,
    descricao: produto.descricao,
    categoria: produto.categoria,
    preco: String(produto.preco),
    quantidade: String(produto.quantidade),
    sku: produto.sku,
  };
}

export function estoqueBaixo(produto: Pick<Produto, 'quantidade'>): boolean {
  return produto.quantidade < LIMITE_ESTOQUE_BAIXO;
}

export function calcularIndicadores(produtos: Produto[]): IndicadoresEstoque {
  return {
    totalProdutos: produtos.length,
    totalUnidades: produtos.reduce((soma, produto) => soma + produto.quantidade, 0),
    produtosEstoqueBaixo: produtos.filter(estoqueBaixo).length,
  };
}

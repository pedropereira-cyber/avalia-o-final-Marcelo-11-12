import { Link } from 'react-router-dom';
import type { Produto } from '../types/produto';
import { formatarMoeda } from '../utils/formatadores';
import { BadgeEstoque } from './BadgeEstoque';

interface TabelaProdutosProps {
  produtos: Produto[];
  onExcluir: (produto: Produto) => void;
}

export function TabelaProdutos({ produtos, onExcluir }: TabelaProdutosProps) {
  return (
    <div className="tabela-wrapper">
      <table className="tabela">
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Categoria</th>
            <th scope="col">Preço</th>
            <th scope="col">Estoque</th>
            <th scope="col">SKU</th>
            <th scope="col" className="tabela__acoes-titulo">
              Ações
            </th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td data-label="Nome" className="tabela__nome">
                {produto.nome}
              </td>
              <td data-label="Categoria">{produto.categoria}</td>
              <td data-label="Preço">{formatarMoeda(produto.preco)}</td>
              <td data-label="Estoque">
                <BadgeEstoque quantidade={produto.quantidade} />
              </td>
              <td data-label="SKU">
                <code>{produto.sku}</code>
              </td>
              <td className="tabela__acoes">
                <div className="tabela__botoes">
                  <Link
                    to={`/produtos/${produto.id}`}
                    className="botao botao--pequeno botao--secundario"
                    aria-label={`Visualizar ${produto.nome}`}
                  >
                    Visualizar
                  </Link>
                  <Link
                    to={`/produtos/${produto.id}/editar`}
                    className="botao botao--pequeno botao--secundario"
                    aria-label={`Editar ${produto.nome}`}
                  >
                    Editar
                  </Link>
                  <button
                    type="button"
                    className="botao botao--pequeno botao--perigo"
                    onClick={() => onExcluir(produto)}
                    aria-label={`Excluir ${produto.nome}`}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

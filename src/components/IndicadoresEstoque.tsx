import { useMemo } from 'react';
import { LIMITE_ESTOQUE_BAIXO } from '../constants/estoque';
import type { Produto } from '../types/produto';
import { formatarNumero } from '../utils/formatadores';
import { calcularIndicadores } from '../utils/produto';

interface IndicadoresEstoqueProps {
  produtos: Produto[];
}

export function IndicadoresEstoque({ produtos }: IndicadoresEstoqueProps) {
  const indicadores = useMemo(() => calcularIndicadores(produtos), [produtos]);

  const cartoes = [
    { rotulo: 'Produtos cadastrados', valor: indicadores.totalProdutos, destaque: false },
    { rotulo: 'Unidades em estoque', valor: indicadores.totalUnidades, destaque: false },
    {
      rotulo: `Estoque baixo (< ${LIMITE_ESTOQUE_BAIXO} un.)`,
      valor: indicadores.produtosEstoqueBaixo,
      destaque: indicadores.produtosEstoqueBaixo > 0,
    },
  ];

  return (
    <section className="indicadores" aria-label="Indicadores de estoque">
      {cartoes.map((cartao) => (
        <article
          key={cartao.rotulo}
          className={`indicador${cartao.destaque ? ' indicador--alerta' : ''}`}
        >
          <span className="indicador__rotulo">{cartao.rotulo}</span>
          <strong className="indicador__valor">{formatarNumero(cartao.valor)}</strong>
        </article>
      ))}
    </section>
  );
}

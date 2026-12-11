import { estoqueBaixo } from '../utils/produto';
import { formatarNumero } from '../utils/formatadores';

interface BadgeEstoqueProps {
  quantidade: number;
}

export function BadgeEstoque({ quantidade }: BadgeEstoqueProps) {
  const baixo = estoqueBaixo({ quantidade });
  return (
    <span
      className={`badge ${baixo ? 'badge--alerta' : 'badge--ok'}`}
      title={baixo ? 'Estoque baixo' : undefined}
    >
      {formatarNumero(quantidade)} un.
    </span>
  );
}

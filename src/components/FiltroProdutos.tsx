interface FiltroProdutosProps {
  busca: string;
  categoria: string;
  categorias: string[];
  onBuscaChange: (valor: string) => void;
  onCategoriaChange: (valor: string) => void;
  onLimpar: () => void;
  filtrosAtivos: boolean;
}

export function FiltroProdutos({
  busca,
  categoria,
  categorias,
  onBuscaChange,
  onCategoriaChange,
  onLimpar,
  filtrosAtivos,
}: FiltroProdutosProps) {
  return (
    <div className="filtros" role="search">
      <div className="campo">
        <label htmlFor="busca">Buscar por nome</label>
        <input
          id="busca"
          type="search"
          placeholder="Ex.: pastilha de freio"
          value={busca}
          onChange={(e) => onBuscaChange(e.target.value)}
        />
      </div>
      <div className="campo">
        <label htmlFor="filtro-categoria">Categoria</label>
        <select
          id="filtro-categoria"
          value={categoria}
          onChange={(e) => onCategoriaChange(e.target.value)}
        >
          <option value="">Todas</option>
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        className="botao botao--secundario filtros__limpar"
        onClick={onLimpar}
        disabled={!filtrosAtivos}
      >
        Limpar filtros
      </button>
    </div>
  );
}

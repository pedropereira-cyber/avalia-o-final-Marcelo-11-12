import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { CabecalhoPagina } from '../components/CabecalhoPagina';
import { Carregando } from '../components/Carregando';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EstadoVazio } from '../components/EstadoVazio';
import { FiltroProdutos } from '../components/FiltroProdutos';
import { IndicadoresEstoque } from '../components/IndicadoresEstoque';
import { MensagemErro } from '../components/MensagemErro';
import { TabelaProdutos } from '../components/TabelaProdutos';
import { useFiltroProdutos } from '../hooks/useFiltroProdutos';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProdutos } from '../hooks/useProdutos';
import { obterMensagemErro } from '../services/api';
import type { Produto } from '../types/produto';

export function ListaProdutosPage() {
  const { produtos, carregando, erro, recarregar, excluirProduto } = useProdutos();
  const filtro = useFiltroProdutos(produtos);
  const { notificar } = useNotificacao();

  const [produtoParaExcluir, setProdutoParaExcluir] = useState<Produto | null>(null);
  const [excluindo, setExcluindo] = useState(false);

  const cancelarExclusao = useCallback(() => setProdutoParaExcluir(null), []);

  async function confirmarExclusao() {
    if (!produtoParaExcluir || excluindo) return;
    setExcluindo(true);
    try {
      await excluirProduto(produtoParaExcluir.id);
      notificar('sucesso', `Produto "${produtoParaExcluir.nome}" excluído com sucesso.`);
      setProdutoParaExcluir(null);
    } catch (error) {
      notificar('erro', obterMensagemErro(error));
    } finally {
      setExcluindo(false);
    }
  }

  const botaoNovo = (
    <Link to="/produtos/novo" className="botao botao--primario">
      + Novo produto
    </Link>
  );

  function renderizarConteudo() {
    if (carregando) return <Carregando mensagem="Carregando produtos..." />;
    if (erro) return <MensagemErro mensagem={erro} onTentarNovamente={recarregar} />;

    if (produtos.length === 0) {
      return (
        <EstadoVazio
          titulo="Nenhum produto cadastrado"
          mensagem="Comece cadastrando o primeiro produto do estoque."
          acao={botaoNovo}
        />
      );
    }

    return (
      <>
        <IndicadoresEstoque produtos={produtos} />
        <FiltroProdutos
          busca={filtro.busca}
          categoria={filtro.categoria}
          categorias={filtro.categorias}
          onBuscaChange={filtro.setBusca}
          onCategoriaChange={filtro.setCategoria}
          onLimpar={filtro.limparFiltros}
          filtrosAtivos={filtro.filtrosAtivos}
        />
        {filtro.produtosFiltrados.length === 0 ? (
          <EstadoVazio
            titulo="Nenhum produto encontrado"
            mensagem="Nenhum produto atende aos critérios de busca informados."
            acao={
              <button type="button" className="botao botao--secundario" onClick={filtro.limparFiltros}>
                Limpar filtros
              </button>
            }
          />
        ) : (
          <>
            <p className="contagem" aria-live="polite">
              Exibindo {filtro.produtosFiltrados.length} de {produtos.length} produto(s)
            </p>
            <TabelaProdutos produtos={filtro.produtosFiltrados} onExcluir={setProdutoParaExcluir} />
          </>
        )}
      </>
    );
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Produtos"
        subtitulo="Consulte e cadastre as peças do estoque."
        acoes={botaoNovo}
      />
      {renderizarConteudo()}
      <ConfirmDialog
        aberto={produtoParaExcluir !== null}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${produtoParaExcluir?.nome ?? ''}"? Esta ação não poderá ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={cancelarExclusao}
      />
    </>
  );
}

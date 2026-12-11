import { useCallback, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BadgeEstoque } from '../components/BadgeEstoque';
import { CabecalhoPagina } from '../components/CabecalhoPagina';
import { Carregando } from '../components/Carregando';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { MensagemErro } from '../components/MensagemErro';
import { RegistroNaoEncontrado } from '../components/RegistroNaoEncontrado';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProduto } from '../hooks/useProduto';
import { obterMensagemErro } from '../services/api';
import { produtoService } from '../services/produtoService';
import { formatarData, formatarMoeda } from '../utils/formatadores';
import { estoqueBaixo } from '../utils/produto';

export function DetalhesProdutoPage() {
  const { id } = useParams<{ id: string }>();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const navigate = useNavigate();
  const { notificar } = useNotificacao();

  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const cancelar = useCallback(() => setConfirmando(false), []);

  if (carregando) return <Carregando mensagem="Carregando produto..." />;
  if (naoEncontrado) return <RegistroNaoEncontrado />;
  if (erro || !produto) return <MensagemErro mensagem={erro ?? 'Não foi possível carregar o produto.'} />;

  const produtoAtual = produto;

  async function excluir() {
    if (excluindo) return;
    setExcluindo(true);
    try {
      await produtoService.excluir(produtoAtual.id);
      notificar('sucesso', `Produto "${produtoAtual.nome}" excluído com sucesso.`);
      navigate('/produtos');
    } catch (error) {
      notificar('erro', obterMensagemErro(error));
      setExcluindo(false);
      setConfirmando(false);
    }
  }

  const detalhes: { rotulo: string; valor: ReactNode }[] = [
    { rotulo: 'Identificador', valor: <code>{produtoAtual.id}</code> },
    { rotulo: 'Código SKU', valor: <code>{produtoAtual.sku}</code> },
    { rotulo: 'Categoria', valor: produtoAtual.categoria },
    { rotulo: 'Preço', valor: formatarMoeda(produtoAtual.preco) },
    { rotulo: 'Quantidade em estoque', valor: <BadgeEstoque quantidade={produtoAtual.quantidade} /> },
    { rotulo: 'Data de cadastro', valor: formatarData(produtoAtual.dataCadastro) },
  ];

  return (
    <>
      <CabecalhoPagina
        titulo={produtoAtual.nome}
        subtitulo="Detalhes do produto"
        acoes={
          <>
            <Link to="/produtos" className="botao botao--secundario">
              Voltar
            </Link>
            <Link to={`/produtos/${produtoAtual.id}/editar`} className="botao botao--primario">
              Editar
            </Link>
            <button type="button" className="botao botao--perigo" onClick={() => setConfirmando(true)}>
              Excluir
            </button>
          </>
        }
      />

      {estoqueBaixo(produtoAtual) && (
        <div className="alerta alerta--aviso" role="status">
          Atenção: este produto está com estoque baixo.
        </div>
      )}

      <article className="cartao detalhes">
        <section className="detalhes__descricao">
          <h2>Descrição</h2>
          <p>{produtoAtual.descricao}</p>
        </section>
        <dl className="detalhes__lista">
          {detalhes.map((item) => (
            <div key={item.rotulo} className="detalhes__item">
              <dt>{item.rotulo}</dt>
              <dd>{item.valor}</dd>
            </div>
          ))}
        </dl>
      </article>

      <ConfirmDialog
        aberto={confirmando}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${produtoAtual.nome}"? Esta ação não poderá ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={excluir}
        onCancelar={cancelar}
      />
    </>
  );
}

import { useNavigate, useParams } from 'react-router-dom';
import { CabecalhoPagina } from '../components/CabecalhoPagina';
import { Carregando } from '../components/Carregando';
import { MensagemErro } from '../components/MensagemErro';
import { ProdutoForm } from '../components/ProdutoForm';
import { RegistroNaoEncontrado } from '../components/RegistroNaoEncontrado';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProduto } from '../hooks/useProduto';
import { produtoService } from '../services/produtoService';
import type { ProdutoDados } from '../types/produto';
import { produtoParaForm } from '../utils/produto';

export function EdicaoProdutoPage() {
  const { id } = useParams<{ id: string }>();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const navigate = useNavigate();
  const { notificar } = useNotificacao();

  if (carregando) return <Carregando mensagem="Carregando produto..." />;
  if (naoEncontrado) return <RegistroNaoEncontrado />;
  if (erro || !produto) return <MensagemErro mensagem={erro ?? 'Não foi possível carregar o produto.'} />;

  const produtoAtual = produto;

  async function salvar(dados: ProdutoDados) {
    const atualizado = await produtoService.atualizar(produtoAtual.id, {
      ...dados,
      dataCadastro: produtoAtual.dataCadastro,
    });
    notificar('sucesso', `Produto "${atualizado.nome}" atualizado com sucesso.`);
    navigate(`/produtos/${produtoAtual.id}`);
  }

  return (
    <>
      <CabecalhoPagina titulo="Editar produto" subtitulo={produtoAtual.nome} />
      <ProdutoForm
        key={produtoAtual.id}
        valoresIniciais={produtoParaForm(produtoAtual)}
        idProduto={produtoAtual.id}
        textoBotao="Salvar alterações"
        onSubmit={salvar}
      />
    </>
  );
}

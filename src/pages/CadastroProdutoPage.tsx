import { useNavigate } from 'react-router-dom';
import { CabecalhoPagina } from '../components/CabecalhoPagina';
import { ProdutoForm } from '../components/ProdutoForm';
import { useNotificacao } from '../hooks/useNotificacao';
import { produtoService } from '../services/produtoService';
import type { ProdutoDados } from '../types/produto';
import { dataAtualIso } from '../utils/formatadores';
import { VALORES_INICIAIS_FORM } from '../utils/produto';

export function CadastroProdutoPage() {
  const navigate = useNavigate();
  const { notificar } = useNotificacao();

  async function cadastrar(dados: ProdutoDados) {
    const criado = await produtoService.criar({ ...dados, dataCadastro: dataAtualIso() });
    notificar('sucesso', `Produto "${criado.nome}" cadastrado com sucesso.`);
    navigate('/produtos');
  }

  return (
    <>
      <CabecalhoPagina titulo="Novo produto" subtitulo="Preencha os dados do produto." />
      <ProdutoForm
        valoresIniciais={VALORES_INICIAIS_FORM}
        textoBotao="Cadastrar produto"
        onSubmit={cadastrar}
      />
    </>
  );
}

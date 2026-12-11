import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { obterMensagemErro } from '../services/api';
import { produtoService } from '../services/produtoService';
import type {
  CampoProdutoForm,
  ProdutoDados,
  ProdutoFormErrors,
  ProdutoFormValues,
} from '../types/produto';
import { formParaDados, possuiErros, validarProduto } from '../utils/produto';

type CampoEvent = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

interface UseProdutoFormOpcoes {
  valoresIniciais: ProdutoFormValues;
  idProduto?: string;
  onSubmit: (dados: ProdutoDados) => Promise<void>;
}

const TODOS_TOCADOS: Record<CampoProdutoForm, boolean> = {
  nome: true,
  descricao: true,
  categoria: true,
  preco: true,
  quantidade: true,
  sku: true,
};

export function useProdutoForm({ valoresIniciais, idProduto, onSubmit }: UseProdutoFormOpcoes) {
  const [valores, setValores] = useState<ProdutoFormValues>(valoresIniciais);
  const [erros, setErros] = useState<ProdutoFormErrors>({});
  const [tocados, setTocados] = useState<Partial<Record<CampoProdutoForm, boolean>>>({});
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);
  const enviandoRef = useRef(false);

  function atualizarErroCampo(campo: CampoProdutoForm, novosValores: ProdutoFormValues) {
    setErros((atuais) => ({ ...atuais, [campo]: validarProduto(novosValores)[campo] }));
  }

  function handleChange(event: ChangeEvent<CampoEvent>) {
    const campo = event.target.name as CampoProdutoForm;
    const novosValores = { ...valores, [campo]: event.target.value };
    setValores(novosValores);
    if (tocados[campo]) atualizarErroCampo(campo, novosValores);
  }

  function handleBlur(event: FocusEvent<CampoEvent>) {
    const campo = event.target.name as CampoProdutoForm;
    setTocados((atuais) => ({ ...atuais, [campo]: true }));
    atualizarErroCampo(campo, valores);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviandoRef.current) return;

    const errosValidacao = validarProduto(valores);
    setTocados(TODOS_TOCADOS);
    setErros(errosValidacao);
    setErroEnvio(null);
    if (possuiErros(errosValidacao)) return;

    enviandoRef.current = true;
    setEnviando(true);
    try {
      const dados = formParaDados(valores);
      const disponivel = await produtoService.skuDisponivel(dados.sku, idProduto);
      if (!disponivel) {
        setErros((atuais) => ({ ...atuais, sku: 'Já existe um produto cadastrado com este SKU.' }));
        return;
      }
      await onSubmit(dados);
    } catch (error) {
      setErroEnvio(obterMensagemErro(error));
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  }

  return { valores, erros, enviando, erroEnvio, handleChange, handleBlur, handleSubmit };
}

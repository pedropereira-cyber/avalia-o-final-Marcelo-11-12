import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIAS_PADRAO } from '../constants/estoque';
import { useProdutoForm } from '../hooks/useProdutoForm';
import type { CampoProdutoForm, ProdutoDados, ProdutoFormValues } from '../types/produto';
import { CampoFormulario } from './CampoFormulario';
import { MensagemErro } from './MensagemErro';

interface ProdutoFormProps {
  valoresIniciais: ProdutoFormValues;
  idProduto?: string;
  textoBotao: string;
  onSubmit: (dados: ProdutoDados) => Promise<void>;
}

export function ProdutoForm({ valoresIniciais, idProduto, textoBotao, onSubmit }: ProdutoFormProps) {
  const { valores, erros, enviando, erroEnvio, handleChange, handleBlur, handleSubmit } =
    useProdutoForm({ valoresIniciais, idProduto, onSubmit });

  const categorias = useMemo(() => {
    const atual = valoresIniciais.categoria;
    return atual && !CATEGORIAS_PADRAO.includes(atual)
      ? [...CATEGORIAS_PADRAO, atual]
      : CATEGORIAS_PADRAO;
  }, [valoresIniciais.categoria]);

  const atributosAcessibilidade = (campo: CampoProdutoForm) => ({
    'aria-invalid': Boolean(erros[campo]),
    'aria-describedby': erros[campo] ? `${campo}-erro` : undefined,
  });

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {erroEnvio && <MensagemErro mensagem={erroEnvio} />}

      <fieldset className="formulario__grade" disabled={enviando}>
        <CampoFormulario id="nome" rotulo="Nome" erro={erros.nome} className="campo--largo">
          <input
            id="nome"
            name="nome"
            type="text"
            value={valores.nome}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={120}
            autoComplete="off"
            {...atributosAcessibilidade('nome')}
          />
        </CampoFormulario>

        <CampoFormulario
          id="descricao"
          rotulo="Descrição"
          erro={erros.descricao}
          dica="Mínimo de 10 caracteres."
          className="campo--largo"
        >
          <textarea
            id="descricao"
            name="descricao"
            rows={4}
            value={valores.descricao}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={500}
            {...atributosAcessibilidade('descricao')}
          />
        </CampoFormulario>

        <CampoFormulario id="categoria" rotulo="Categoria" erro={erros.categoria}>
          <select
            id="categoria"
            name="categoria"
            value={valores.categoria}
            onChange={handleChange}
            onBlur={handleBlur}
            {...atributosAcessibilidade('categoria')}
          >
            <option value="">Selecione...</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </CampoFormulario>

        <CampoFormulario id="sku" rotulo="Código SKU" erro={erros.sku} dica="Deve ser único.">
          <input
            id="sku"
            name="sku"
            type="text"
            value={valores.sku}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={40}
            autoComplete="off"
            className="campo__sku"
            {...atributosAcessibilidade('sku')}
          />
        </CampoFormulario>

        <CampoFormulario id="preco" rotulo="Preço (R$)" erro={erros.preco}>
          <input
            id="preco"
            name="preco"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            value={valores.preco}
            onChange={handleChange}
            onBlur={handleBlur}
            {...atributosAcessibilidade('preco')}
          />
        </CampoFormulario>

        <CampoFormulario id="quantidade" rotulo="Quantidade em estoque" erro={erros.quantidade}>
          <input
            id="quantidade"
            name="quantidade"
            type="number"
            inputMode="numeric"
            step="1"
            min="0"
            value={valores.quantidade}
            onChange={handleChange}
            onBlur={handleBlur}
            {...atributosAcessibilidade('quantidade')}
          />
        </CampoFormulario>
      </fieldset>

      <div className="formulario__acoes">
        <Link to="/produtos" className="botao botao--secundario">
          Cancelar
        </Link>
        <button type="submit" className="botao botao--primario" disabled={enviando}>
          {enviando ? 'Salvando...' : textoBotao}
        </button>
      </div>
    </form>
  );
}

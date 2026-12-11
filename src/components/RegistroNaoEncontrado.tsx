import { Link } from 'react-router-dom';
import { EstadoVazio } from './EstadoVazio';

interface RegistroNaoEncontradoProps {
  mensagem?: string;
}

export function RegistroNaoEncontrado({
  mensagem = 'O produto solicitado não existe ou foi removido.',
}: RegistroNaoEncontradoProps) {
  return (
    <EstadoVazio
      titulo="Registro não encontrado"
      mensagem={mensagem}
      acao={
        <Link to="/produtos" className="botao botao--primario">
          Voltar para a listagem
        </Link>
      }
    />
  );
}

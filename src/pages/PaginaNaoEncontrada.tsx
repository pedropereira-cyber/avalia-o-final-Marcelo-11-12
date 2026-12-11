import { Link } from 'react-router-dom';
import { EstadoVazio } from '../components/EstadoVazio';

export function PaginaNaoEncontrada() {
  return (
    <EstadoVazio
      titulo="Página não encontrada"
      mensagem="O endereço acessado não existe."
      acao={
        <Link to="/produtos" className="botao botao--primario">
          Ir para os produtos
        </Link>
      }
    />
  );
}

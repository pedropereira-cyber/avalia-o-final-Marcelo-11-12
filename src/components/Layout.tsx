import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="app">
      <header className="cabecalho">
        <div className="container cabecalho__conteudo">
          <NavLink to="/produtos" className="cabecalho__marca">
            Estoque de Autopeças
          </NavLink>
          <nav className="cabecalho__nav" aria-label="Navegação principal">
            <NavLink to="/produtos" end className="cabecalho__link">
              Produtos
            </NavLink>
            <NavLink to="/produtos/novo" className="cabecalho__link">
              Novo produto
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container conteudo">
        <Outlet />
      </main>
    </div>
  );
}

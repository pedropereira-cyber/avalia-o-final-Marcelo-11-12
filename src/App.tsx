import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { NotificacaoProvider } from './context/NotificacaoContext';
import { CadastroProdutoPage } from './pages/CadastroProdutoPage';
import { DetalhesProdutoPage } from './pages/DetalhesProdutoPage';
import { EdicaoProdutoPage } from './pages/EdicaoProdutoPage';
import { ListaProdutosPage } from './pages/ListaProdutosPage';
import { PaginaNaoEncontrada } from './pages/PaginaNaoEncontrada';

export function App() {
  return (
    <BrowserRouter>
      <NotificacaoProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/produtos" replace />} />
            <Route path="produtos" element={<ListaProdutosPage />} />
            <Route path="produtos/novo" element={<CadastroProdutoPage />} />
            <Route path="produtos/:id" element={<DetalhesProdutoPage />} />
            <Route path="produtos/:id/editar" element={<EdicaoProdutoPage />} />
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Route>
        </Routes>
      </NotificacaoProvider>
    </BrowserRouter>
  );
}

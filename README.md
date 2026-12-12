# Estoque de Autopeças

Sistema web para controlar o estoque de uma loja de peças de carro. Dá para cadastrar, listar, buscar, editar e excluir peças, ver os detalhes de cada uma e acompanhar os indicadores do estoque: total de peças, total de unidades e quantas estão com estoque baixo (menos de 5 unidades).

Os dados ficam em uma API REST simulada com o JSON Server, no arquivo `db.json`.

## Aluno

- **Nome:** [seu nome completo]
- **Matrícula:** [sua matrícula]
- **Turma:** [sua turma]

## Tecnologias

- React 19 com TypeScript
- Vite
- React Router
- Fetch API
- JSON Server
- CSS puro

## Como instalar e rodar

É preciso ter o Node.js instalado (versão 18 ou mais nova).

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Configure a API. Copie o arquivo `.env.example` para `.env`:

   ```bash
   copy .env.example .env
   ```

   No Linux ou Mac o comando é `cp .env.example .env`.

3. Em um terminal, suba a API:

   ```bash
   npm run server
   ```

   Ela roda em http://localhost:3000/produtos.

4. Em outro terminal, suba o site:

   ```bash
   npm run dev
   ```

5. Abra http://localhost:5173 no navegador.

Também dá para subir os dois juntos, em um terminal só, com `npm start`.

## Configuração da API

O endereço da API fica na variável `VITE_API_URL`, dentro do arquivo `.env`:

```
VITE_API_URL=http://localhost:3000
```

Se o arquivo `.env` não existir, o sistema usa `http://localhost:3000`.

O JSON Server usado é a versão 1. Ela já recarrega o `db.json` sozinha quando o arquivo muda, por isso o script não usa a opção `--watch`.

## Rotas

- `/produtos`: lista de peças, com busca, filtro por categoria e indicadores
- `/produtos/novo`: cadastro
- `/produtos/:id`: detalhes
- `/produtos/:id/editar`: edição

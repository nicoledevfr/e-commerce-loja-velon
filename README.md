# Velon — e-commerce

Projeto demonstrativo de uma loja online de moda. O frontend apresenta o catálogo e um fluxo de carrinho/checkout simulado; o backend disponibiliza uma API REST de produtos com persistência em PostgreSQL.

> O checkout é apenas demonstrativo: não há integração com gateway de pagamento nem processamento de cobranças.

## Funcionalidades

- Catálogo de produtos separado por categorias.
- Adição de produtos ao carrinho, ajuste de quantidade e remoção de itens.
- Resumo do pedido com cálculo do total.
- Layout responsivo para dispositivos móveis.
- API para cadastrar, listar, consultar e excluir produtos.

## Tecnologias

- **Frontend:** React, Vite, React Router, Axios e SweetAlert2.
- **Backend:** Node.js, Express e TypeORM.
- **Banco de dados:** PostgreSQL.

## Requisitos

- Node.js `20.19+` ou `22.12+`.
- npm.
- PostgreSQL instalado e em execução.

## Configuração e execução

O frontend e o backend têm dependências e comandos próprios. Execute cada um em um terminal separado.

### 1. Configurar o banco de dados

Crie um banco PostgreSQL. O nome padrão usado pelo projeto é `e-commerce-velon`.

Na pasta `server`, copie o arquivo de exemplo e preencha as credenciais:

```bash
cd server
cp .env.example .env
```

Configure `server/.env`:

```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=e-commerce-velon
```

Substitua `DB_PASSWORD` pelas credenciais do seu PostgreSQL. Em ambientes diferentes de `production`, o TypeORM sincroniza as entidades com o banco ao iniciar o servidor.

### 2. Iniciar o backend

No mesmo terminal, ainda dentro da pasta `server`:

```bash
npm install
npm run dev
```

Por padrão, a API fica disponível em `http://localhost:3001`. A rota `GET /health` pode ser usada para verificar se o servidor está respondendo.

### 3. Iniciar o frontend

Em outro terminal, na raiz do projeto:

```bash
cd client
npm install
npm run dev
```

Abra o endereço informado pelo Vite, normalmente `http://localhost:5173`. O frontend consulta a API em `http://localhost:3001`, então mantenha o backend em execução.

## API de produtos

Base URL: `http://localhost:3001/api/produtos`

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/produtos` | Lista os produtos |
| `GET` | `/api/produtos/:id` | Consulta um produto pelo ID |
| `POST` | `/api/produtos` | Cadastra um produto |
| `DELETE` | `/api/produtos/:id` | Exclui um produto pelo ID |

Exemplo de corpo para `POST /api/produtos`:

```json
{
  "nome": "Jaqueta Biker Couro Noir",
  "descricao": "Jaqueta preta de estilo urbano.",
  "preco": 389.9,
  "imagem": "https://exemplo.com/jaqueta.jpg",
  "categoria": "Noir",
  "disponivel": true
}
```

`nome`, `preco` e `categoria` são obrigatórios. O preço deve ser um número maior que zero e a categoria deve ser `Noir` ou `Populares`.

## Build e verificações do frontend

Execute os comandos dentro de `client`:

```bash
npm run lint
npm run build
npm run preview
```

`npm run preview` serve localmente a versão gerada por `npm run build`.

### Deploy na Vercel

Para publicar o frontend, configure o diretório raiz do projeto como `client`. A Vercel deve executar:

```text
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Configure a variável de ambiente `VITE_API_URL` com a URL pública do backend, por exemplo:

```text
VITE_API_URL=https://api.exemplo.com
```

O arquivo `client/vercel.json` redireciona as rotas do React Router para `index.html`.

## Estrutura do projeto

```text
client/   Aplicação React e estilos
server/   API Express, entidades e acesso ao PostgreSQL
README.md Documentação do projeto
```

# Company's Assets

Aplicação web para gerenciamento de ativos de TI de uma empresa de tecnologia.
Permite cadastrar, visualizar, editar e excluir ativos (notebooks, monitores, celulares, tablets e acessórios), com filtros, busca, ordenação e paginação.

---

## Capturas de tela

### Tela principal (listagem)
![Listagem de ativos](docs/screenshots/listagem.png)

### Cadastro de novo ativo
![Cadastro de ativo](docs/screenshots/novoasset.png)

### Edição de ativo
![Edição de ativo](docs/screenshots/editar.png)

### Visualização de detalhes
![Visualização de ativo](docs/screenshots/visualizar.png)

---

## Funcionalidades

- **CRUD completo** de ativos (criar, listar, visualizar, editar e excluir)
- **Busca** por nome ou proprietário
- **Filtros** por categoria e faixa de datas
- **Ordenação** clicável em cada coluna (crescente/decrescente)
- **Paginação** no rodapé da tabela
- **Status** com identificação visual: em uso, em estoque, manutenção, aposentado, encomenda e em trânsito
- **Campo de descrição** opcional, exibido apenas na visualização de detalhes

---

## Tecnologias

- **Node.js** + **Express** — API REST
- **SQLite3** — banco de dados
- **HTML, CSS e JavaScript** (vanilla) — interface
- **dotenv** — configuração de ambiente

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (incluído com o Node.js)

---

## Instalação

```bash
# Clone o repositório
git clone https://github.com/juliadebonaj/Companys-Assets.git
cd Companys-Assets

# Instale as dependências
npm install
```

---

## Configuração

Crie um arquivo `.env` na raiz do projeto (ou ajuste o existente):

```env
DATABASE_PATH=infra/banco.db
PORT=3000
```

| Variável        | Descrição                                | Padrão            |
| --------------- | ---------------------------------------- | ----------------- |
| `DATABASE_PATH` | Caminho do arquivo do banco SQLite       | `infra/banco.db`  |
| `PORT`          | Porta em que o servidor será executado   | `3000`            |

---

## Preparando o banco de dados

Crie a tabela e insira os dados iniciais:

```bash
# Cria a tabela e insere os dados de exemplo básicos
node infra/setup.js

# (Opcional) Insere um conjunto maior de ativos Apple
node infra/seed_apple.js
```

---

## Executando o projeto

```bash
# Modo padrão
npm start

# Modo desenvolvimento (reinicia ao salvar alterações)
npm run dev
```

Acesse a aplicação em: **http://localhost:3000**

---

## Estrutura do projeto

```
Companys-Assets/
├── controllers/        # Lógica das requisições (create, findAll, update, remove...)
│   └── asset.js
├── dao/                # Acesso ao banco de dados (queries SQL)
│   └── asset.js
├── infra/              # Infraestrutura do banco
│   ├── connection.js   # Conexão com o SQLite
│   ├── setup.js        # Criação da tabela e seed básico
│   └── seed_apple.js   # Seed com ativos Apple
├── public/             # Interface (front-end)
│   └── index.html
├── routes/             # Definição das rotas da API
│   └── assets.js
├── docs/screenshots/   # Capturas de tela do README
├── server.js           # Ponto de entrada da aplicação
├── .env                # Variáveis de ambiente
└── package.json
```

---

## API

Base: `/assets`

| Método   | Rota                | Descrição                              |
| -------- | ------------------- | -------------------------------------- |
| `GET`    | `/assets`           | Lista todos os ativos (aceita filtros) |
| `GET`    | `/assets/categories`| Lista as categorias distintas          |
| `GET`    | `/assets/:id`       | Retorna um ativo pelo ID               |
| `POST`   | `/assets`           | Cria um novo ativo                     |
| `PUT`    | `/assets/:id`       | Atualiza um ativo existente            |
| `DELETE` | `/assets/:id`       | Remove um ativo                        |

### Parâmetros de consulta (`GET /assets`)

| Parâmetro   | Descrição                                       |
| ----------- | ----------------------------------------------- |
| `category`  | Filtra por categoria                            |
| `startDate` | Data inicial da faixa (formato `YYYY-MM-DD`)    |
| `endDate`   | Data final da faixa (formato `YYYY-MM-DD`)      |
| `dateField` | Campo de data usado no filtro (`created_at`...) |
| `sort`      | Coluna de ordenação                             |
| `order`     | Direção da ordenação (`asc` / `desc`)           |

---

## Campos de um ativo

| Campo             | Obrigatório | Descrição                        |
| ----------------- | ----------- | -------------------------------- |
| `id`              | Sim         | Identificador (até 6 caracteres) |
| `name`            | Sim         | Nome do ativo                    |
| `category`        | Sim         | Categoria (ex: Notebooks)        |
| `serialNumber`    | Sim         | Número de série (único)          |
| `owner`           | Sim         | Proprietário                     |
| `status`          | Sim         | Situação atual do ativo          |
| `acquisitionDate` | Sim         | Data de aquisição                |
| `description`     | Não         | Observações sobre o ativo        |

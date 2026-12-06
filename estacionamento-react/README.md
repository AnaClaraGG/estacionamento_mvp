# Estacionamento Vista Verde — React

Aplicação front-end para controle de estacionamento de um condomínio, desenvolvida em **ReactJS** como evolução do desafio anterior. O sistema permite cadastrar reservas de vagas, listar as vagas cadastradas, remover reservas e visualizar as vagas disponíveis.

A versão anterior, feita apenas com HTML, CSS e JavaScript puro, permanece na raiz do repositório e está documentada no [README principal](../README.md).

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Telas e rotas](#telas-e-rotas)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Modelo de dados](#modelo-de-dados)
- [Regras de negócio e validações](#regras-de-negócio-e-validações)
- [Persistência dos dados](#persistência-dos-dados)
- [Como executar](#como-executar)
- [Roteiro de avaliação](#roteiro-de-avaliação)
- [Critérios de avaliação atendidos](#critérios-de-avaliação-atendidos)

---

## Funcionalidades

- Cadastro de reserva com todos os dados solicitados:
  - placa do veículo;
  - nome do proprietário;
  - número do apartamento;
  - bloco do apartamento;
  - modelo do veículo;
  - cor do veículo;
  - número da vaga de estacionamento.
- Exibição dos dados do formulário no console do navegador ao salvar.
- Pop-up (modal) de confirmação após o cadastro.
- Listagem das reservas cadastradas, incluindo dados fictícios iniciais.
- Busca por placa, proprietário, apartamento, bloco, modelo, cor ou número da vaga.
- Remoção de reservas com confirmação em modal e feedback via toast.
- Página de vagas disponíveis com mapa visual de todas as vagas.
- Atualização automática da disponibilidade após cadastrar ou remover uma reserva.
- Persistência local das reservas entre recarregamentos e navegação entre as telas.

---

## Telas e rotas

| Rota | Tela | Descrição |
|---|---|---|
| `/` | Cadastro de reserva | Formulário completo, resumo de disponibilidade e modal de sucesso. |
| `/vagas` | Vagas cadastradas | Tabela com as reservas, busca, remoção e resumo geral. |
| `/disponiveis` | Vagas disponíveis | Mapa visual das vagas livres e ocupadas, com indicadores percentuais. |

A navegação entre as telas é feita pelo menu superior com `NavLink`, mantendo o estado da aplicação por meio do `ParkingProvider`.

---

## Tecnologias

- **React 18** com componentes funcionais e hooks (`useState`, `useMemo`, `useCallback`, `useEffect`, `useReducer`, `useContext`).
- **React Router DOM 6** para navegação entre as páginas.
- **Vite** para desenvolvimento e build.
- **CSS3** com layout responsivo, variáveis CSS, Grid e Flexbox.
- **localStorage** para simular a persistência de um back-end.

Não há back-end nem banco de dados; os dados fictícios são carregados na primeira execução.

---

## Arquitetura

O projeto segue uma adaptação do padrão **MVVM (Model-View-ViewModel)** para React, com responsabilidades separadas:

### Model

Responsável pelas entidades e pelas regras de negócio.

- `Reserva`: representa uma reserva, gera identificadores e converte os dados para JSON.
- `ReservaModel`: concentra as operações de negócio:
  - `listar(reservas)`: retorna a lista de reservas;
  - `salvar(reservas, dados)`: valida e cria uma nova reserva;
  - `remover(reservas, id)`: remove uma reserva existente;
  - `vagasOcupadas(reservas)` e `vagasDisponiveis(reservas)`: calculam a disponibilidade.

### Service

- `StorageService`: encapsula o acesso ao `localStorage`, com tratamento de erros.

### ViewModel

- `ParkingContext`: centraliza o estado global da aplicação com `useReducer` e expõe:
  - `reservas`, `totalVagas`, `totalOcupadas`, `totalDisponiveis`, `percentualDisponivel`;
  - `vagasOcupadas`, `vagasDisponiveis`, `vagaOcupada`;
  - `listar`, `salvar` e `remover`.

### View

Responsável pela apresentação e pela interação com o usuário.

- `CadastroPage`, `VagasPage` e `DisponiveisPage`.
- Componentes reutilizáveis: `Navbar`, `Footer`, `AppLayout`, `Modal`, `Toast` e ícones SVG.
- `AppRoutes` e `App` fazem a composição das rotas, do layout e do provider global.

### Fluxo de cadastro

1. O usuário preenche o formulário e clica em **Salvar reserva**.
2. `CadastroPage` envia os dados para `salvar`, exposto pelo `ParkingContext`.
3. O ViewModel chama `ReservaModel.salvar`, que valida os campos, a placa, a duplicidade de placa e a ocupação da vaga.
4. A reserva é adicionada ao estado global e persistida no `localStorage`.
5. Os dados são exibidos com `console.log`.
6. O formulário é limpo e o modal de sucesso é apresentado.

### Fluxo de remoção

1. O usuário clica no ícone de remoção de uma linha.
2. `VagasPage` abre o modal de confirmação.
3. Confirmada a ação, o ViewModel chama `ReservaModel.remover`.
4. A reserva é removida do estado e do `localStorage`.
5. A listagem, os indicadores e o toast são atualizados automaticamente.

---

## Estrutura de arquivos

```text
estacionamento-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── AppLayout.jsx
    │   ├── Footer.jsx
    │   ├── Icons.jsx
    │   ├── Modal.jsx
    │   ├── Navbar.jsx
    │   └── Toast.jsx
    ├── config/
    │   └── appConfig.js
    ├── context/
    │   └── ParkingContext.jsx
    ├── data/
    │   └── seed.js
    ├── models/
    │   ├── Reserva.js
    │   └── ReservaModel.js
    ├── pages/
    │   ├── CadastroPage.jsx
    │   ├── DisponiveisPage.jsx
    │   └── VagasPage.jsx
    ├── routes/
    │   └── AppRoutes.jsx
    ├── services/
    │   └── StorageService.js
    ├── styles/
    │   └── global.css
    └── utils/
        ├── Formatadores.js
        └── Validador.js
```

---

## Modelo de dados

Cada reserva é representada pela classe `Reserva` com os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | Identificador único gerado automaticamente. |
| `placa` | string | Placa normalizada em maiúsculas. |
| `proprietario` | string | Nome do proprietário. |
| `apartamento` | string | Número do apartamento. |
| `bloco` | string | Bloco do apartamento. |
| `modelo` | string | Modelo do veículo. |
| `cor` | string | Cor do veículo. |
| `vaga` | number | Número da vaga reservada. |

O estacionamento possui **40 vagas**, numeradas de 1 a 40.

---

## Regras de negócio e validações

- Todos os campos do formulário são obrigatórios.
- A placa deve estar em um dos formatos:
  - Mercosul: `ABC1D23`;
  - formato antigo: `ABC-1234` ou `ABC1234`.
- A placa é convertida automaticamente para maiúsculas durante a digitação.
- Não é permitido cadastrar duas reservas para a mesma placa.
- Não é permitido reservar uma vaga já ocupada.
- O campo de vaga exibe apenas as vagas livres.
- Quando não há vagas disponíveis, o select e o botão de salvar são desabilitados.
- A remoção exige confirmação em modal.
- Mensagens de erro são exibidas no formulário.

---

## Persistência dos dados

Como o desafio é exclusivamente front-end, não há back-end nem banco de dados. Para simular a persistência:

- as reservas são armazenadas em `localStorage` sob a chave `estacionamento.vista-verde.reservas.v1`;
- os dados permanecem após recarregar a página ou navegar entre as telas;
- na primeira execução, o sistema carrega **8 reservas fictícias** definidas em `src/data/seed.js`;
- se todas as reservas forem removidas, a lista vazia é preservada e os dados fictícios não retornam automaticamente;
- a mesma chave é compartilhada com a versão anterior em HTML, CSS e JavaScript puro.

---

## Como executar

Pré-requisitos: Node.js 18 ou superior e npm.

```bash
cd estacionamento-react
npm install
npm run dev
```

Depois acesse o endereço exibido pelo Vite, normalmente:

```text
http://localhost:5173/
```

Outros comandos disponíveis:

```bash
npm run build     # gera a versão de produção em dist/
npm run preview   # serve a versão de produção localmente
```

---

## Roteiro de avaliação

1. Abra a tela de **Cadastro de reserva**.
2. Confira o resumo de disponibilidade no topo e no cartão lateral.
3. Preencha todos os campos e escolha uma vaga livre.
4. Abra o console do navegador com `F12` ou `Ctrl+Shift+J`.
5. Clique em **Salvar reserva**.
6. Verifique:
   - os dados da reserva exibidos no console;
   - o modal de confirmação de cadastro;
   - a atualização da quantidade de vagas disponíveis.
7. Acesse **Vagas cadastradas** e confirme que a nova reserva aparece na tabela.
8. Teste a busca pelo nome, placa ou número da vaga.
9. Clique no ícone de remoção e confirme a exclusão.
10. Verifique o toast de sucesso e a atualização dos indicadores.
11. Acesse **Vagas disponíveis** e confirme que a vaga removida voltou a aparecer como disponível.
12. Teste também placa inválida, placa já cadastrada e campos obrigatórios vazios.

---

## Critérios de avaliação atendidos

| Critério | Como foi atendido |
|---|---|
| Todas as telas foram criadas utilizando React | `CadastroPage`, `VagasPage` e `DisponiveisPage` são componentes React. |
| Componentização e gerenciamento de estados | Componentes reutilizáveis e estado global com `Context + useReducer`, além de estados locais com `useState`. |
| Uso de rotas para navegação | `BrowserRouter`, `Routes`, `Route`, `NavLink` e `Link` do React Router DOM. |
| Métodos de listar, salvar e remover | `ReservaModel.listar`, `ReservaModel.salvar` e `ReservaModel.remover`, expostos pelo `ParkingContext`. |
| Estrutura segue um padrão de desenvolvimento | Organização em camadas inspirada em MVVM: Model, Service, ViewModel e View. |

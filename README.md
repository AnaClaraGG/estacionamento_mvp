# Estacionamento Vista Verde

Aplicação front-end para controle de estacionamento de um condomínio, desenvolvida como desafio da disciplina de Desenvolvimento de Web. O sistema permite cadastrar reservas de vagas, listar as vagas cadastradas, remover reservas e visualizar as vagas disponíveis.

A versão atual do projeto foi construída com **ReactJS**, **Vite** e **React Router DOM**. A implementação anterior, feita apenas com HTML, CSS e JavaScript puro, foi preservada na raiz do repositório como referência do desafio anterior.

> A documentação detalhada da aplicação React também está disponível em [`estacionamento-react/README.md`](./estacionamento-react/README.md).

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
- [Decisões de design e acessibilidade](#decisões-de-design-e-acessibilidade)
- [Versão anterior](#versão-anterior)
- [Limitações e trabalhos futuros](#limitações-e-trabalhos-futuros)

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
- **Node.js 18+** e **npm** para instalar as dependências e executar o projeto.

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
desafio1/
├── README.md
├── estacionamento-react/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── README.md
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── AppLayout.jsx
│       │   ├── Footer.jsx
│       │   ├── Icons.jsx
│       │   ├── Modal.jsx
│       │   ├── Navbar.jsx
│       │   └── Toast.jsx
│       ├── config/
│       │   └── appConfig.js
│       ├── context/
│       │   └── ParkingContext.jsx
│       ├── data/
│       │   └── seed.js
│       ├── models/
│       │   ├── Reserva.js
│       │   └── ReservaModel.js
│       ├── pages/
│       │   ├── CadastroPage.jsx
│       │   ├── DisponiveisPage.jsx
│       │   └── VagasPage.jsx
│       ├── routes/
│       │   └── AppRoutes.jsx
│       ├── services/
│       │   └── StorageService.js
│       ├── styles/
│       │   └── global.css
│       └── utils/
│           ├── Formatadores.js
│           └── Validador.js
├── index.html                # versão anterior em HTML/CSS/JS
├── vagas.html                # versão anterior em HTML/CSS/JS
├── disponiveis.html          # versão anterior em HTML/CSS/JS
├── css/
│   └── style.css             # estilos da versão anterior
└── js/                       # módulos da versão anterior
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
- caso o `localStorage` não esteja disponível, a aplicação continua funcionando em memória e registra o problema no console;
- a mesma chave é compartilhada com a versão anterior em HTML, CSS e JavaScript puro.

---

## Como executar

A versão atual é uma aplicação React com Vite e precisa de Node.js e npm instalados.

### Pré-requisitos

- Node.js 18 ou superior;
- npm.

### Instalação e execução

Na raiz do repositório, execute:

```bash
cd estacionamento-react
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local da aplicação, normalmente:

```text
http://localhost:5173/
```

### Rotas disponíveis

- `http://localhost:5173/` — cadastro de reserva;
- `http://localhost:5173/vagas` — vagas cadastradas;
- `http://localhost:5173/disponiveis` — vagas disponíveis.

### Outros comandos

```bash
npm run build     # gera a versão de produção em estacionamento-react/dist/
npm run preview   # serve localmente a versão de produção
```

---

## Roteiro de avaliação

Sugestão de fluxo para validar as funcionalidades:

1. Abra a tela de **Cadastro de reserva**.
2. Confira o resumo de disponibilidade no topo e no cartão lateral.
3. Preencha todos os campos:
   - nome do proprietário;
   - número do apartamento;
   - bloco;
   - placa (por exemplo, `XYZ1A23`);
   - modelo;
   - cor;
   - vaga disponível.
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
12. Teste também:
    - placa inválida;
    - placa já cadastrada;
    - tentativa de cadastro sem preencher campos obrigatórios.

---

## Critérios de avaliação atendidos

| Critério | Como foi atendido |
|---|---|
| Todas as telas foram criadas utilizando React | `CadastroPage`, `VagasPage` e `DisponiveisPage` são componentes React. |
| Componentização e gerenciamento de estados | Componentes reutilizáveis e estado global com `Context + useReducer`, além de estados locais com `useState`. |
| Uso de rotas para navegação | `BrowserRouter`, `Routes`, `Route`, `NavLink` e `Link` do React Router DOM. |
| Métodos de listar, salvar e remover | `ReservaModel.listar`, `ReservaModel.salvar` e `ReservaModel.remover`, expostos pelo `ParkingContext`. |
| Estrutura segue um padrão de desenvolvimento | Organização em camadas inspirada em MVVM: Model, Service, ViewModel e View. |

---

## Decisões de design e acessibilidade

- Paleta baseada em azul-marinho (confiança e organização), dourado (destaque) e verde (disponibilidade), com vermelho reservado para ações destrutivas.
- Tipografia com fontes do sistema, sem dependência de internet.
- Layout em cartões com sombras suaves, hierarquia clara e espaçamento consistente.
- Indicadores visuais de disponibilidade, ocupação e percentual de vagas livres.
- Estados vazios e mensagens de feedback para orientar o usuário.
- Modal com fechamento por teclado (`Esc`), foco inicial no primeiro botão e atributos ARIA.
- Formulário com labels associados, foco visível e mensagens de erro com `role="alert"`.
- Layout responsivo com adaptação de navegação, formulário, tabela e mapa de vagas.
- Respeito à preferência do usuário por menos animações.
- Código com nomes descritivos e responsabilidades bem definidas.

---

## Versão anterior

A implementação anterior, feita sem frameworks, continua disponível na raiz do repositório para consulta e comparação. Ela não é necessária para executar a versão atual em React.

Para executá-la, ainda é possível abrir diretamente o arquivo `index.html` ou usar um servidor estático:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000/`.

Páginas da versão anterior:

- `http://localhost:8000/index.html` — cadastro de reserva;
- `http://localhost:8000/vagas.html` — vagas cadastradas;
- `http://localhost:8000/disponiveis.html` — vagas disponíveis.

A versão anterior segue o padrão MVC, com Models, Views, Controllers, Services, Components, Utils e Data separados nas pastas `js/` e `css/`.

---

## Limitações e trabalhos futuros

- Os dados ficam restritos ao navegador utilizado, pois não há back-end.
- Não há autenticação, controle de usuários ou sincronização entre dispositivos.
- O mapa de vagas não diferencia reservas por período ou tipo de vaga.
- Como evolução, seria possível:
  - implementar uma API e um banco de dados;
  - adicionar autenticação de moradores e administradores;
  - incluir edição de reservas;
  - registrar histórico de entrada e saída de veículos;
  - permitir reservas temporárias com data e hora.

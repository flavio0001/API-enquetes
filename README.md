# API-enquetes

Sistema completo de enquetes online: cadastro de usuários, criação de
enquetes com opções de voto, comentários, denúncias, encerramento
automático ao fim do prazo e painel administrativo com estatísticas.

Projeto desenvolvido como estudo de arquitetura de aplicações web
completas, do banco de dados à interface, e mantido como peça de
portfólio.

## Funcionalidades

- Cadastro e login de usuários com senha criptografada (bcrypt) e
  autenticação por token JWT.
- Perfil do usuário com foto (upload de imagem).
- Criação, listagem pública e detalhes de enquetes.
- Votação nas opções, com consulta do próprio voto.
- Comentários nas enquetes.
- Denúncias de conteúdo, com moderação pela administração.
- Encerramento automático de enquetes vencidas, por tarefa agendada
  (node-cron).
- Painel administrativo: estatísticas gerais, gerenciamento de
  usuários (papel e ativação) e de enquetes.
- Proteção das rotas por perfil: visitante, cliente e administrador.

## Tecnologias

**Backend**

- Node.js e Express
- Prisma ORM com MySQL
- JWT e bcrypt para autenticação
- Helmet, CORS e limite de tentativas (rate limit)
- Multer para upload de imagens
- node-cron para o encerramento automático

**Frontend**

- React com React Router
- Axios para consumo da API
- Swiper para o carrossel de enquetes
- Componentes reutilizáveis e contexto de autenticação

## Arquitetura

O backend é organizado em camadas, para separar responsabilidades e
facilitar manutenção e testes:

```
back-end/src/
  routes/        definição das rotas da API
  controllers/   entrada e saída HTTP
  services/      regras de negócio
  repositories/  acesso ao banco via Prisma
  middlewares/   autenticação, administrador, erros, rate limit
  utils/         validadores e utilitários
  jobs/          tarefas agendadas (encerramento de enquetes)
  config/        autenticação, banco, upload e constantes
```

O frontend separa páginas, componentes, contexto de autenticação,
hooks e serviços de API:

```
frontend/src/
  pages/       telas públicas, do usuário e do administrador
  components/  enquetes, comentários, layout, autenticação e UI
  context/     estado de autenticação
  hooks/       acesso à API e notificações
```

## Principais rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/users/register` | Cadastro de usuário |
| POST | `/api/users/login` | Login e emissão do token |
| GET | `/api/users/profile` | Perfil do usuário logado |
| PUT | `/api/users/profile` | Atualização do perfil |
| POST | `/api/users/profile/image` | Foto de perfil |
| GET | `/api/enquetes/public` | Enquetes públicas |
| GET | `/api/enquetes` | Enquetes do usuário logado |
| POST | `/api/enquetes` | Criar enquete |
| GET | `/api/enquetes/:id` | Detalhes da enquete |
| POST | `/api/enquetes/opcoes/:id/votar` | Votar em uma opção |
| GET | `/api/enquetes/:id/meu-voto` | Consultar o próprio voto |
| POST | `/api/enquetes/:id/comentarios` | Comentar na enquete |
| POST | `/api/denuncias` | Denunciar conteúdo |
| GET | `/api/admin/stats` | Estatísticas (administrador) |

## Como rodar localmente

Pré-requisitos: Node.js e um banco MySQL disponível.

**Backend**

```bash
cd back-end
npm install
```

Crie um arquivo `.env` na pasta `back-end` com as variáveis:

```
DATABASE_URL="mysql://usuario:senha@localhost:3306/api_enquetes"
JWT_SECRET="um-segredo-longo-e-aleatorio"
PORT=8000
```

Depois prepare o banco e suba o servidor:

```bash
npx prisma migrate deploy
node prisma/seed.js
node index.js
```

A API responde em `http://localhost:8000`.

**Frontend**

```bash
cd frontend
npm install
npm start
```

A interface abre em `http://localhost:3000` e consome a API local.

## Estrutura do repositório

```
API-enquetes/
  back-end/   API Node/Express com Prisma e MySQL
  frontend/   interface React
```

## Roadmap

- Testes automatizados dos fluxos principais e pipeline de CI.
- Demonstração online com usuário de teste.
- Docker Compose para subir todo o ambiente com um comando.
- Documentação interativa da API (Swagger).
- Melhorias de acessibilidade na interface.

## Autor

Flávio Santos — desenvolvedor em formação contínua, com foco em
sistemas web completos, segurança e acessibilidade.

GitHub: https://github.com/flavio0001

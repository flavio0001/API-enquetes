# API-enquetes

![CI](https://github.com/flavio0001/API-enquetes/actions/workflows/ci.yml/badge.svg)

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

## Como rodar com Docker (recomendado)

Com Docker instalado, um comando sobe banco, backend e frontend:



- Interface: http://localhost:3001
- API: http://localhost:8000

As migrações e os tipos de usuário são criados automaticamente na
primeira subida. Para parar: .

## Como rodar localmente (sem Docker)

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

## Testes e qualidade

O backend tem 16 testes automatizados cobrindo cadastro, login,
criação de enquete e votação, incluindo os caminhos de erro. Eles
rodam a cada push pelo GitHub Actions. Detalhes em
[docs/testes.md](docs/testes.md).


> back-end@1.0.0 test
> node --test tests/

TAP version 13
# Subtest: criar enquete sem campos obrigatorios e recusado
ok 1 - criar enquete sem campos obrigatorios e recusado
  ---
  duration_ms: 2.479768
  ...
# Subtest: enquete com menos de duas opcoes e recusada
ok 2 - enquete com menos de duas opcoes e recusada
  ---
  duration_ms: 0.960299
  ...
# Subtest: enquete com data de termino no passado e recusada
ok 3 - enquete com data de termino no passado e recusada
  ---
  duration_ms: 0.489323
  ...
# Subtest: enquete valida e criada com opcoes limpas
ok 4 - enquete valida e criada com opcoes limpas
  ---
  duration_ms: 1.216014
  ...
# Subtest: votar em opcao inexistente e recusado
ok 5 - votar em opcao inexistente e recusado
  ---
  duration_ms: 0.618917
  ...
# Subtest: votar em enquete encerrada e recusado
ok 6 - votar em enquete encerrada e recusado
  ---
  duration_ms: 0.396705
  ...
# Subtest: voto novo e registrado
ok 7 - voto novo e registrado
  ---
  duration_ms: 0.391748
  ...
# Subtest: votar de novo na mesma opcao remove o voto
ok 8 - votar de novo na mesma opcao remove o voto
  ---
  duration_ms: 0.409014
  ...
# Subtest: trocar de opcao apaga o voto anterior e registra o novo
ok 9 - trocar de opcao apaga o voto anterior e registra o novo
  ---
  duration_ms: 0.495482
  ...
# Subtest: cadastro sem campos obrigatorios e recusado
ok 10 - cadastro sem campos obrigatorios e recusado
  ---
  duration_ms: 1.724545
  ...
# Subtest: cadastro com e-mail ou usuario ja em uso e recusado
ok 11 - cadastro com e-mail ou usuario ja em uso e recusado
  ---
  duration_ms: 0.246659
  ...
# Subtest: cadastro valido cria cliente com senha criptografada
ok 12 - cadastro valido cria cliente com senha criptografada
  ---
  duration_ms: 104.216511
  ...
# Subtest: login de usuario inexistente e recusado
ok 13 - login de usuario inexistente e recusado
  ---
  duration_ms: 1.18755
  ...
# Subtest: login de usuario desativado e recusado
ok 14 - login de usuario desativado e recusado
  ---
  duration_ms: 0.443034
  ...
# Subtest: login com senha errada e recusado
ok 15 - login com senha errada e recusado
  ---
  duration_ms: 10.842372
  ...
# Subtest: login valido retorna token e dados sem senha
ok 16 - login valido retorna token e dados sem senha
  ---
  duration_ms: 8.193101
  ...
1..16
# tests 16
# suites 0
# pass 16
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 336.364514

## Roadmap

- Ampliar os testes para comentários, denúncias e frontend.
- Demonstração online com usuário de teste.
- Documentação interativa da API (Swagger).
- Melhorias de acessibilidade na interface.

## Autor

Flávio Santos — desenvolvedor em formação contínua, com foco em
sistemas web completos, segurança e acessibilidade.

GitHub: https://github.com/flavio0001

# Testes automatizados e pipeline de CI

Documentação detalhada da estratégia de testes do API-enquetes,
criada em 17/12/2026.

## Por que testar

Testes automatizados provam, a cada mudança, que os fluxos principais
continuam funcionando. Para um projeto de portfólio, eles mostram
maturidade: quem contrata sabe que uma correção não vai quebrar outra
parte do sistema sem ninguém perceber.

## O que é testado hoje

Os testes cobrem a camada de serviços do backend, onde ficam as
regras de negócio, usando repositórios falsos (mocks). Assim, nenhum
teste precisa de banco de dados de verdade: roda rápido, em qualquer
máquina e no pipeline.

### Usuários (`back-end/tests/userService.test.js`)

1. Cadastro sem campos obrigatórios é recusado.
2. Cadastro com e-mail ou nome de usuário já em uso é recusado.
3. Cadastro válido cria o usuário como cliente, normaliza o e-mail
   para minúsculas e guarda a senha criptografada com bcrypt, nunca
   em texto puro.
4. Login de usuário inexistente é recusado.
5. Login de usuário desativado é recusado.
6. Login com senha errada é recusado.
7. Login válido retorna token JWT e os dados do usuário sem a senha.

### Enquetes (`back-end/tests/enqueteService.test.js`)

1. Criar enquete sem campos obrigatórios é recusado.
2. Enquete com menos de duas opções válidas é recusada.
3. Enquete com data de término no passado é recusada.
4. Enquete válida é criada com as opções limpas de espaços e vazios.
5. Votar em opção inexistente é recusado.
6. Votar em enquete encerrada é recusado.
7. Voto novo é registrado.
8. Votar de novo na mesma opção remove o voto.
9. Trocar de opção apaga o voto anterior e registra o novo.

Total: 16 testes cobrindo cadastro, login, criação de enquete e
votação, incluindo os caminhos de erro.

## Como rodar

Pré-requisito: Node.js 20 ou superior.

```bash
cd back-end
npm install
npm test
```

Os testes usam o executor nativo do Node (`node --test`), sem
dependências novas de teste. A saída lista cada caso aprovado ou
reprovado e o total no fim. Se algum falhar, o comando retorna erro,
o que também reprova o pipeline.

## Pipeline de CI (GitHub Actions)

O arquivo `.github/workflows/ci.yml` roda automaticamente:

- A cada push nas branches `main` e `developer`.
- A cada pull request para essas branches.

Passos do pipeline:

1. Baixa o código do repositório.
2. Instala o Node.js 20 com cache de dependências.
3. Instala as dependências do backend com `npm ci`, exatamente nas
   versões do `package-lock.json`.
4. Gera o cliente do Prisma.
5. Roda `npm test` com um segredo de JWT próprio para testes.

Se qualquer teste falhar, o GitHub marca o commit com erro e o selo
no README fica vermelho. Com tudo passando, o selo fica verde,
mostrando de imediato que o projeto está saudável.

## Como adicionar um teste novo

1. Crie ou edite um arquivo em `back-end/tests/` com o sufixo
   `.test.js`.
2. Instancie o serviço passando um repositório falso com apenas os
   métodos que o caso usa, retornando os dados do cenário.
3. Descreva o comportamento esperado no nome do teste, em português,
   como os existentes: "login com senha errada é recusado".
4. Rode `npm test` localmente antes de subir.

Regra prática: toda correção de bug ganha um teste que reproduz o
erro, para ele nunca voltar. Toda funcionalidade nova ganha pelo
menos o caminho feliz e um caminho de erro.

## Próximos passos planejados

- Testes de integração das rotas HTTP com banco de teste.
- Testes dos serviços de comentários e denúncias.
- Testes do frontend (componentes e fluxo de login).
- Relatório de cobertura publicado no pipeline.

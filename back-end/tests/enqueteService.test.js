import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EnqueteService } from '../src/services/enqueteService.js';

const amanha = () => new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
const ontem = () => new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

function fakeRepository(overrides = {}) {
  return {
    create: async (data) => ({ id: 5, ...data }),
    findOpcaoById: async () => ({ id: 7, enqueteId: 5 }),
    findById: async () => ({ id: 5, ativa: true, dataFim: amanha() }),
    findVotosByUserAndEnquete: async () => [],
    createVoto: async (userId, opcaoId) => ({ id: 1, userId, opcaoId }),
    deleteVoto: async () => ({}),
    ...overrides,
  };
}

test('criar enquete sem campos obrigatorios e recusado', async () => {
  const service = new EnqueteService(fakeRepository());
  await assert.rejects(() => service.criarEnquete({ titulo: 'Teste' }, 1), /obrigatórios/);
});

test('enquete com menos de duas opcoes e recusada', async () => {
  const service = new EnqueteService(fakeRepository());
  await assert.rejects(
    () =>
      service.criarEnquete(
        { titulo: 'T', descricao: 'D', dataFim: amanha(), opcoes: ['Só uma'] },
        1
      ),
    /pelo menos duas opções/
  );
});

test('enquete com data de termino no passado e recusada', async () => {
  const service = new EnqueteService(fakeRepository());
  await assert.rejects(
    () =>
      service.criarEnquete(
        { titulo: 'T', descricao: 'D', dataFim: ontem(), opcoes: ['Sim', 'Não'] },
        1
      ),
    /data futura/
  );
});

test('enquete valida e criada com opcoes limpas', async () => {
  let criada;
  const service = new EnqueteService(
    fakeRepository({
      create: async (data) => {
        criada = data;
        return { id: 5, ...data };
      },
    })
  );
  const resultado = await service.criarEnquete(
    { titulo: 'T', descricao: 'D', dataFim: amanha(), opcoes: [' Sim ', 'Não', ''] },
    1
  );
  assert.equal(resultado.id, 5);
  assert.deepEqual(criada.opcoes, ['Sim', 'Não']);
});

test('votar em opcao inexistente e recusado', async () => {
  const service = new EnqueteService(fakeRepository({ findOpcaoById: async () => null }));
  await assert.rejects(() => service.votarNaOpcao(99, 1), /Opção não encontrada/);
});

test('votar em enquete encerrada e recusado', async () => {
  const service = new EnqueteService(
    fakeRepository({ findById: async () => ({ id: 5, ativa: false, dataFim: ontem() }) })
  );
  await assert.rejects(() => service.votarNaOpcao(7, 1), /não está mais ativa/);
});

test('voto novo e registrado', async () => {
  const service = new EnqueteService(fakeRepository());
  const resultado = await service.votarNaOpcao(7, 1);
  assert.equal(resultado.action, 'created');
});

test('votar de novo na mesma opcao remove o voto', async () => {
  const service = new EnqueteService(
    fakeRepository({
      findVotosByUserAndEnquete: async () => [{ id: 3, opcaoId: 7 }],
    })
  );
  const resultado = await service.votarNaOpcao(7, 1);
  assert.equal(resultado.action, 'removed');
});

test('trocar de opcao apaga o voto anterior e registra o novo', async () => {
  const apagados = [];
  const service = new EnqueteService(
    fakeRepository({
      findVotosByUserAndEnquete: async () => [{ id: 3, opcaoId: 8 }],
      deleteVoto: async (id) => apagados.push(id),
    })
  );
  const resultado = await service.votarNaOpcao(7, 1);
  assert.equal(resultado.action, 'created');
  assert.deepEqual(apagados, [3]);
});

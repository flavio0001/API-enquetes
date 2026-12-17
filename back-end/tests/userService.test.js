import { test } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcrypt';
import { UserService } from '../src/services/userService.js';

function fakeRepository(overrides = {}) {
  return {
    findByEmailOrUsername: async () => null,
    findUserTypeByName: async (nome) => ({ id: nome === 'ADMINISTRADOR' ? 1 : 2, nome }),
    create: async (data) => ({ id: 10, ...data }),
    findByEmail: async () => null,
    ...overrides,
  };
}

test('cadastro sem campos obrigatorios e recusado', async () => {
  const service = new UserService(fakeRepository());
  await assert.rejects(
    () => service.registerUser({ email: 'a@b.com' }),
    /Todos os campos são obrigatórios/
  );
});

test('cadastro com e-mail ou usuario ja em uso e recusado', async () => {
  const service = new UserService(
    fakeRepository({ findByEmailOrUsername: async () => ({ id: 1 }) })
  );
  await assert.rejects(
    () => service.registerUser({ username: 'flavio', email: 'a@b.com', password: '123456' }),
    /já estão em uso/
  );
});

test('cadastro valido cria cliente com senha criptografada', async () => {
  let criado;
  const service = new UserService(
    fakeRepository({
      create: async (data) => {
        criado = data;
        return { id: 10, ...data };
      },
    })
  );
  const resultado = await service.registerUser({
    username: 'flavio',
    email: 'FLAVIO@EXEMPLO.COM',
    password: 'senha-segura',
  });
  assert.equal(resultado.userId, 10);
  assert.equal(criado.email, 'flavio@exemplo.com');
  assert.notEqual(criado.password, 'senha-segura');
  assert.equal(await bcrypt.compare('senha-segura', criado.password), true);
});

test('login de usuario inexistente e recusado', async () => {
  const service = new UserService(fakeRepository());
  await assert.rejects(
    () => service.loginUser({ email: 'nada@b.com', password: '123456' }),
    /Usuário não encontrado/
  );
});

test('login de usuario desativado e recusado', async () => {
  const service = new UserService(
    fakeRepository({
      findByEmail: async () => ({ id: 1, ativo: false, tipo: { nome: 'CLIENTE' } }),
    })
  );
  await assert.rejects(
    () => service.loginUser({ email: 'a@b.com', password: '123456' }),
    /desativado/
  );
});

test('login com senha errada e recusado', async () => {
  const hash = await bcrypt.hash('senha-certa', 4);
  const service = new UserService(
    fakeRepository({
      findByEmail: async () => ({
        id: 1,
        username: 'flavio',
        email: 'a@b.com',
        password: hash,
        ativo: true,
        tipoId: 2,
        tipo: { nome: 'CLIENTE' },
      }),
    })
  );
  await assert.rejects(
    () => service.loginUser({ email: 'a@b.com', password: 'senha-errada' }),
    /Credenciais inválidas/
  );
});

test('login valido retorna token e dados sem senha', async () => {
  const hash = await bcrypt.hash('senha-certa', 4);
  const service = new UserService(
    fakeRepository({
      findByEmail: async () => ({
        id: 1,
        username: 'flavio',
        email: 'a@b.com',
        password: hash,
        ativo: true,
        tipoId: 2,
        profileImage: null,
        tipo: { nome: 'CLIENTE' },
      }),
    })
  );
  const resultado = await service.loginUser({ email: 'a@b.com', password: 'senha-certa' });
  assert.ok(resultado.token);
  assert.equal(resultado.user.username, 'flavio');
  assert.equal(resultado.user.isAdmin, false);
  assert.equal(resultado.user.password, undefined);
});

import React from 'react';
import Layout from '../components/layout/Layout';

export default function ContactPage() {
  return (
    <Layout>
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Contato</h1>
      <p className="text-gray-700 mb-8">
        Quer falar sobre o Sistema de Enquetes, sugerir uma melhoria ou
        conversar sobre um projeto? É só chamar.
      </p>

      <section aria-labelledby="desenvolvedor" className="mb-8">
        <h2 id="desenvolvedor" className="text-xl font-semibold text-gray-900 mb-2">
          Desenvolvedor
        </h2>
        <p className="text-gray-700">
          Flávio Santos, desenvolvedor de sistemas web completos, com foco
          em segurança e acessibilidade.
        </p>
      </section>

      <section aria-labelledby="canais" className="mb-8">
        <h2 id="canais" className="text-xl font-semibold text-gray-900 mb-2">
          Canais
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>
            E-mail:{' '}
            <a
              href="mailto:flaviosantosofmusic@gmail.com"
              className="text-blue-600 hover:underline"
            >
              flaviosantosofmusic@gmail.com
            </a>
          </li>
          <li>
            GitHub:{' '}
            <a
              href="https://github.com/flavio0001"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              github.com/flavio0001
            </a>
          </li>
        </ul>
      </section>

      <section aria-labelledby="sobre" className="mb-8">
        <h2 id="sobre" className="text-xl font-semibold text-gray-900 mb-2">
          Sobre este projeto
        </h2>
        <p className="text-gray-700">
          O Sistema de Enquetes foi desenvolvido como peça de portfólio, com
          backend em Node.js e Prisma, frontend em React, testes
          automatizados e ambiente Docker. O código está aberto no GitHub
          para quem quiser conhecer a estrutura.
        </p>
      </section>

      <section aria-labelledby="resposta">
        <h2 id="resposta" className="text-xl font-semibold text-gray-900 mb-2">
          Resposta
        </h2>
        <p className="text-gray-700">
          Respondo em até dois dias úteis. Se for sobre uma enquete ou
          conteúdo do sistema, conta o que aconteceu com o máximo de
          detalhes que puder.
        </p>
      </section>
    </main>
    </Layout>
  );
}

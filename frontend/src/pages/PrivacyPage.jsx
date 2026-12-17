import React from 'react';

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacidade</h1>
      <section aria-labelledby="quais-dados-o-sistema-guarda" className="mb-8">
        <h2 id="quais-dados-o-sistema-guarda" className="text-xl font-semibold text-gray-900 mb-2">Quais dados o sistema guarda</h2>
        <p className="text-gray-700 mb-1">• Dados da conta: nome de usuário, e-mail e senha guardada de forma criptografada (nunca em texto puro). Foto de perfil, se você enviar uma.</p>
        <p className="text-gray-700 mb-1">• O que você faz no sistema: enquetes criadas, votos e comentários.</p>
        <p className="text-gray-700 mb-1">• Dados técnicos de acesso, como endereço IP e registros de erro, usados para segurança e funcionamento.</p>
      </section>
      <section aria-labelledby="para-que-os-dados-são-usados" className="mb-8">
        <h2 id="para-que-os-dados-são-usados" className="text-xl font-semibold text-gray-900 mb-2">Para que os dados são usados</h2>
        <p className="text-gray-700 mb-1">• Permitir seu login e o uso das funções do sistema.</p>
        <p className="text-gray-700 mb-1">• Mostrar suas enquetes, votos e comentários para a comunidade.</p>
        <p className="text-gray-700 mb-1">• Proteger o sistema contra abuso e tentativas de invasão.</p>
        <p className="text-gray-700 mb-1">• Os dados não são vendidos nem usados para publicidade.</p>
      </section>
      <section aria-labelledby="quem-vê-seus-dados" className="mb-8">
        <h2 id="quem-vê-seus-dados" className="text-xl font-semibold text-gray-900 mb-2">Quem vê seus dados</h2>
        <p className="text-gray-700 mb-1">• Seu nome de usuário, foto, enquetes e comentários são públicos dentro do sistema.</p>
        <p className="text-gray-700 mb-1">• Seu e-mail e sua senha não são exibidos para outros usuários.</p>
        <p className="text-gray-700 mb-1">• A administração do sistema pode acessar os dados para moderação e suporte.</p>
      </section>
      <section aria-labelledby="seus-direitos" className="mb-8">
        <h2 id="seus-direitos" className="text-xl font-semibold text-gray-900 mb-2">Seus direitos</h2>
        <p className="text-gray-700 mb-2">Você pode pedir, pelo e-mail flaviosantosofmusic@gmail.com:</p>
        <p className="text-gray-700 mb-1">• saber quais dados seus estão guardados;</p>
        <p className="text-gray-700 mb-1">• corrigir dados errados;</p>
        <p className="text-gray-700 mb-1">• excluir sua conta e seus dados.</p>
        <p className="text-gray-700 mb-2">Respondo em até dois dias úteis.</p>
      </section>
      <section aria-labelledby="demonstração" className="mb-8">
        <h2 id="demonstração" className="text-xl font-semibold text-gray-900 mb-2">Demonstração</h2>
        <p className="text-gray-700 mb-2">Este é um ambiente de demonstração de portfólio. Evite cadastrar dados sensíveis de verdade, porque a base pode ser apagada a qualquer momento.</p>
      </section>
      <section aria-labelledby="mudanças" className="mb-8">
        <h2 id="mudanças" className="text-xl font-semibold text-gray-900 mb-2">Mudanças</h2>
        <p className="text-gray-700 mb-2">Esta página pode ser atualizada. A versão válida é sempre a publicada aqui.</p>
      </section>
    </main>
  );
}

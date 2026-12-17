import React from 'react';

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Termos de Uso</h1>
      <section aria-labelledby="o-que-é-este-sistema" className="mb-8">
        <h2 id="o-que-é-este-sistema" className="text-xl font-semibold text-gray-900 mb-2">O que é este sistema</h2>
        <p className="text-gray-700 mb-2">O Sistema de Enquetes é um projeto de portfólio de Flávio Santos. Ele permite criar enquetes, votar, comentar e acompanhar resultados. Ao usar o sistema, você concorda com estes termos.</p>
      </section>
      <section aria-labelledby="sua-conta" className="mb-8">
        <h2 id="sua-conta" className="text-xl font-semibold text-gray-900 mb-2">Sua conta</h2>
        <p className="text-gray-700 mb-1">• Para criar enquetes e votar, você precisa de uma conta com nome de usuário, e-mail e senha.</p>
        <p className="text-gray-700 mb-1">• Você é responsável por manter sua senha em segredo e pelo que for feito com a sua conta.</p>
        <p className="text-gray-700 mb-1">• Não crie conta em nome de outra pessoa nem use dados falsos para se passar por alguém.</p>
      </section>
      <section aria-labelledby="uso-aceitável" className="mb-8">
        <h2 id="uso-aceitável" className="text-xl font-semibold text-gray-900 mb-2">Uso aceitável</h2>
        <p className="text-gray-700 mb-1">• Não publique conteúdo ilegal, ofensivo, discriminatório ou que viole direitos de terceiros.</p>
        <p className="text-gray-700 mb-1">• Não tente invadir, sobrecarregar ou prejudicar o sistema, nem acessar contas ou dados de outras pessoas.</p>
        <p className="text-gray-700 mb-1">• Enquetes, comentários e contas que quebrarem estas regras podem ser removidos pela administração, sem aviso prévio.</p>
      </section>
      <section aria-labelledby="conteúdo-que-você-publica" className="mb-8">
        <h2 id="conteúdo-que-você-publica" className="text-xl font-semibold text-gray-900 mb-2">Conteúdo que você publica</h2>
        <p className="text-gray-700 mb-1">• As enquetes e os comentários são de responsabilidade de quem os publicou.</p>
        <p className="text-gray-700 mb-1">• Ao publicar, você permite que esse conteúdo seja exibido no sistema para os outros usuários.</p>
      </section>
      <section aria-labelledby="demonstração-e-disponibilidade" className="mb-8">
        <h2 id="demonstração-e-disponibilidade" className="text-xl font-semibold text-gray-900 mb-2">Demonstração e disponibilidade</h2>
        <p className="text-gray-700 mb-1">• Este é um ambiente de demonstração. Os dados podem ser apagados ou o sistema pode sair do ar a qualquer momento, sem aviso.</p>
        <p className="text-gray-700 mb-1">• Não use este sistema para guardar informações importantes nem para decisões oficiais.</p>
      </section>
      <section aria-labelledby="mudanças" className="mb-8">
        <h2 id="mudanças" className="text-xl font-semibold text-gray-900 mb-2">Mudanças</h2>
        <p className="text-gray-700 mb-2">Estes termos podem ser atualizados. A versão válida é sempre a publicada nesta página.</p>
      </section>
      <section aria-labelledby="contato" className="mb-8">
        <h2 id="contato" className="text-xl font-semibold text-gray-900 mb-2">Contato</h2>
        <p className="text-gray-700 mb-2">Dúvidas sobre estes termos: flaviosantosofmusic@gmail.com</p>
      </section>
    </main>
  );
}

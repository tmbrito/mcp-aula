(function () {
  'use strict';

  /* ---------- Traduções ---------- */
  var textos = {
    pt: {
      'lang.label': 'Idioma',
      'nav.inicio': 'Início', 'nav.sobre': 'Sobre', 'nav.contato': 'Contato',
      'hero.etiqueta': 'Presença internacional',
      'hero.titulo': 'Conectando pessoas, ideias e culturas',
      'hero.texto': 'Uma página simples, elegante e pronta para qualquer idioma.',
      'hero.cta': 'Fale conosco',
      'sobre.titulo': 'Sobre',
      'sobre.p1': 'Somos uma equipe que acredita em fronteiras abertas. Trabalhamos com clientes e parceiros em diferentes países, sempre com comunicação clara e entrega de qualidade.',
      'sobre.p2': 'Troque este texto pela sua história, sua missão e o que torna o seu trabalho único.',
      'sobre.n1': 'países atendidos', 'sobre.n2': 'anos de experiência', 'sobre.n3': 'idiomas',
      'contato.titulo': 'Contato',
      'contato.texto': 'Envie uma mensagem e responderemos em até 48 horas.',
      'form.nome': 'Nome', 'form.email': 'E-mail', 'form.mensagem': 'Mensagem',
      'form.enviar': 'Enviar mensagem',
      'form.obrigatorio': 'Campo obrigatório.',
      'form.emailInvalido': 'Informe um e-mail válido.',
      'form.sucesso': 'Mensagem enviada! Obrigado pelo contato.',
      'rodape.direitos': 'Todos os direitos reservados.'
    },
    en: {
      'lang.label': 'Language',
      'nav.inicio': 'Home', 'nav.sobre': 'About', 'nav.contato': 'Contact',
      'hero.etiqueta': 'International presence',
      'hero.titulo': 'Connecting people, ideas and cultures',
      'hero.texto': 'A simple, elegant page ready for any language.',
      'hero.cta': 'Get in touch',
      'sobre.titulo': 'About',
      'sobre.p1': 'We are a team that believes in open borders. We work with clients and partners in different countries, always with clear communication and quality delivery.',
      'sobre.p2': 'Replace this text with your story, your mission and what makes your work unique.',
      'sobre.n1': 'countries served', 'sobre.n2': 'years of experience', 'sobre.n3': 'languages',
      'contato.titulo': 'Contact',
      'contato.texto': 'Send us a message and we will reply within 48 hours.',
      'form.nome': 'Name', 'form.email': 'Email', 'form.mensagem': 'Message',
      'form.enviar': 'Send message',
      'form.obrigatorio': 'This field is required.',
      'form.emailInvalido': 'Please enter a valid email.',
      'form.sucesso': 'Message sent! Thank you for reaching out.',
      'rodape.direitos': 'All rights reserved.'
    },
    es: {
      'lang.label': 'Idioma',
      'nav.inicio': 'Inicio', 'nav.sobre': 'Acerca de', 'nav.contato': 'Contacto',
      'hero.etiqueta': 'Presencia internacional',
      'hero.titulo': 'Conectando personas, ideas y culturas',
      'hero.texto': 'Una página simple, elegante y lista para cualquier idioma.',
      'hero.cta': 'Contáctanos',
      'sobre.titulo': 'Acerca de',
      'sobre.p1': 'Somos un equipo que cree en las fronteras abiertas. Trabajamos con clientes y socios de distintos países, siempre con comunicación clara y entrega de calidad.',
      'sobre.p2': 'Cambia este texto por tu historia, tu misión y lo que hace único tu trabajo.',
      'sobre.n1': 'países atendidos', 'sobre.n2': 'años de experiencia', 'sobre.n3': 'idiomas',
      'contato.titulo': 'Contacto',
      'contato.texto': 'Envía un mensaje y responderemos en un plazo de 48 horas.',
      'form.nome': 'Nombre', 'form.email': 'Correo electrónico', 'form.mensagem': 'Mensaje',
      'form.enviar': 'Enviar mensaje',
      'form.obrigatorio': 'Campo obligatorio.',
      'form.emailInvalido': 'Introduce un correo válido.',
      'form.sucesso': '¡Mensaje enviado! Gracias por escribirnos.',
      'rodape.direitos': 'Todos los derechos reservados.'
    }
  };
  var htmlLang = { pt: 'pt-BR', en: 'en', es: 'es' };

  var seletor = document.getElementById('idioma');
  var idiomaAtual = 'pt';

  function t(chave) {
    return (textos[idiomaAtual] && textos[idiomaAtual][chave]) || chave;
  }

  function aplicarIdioma(codigo) {
    if (!textos[codigo]) codigo = 'pt';
    idiomaAtual = codigo;
    document.documentElement.lang = htmlLang[codigo];
    seletor.value = codigo;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    try { localStorage.setItem('idioma', codigo); } catch (e) { /* ignora */ }
    // atualiza mensagens de erro já visíveis
    document.querySelectorAll('.campo.invalido').forEach(function (campo) {
      validarCampo(campo.querySelector('input, textarea'));
    });
    var status = document.getElementById('status');
    if (status.textContent) status.textContent = t('form.sucesso');
  }

  function idiomaInicial() {
    var salvo = null;
    try { salvo = localStorage.getItem('idioma'); } catch (e) { /* ignora */ }
    if (salvo && textos[salvo]) return salvo;
    var nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    return textos[nav] ? nav : 'en';
  }

  seletor.addEventListener('change', function () { aplicarIdioma(seletor.value); });

  /* ---------- Menu mobile ---------- */
  var botaoMenu = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');

  function alternarMenu(abrir) {
    menu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', String(abrir));
  }
  botaoMenu.addEventListener('click', function () {
    alternarMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') alternarMenu(false);
  });

  /* ---------- Formulário ---------- */
  var form = document.getElementById('form-contato');
  var status = document.getElementById('status');
  var reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validarCampo(input) {
    var campo = input.closest('.campo');
    var msg = '';
    var valor = input.value.trim();
    if (!valor) msg = t('form.obrigatorio');
    else if (input.type === 'email' && !reEmail.test(valor)) msg = t('form.emailInvalido');
    campo.classList.toggle('invalido', !!msg);
    campo.querySelector('.erro').textContent = msg;
    return !msg;
  }

  form.querySelectorAll('input, textarea').forEach(function (input) {
    input.addEventListener('blur', function () { validarCampo(input); });
    input.addEventListener('input', function () {
      if (input.closest('.campo').classList.contains('invalido')) validarCampo(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var ok = true;
    form.querySelectorAll('input, textarea').forEach(function (input) {
      if (!validarCampo(input)) ok = false;
    });
    if (!ok) return;
    // Aqui você integraria com seu back-end ou serviço de e-mail.
    status.textContent = t('form.sucesso');
    form.reset();
  });

  /* ---------- Início ---------- */
  document.getElementById('ano').textContent = new Date().getFullYear();
  aplicarIdioma(idiomaInicial());
})();

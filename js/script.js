(function () {
  'use strict';

  /* ---------- Traduções ---------- */
  var textos = {
    pt: {
      'lang.label': 'Idioma',
      'nav.inicio': 'Início', 'nav.sobre': 'Sobre', 'nav.eventos': 'Eventos', 'nav.contato': 'Contato',
      'eventos.titulo': 'Eventos',
      'eventos.texto': 'Feiras, congressos e encontros em que a Global já esteve presente.',
      'eventos.todos': 'Todos',
      'eventos.vazio': 'Nenhum evento encontrado.',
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
      'nav.inicio': 'Home', 'nav.sobre': 'About', 'nav.eventos': 'Events', 'nav.contato': 'Contact',
      'eventos.titulo': 'Events',
      'eventos.texto': 'Fairs, conferences and meetings where Global has taken part.',
      'eventos.todos': 'All',
      'eventos.vazio': 'No events found.',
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
      'nav.inicio': 'Inicio', 'nav.sobre': 'Acerca de', 'nav.eventos': 'Eventos', 'nav.contato': 'Contacto',
      'eventos.titulo': 'Eventos',
      'eventos.texto': 'Ferias, congresos y encuentros en los que Global ha participado.',
      'eventos.todos': 'Todos',
      'eventos.vazio': 'No se encontraron eventos.',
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

  /* ---------- Eventos ----------
     DADOS DE EXEMPLO: substitua pelos eventos reais da empresa.
     ano/mes: data do evento | tipo: chave de tipos | cidade e pais por idioma. */
  var tiposEvento = {
    feira:      { pt: 'Feira',      en: 'Fair',        es: 'Feria' },
    congresso:  { pt: 'Congresso',  en: 'Conference',  es: 'Congreso' },
    workshop:   { pt: 'Workshop',   en: 'Workshop',    es: 'Taller' },
    encontro:   { pt: 'Encontro',   en: 'Meetup',      es: 'Encuentro' }
  };

  var eventos = [
    { ano: 2026, mes: 9,  tipo: 'congresso', local: { pt: 'Lisboa, Portugal',        en: 'Lisbon, Portugal',        es: 'Lisboa, Portugal' },
      titulo: { pt: 'Congresso Internacional de Inovação', en: 'International Innovation Conference', es: 'Congreso Internacional de Innovación' } },
    { ano: 2026, mes: 4,  tipo: 'feira',     local: { pt: 'São Paulo, Brasil',       en: 'São Paulo, Brazil',       es: 'São Paulo, Brasil' },
      titulo: { pt: 'Feira Latino-Americana de Negócios', en: 'Latin American Business Fair', es: 'Feria Latinoamericana de Negocios' } },
    { ano: 2025, mes: 10, tipo: 'workshop',  local: { pt: 'Madri, Espanha',          en: 'Madrid, Spain',           es: 'Madrid, España' },
      titulo: { pt: 'Workshop de Comércio Exterior', en: 'Foreign Trade Workshop', es: 'Taller de Comercio Exterior' } },
    { ano: 2025, mes: 5,  tipo: 'feira',     local: { pt: 'Berlim, Alemanha',        en: 'Berlin, Germany',         es: 'Berlín, Alemania' },
      titulo: { pt: 'Feira Europeia de Tecnologia', en: 'European Technology Fair', es: 'Feria Europea de Tecnología' } },
    { ano: 2024, mes: 11, tipo: 'congresso', local: { pt: 'Nova York, EUA',          en: 'New York, USA',           es: 'Nueva York, EE. UU.' },
      titulo: { pt: 'Cúpula Global de Parcerias', en: 'Global Partnerships Summit', es: 'Cumbre Global de Alianzas' } },
    { ano: 2024, mes: 3,  tipo: 'encontro',  local: { pt: 'Cidade do México, México', en: 'Mexico City, Mexico',    es: 'Ciudad de México, México' },
      titulo: { pt: 'Encontro de Empreendedores', en: 'Entrepreneurs Meetup', es: 'Encuentro de Emprendedores' } },
    { ano: 2023, mes: 9,  tipo: 'feira',     local: { pt: 'Tóquio, Japão',           en: 'Tokyo, Japan',            es: 'Tokio, Japón' },
      titulo: { pt: 'Feira Ásia-Pacífico de Negócios', en: 'Asia-Pacific Business Fair', es: 'Feria Asia-Pacífico de Negocios' } },
    { ano: 2023, mes: 2,  tipo: 'workshop',  local: { pt: 'Dubai, Emirados Árabes',  en: 'Dubai, United Arab Emirates', es: 'Dubái, Emiratos Árabes' },
      titulo: { pt: 'Workshop de Expansão Internacional', en: 'International Expansion Workshop', es: 'Taller de Expansión Internacional' } }
  ];

  var anoFiltro = 'todos';

  function renderEventos() {
    var filtro = document.getElementById('filtro-eventos');
    var lista = document.getElementById('lista-eventos');
    var vazio = document.getElementById('eventos-vazio');

    // botões de filtro (Todos + anos, do mais recente ao mais antigo)
    var anos = [];
    eventos.forEach(function (ev) { if (anos.indexOf(ev.ano) === -1) anos.push(ev.ano); });
    anos.sort(function (a, b) { return b - a; });
    var opcoes = ['todos'].concat(anos);

    filtro.textContent = '';
    opcoes.forEach(function (op) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'filtro__botao';
      b.textContent = op === 'todos' ? t('eventos.todos') : String(op);
      b.setAttribute('aria-pressed', String(String(op) === String(anoFiltro)));
      b.addEventListener('click', function () { anoFiltro = op; renderEventos(); });
      filtro.appendChild(b);
    });

    // cards
    var visiveis = eventos
      .filter(function (ev) { return anoFiltro === 'todos' || ev.ano === anoFiltro; })
      .sort(function (a, b) { return (b.ano * 100 + b.mes) - (a.ano * 100 + a.mes); });

    var fmt = new Intl.DateTimeFormat(htmlLang[idiomaAtual], { month: 'long' });
    lista.textContent = '';
    visiveis.forEach(function (ev) {
      var li = document.createElement('li');
      li.className = 'evento';

      var data = document.createElement('div');
      data.className = 'evento__data';
      var mes = document.createElement('span');
      mes.textContent = fmt.format(new Date(ev.ano, ev.mes - 1, 1));
      var ano = document.createElement('strong');
      ano.textContent = ev.ano;
      data.appendChild(mes);
      data.appendChild(ano);

      var corpo = document.createElement('div');
      corpo.className = 'evento__corpo';
      var tipo = document.createElement('span');
      tipo.className = 'evento__tipo';
      tipo.textContent = tiposEvento[ev.tipo][idiomaAtual];
      var h3 = document.createElement('h3');
      h3.textContent = ev.titulo[idiomaAtual];
      var local = document.createElement('p');
      local.textContent = '📍 ' + ev.local[idiomaAtual];
      corpo.appendChild(tipo);
      corpo.appendChild(h3);
      corpo.appendChild(local);

      li.appendChild(data);
      li.appendChild(corpo);
      lista.appendChild(li);
    });
    vazio.hidden = visiveis.length > 0;
  }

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
    renderEventos();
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

// Gera as páginas HTML estáticas a partir de conteudo.mjs.  Uso: node tools/build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { clinica as c, horarios, equipe, depoimentos, tratamentos } from './conteudo.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const ANO = Math.max(2027, new Date().getFullYear());
// Muda quando o CSS/JS muda, para o navegador não usar a versão antiga em cache
const versao = (arq) => createHash('md5').update(readFileSync(RAIZ + arq)).digest('hex').slice(0, 8);
const V_CSS = versao('assets/css/style.css');
const V_JS = versao('assets/js/main.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const zap = (msg = 'Olá! Gostaria de agendar uma consulta. Meu nome é:') =>
  `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(msg)}`;
const EXT = 'target="_blank" rel="noopener"';

/* ---------- ícones ---------- */
const TOOTH = 'M11 5C7.700 5 5.500 7.600 5.500 11c0 2.600 1.200 4.200 1.900 6.500.8 2.700.9 9.500 3.300 9.500 2.700 0 1.900-7.500 5.300-7.500s2.600 7.500 5.300 7.500c2.400 0 2.500-6.800 3.300-9.500.7-2.300 1.900-3.900 1.900-6.500 0-3.400-2.200-6-5.500-6-2.100 0-3.300 1.200-5 1.200S13.100 5 11 5Z';
const DESENHOS = {
  implante: '<path d="M9.500 4C7 4 5.500 5.800 5.500 8.200c0 1.800.8 3.300 2 4.300h17c1.200-1 2-2.500 2-4.300C26.500 5.800 25 4 22.500 4c-2.800 0-3.800 1.100-6.500 1.100S12.300 4 9.500 4Z"/><path d="M12 15.500h8L18.800 26 16 29l-2.800-3Z"/><path d="M11.500 19h9M12.300 22.500h7.4"/>',
  protocolo: '<path d="M3.500 9c3.500 8.500 7.500 12.500 12.500 12.500S25 17.500 28.500 9"/><path d="M3.500 9c2.500 1.500 4 1.500 5.500 1 1 2.500 2.500 3 4 2.500 1 1.800 5 1.800 6 0 1.500.5 3 0 4-2.500 1.500.5 3 .5 5.500-1"/><path d="M9 18.500V27M23 18.500V27M14 21.500V28M18 21.500V28"/>',
  ortodontia: '<rect x="3.500" y="8" width="7.5" height="16" rx="3.500"/><rect x="12.250" y="7" width="7.5" height="18" rx="3.500"/><rect x="21" y="8" width="7.5" height="16" rx="3.500"/><path d="M2 16h28"/><path d="M5.500 14h3.5v4H5.500zM14.250 14h3.5v4h-3.5zM23 14h3.5v4H23z" fill="var(--icon-bg,#fff)"/>',
  lentes: `<path d="${TOOTH}" transform="translate(-2.500 1.500) scale(.94)"/><path d="M20 3.500c5.500-1 9.5 2.200 9.5 7.500 0 3-1.300 5-2.2 7.500"/>`,
  clareamento: `<path d="${TOOTH}" transform="translate(-1.500 4) scale(.86)"/><path d="M25.500 2v7M22 5.500h7M28.500 12v3M27 13.500h3"/>`,
  infantil: `<path d="${TOOTH}"/><path d="M12 11.500v.5M20 11.500v.5" stroke-width="2.4"/><path d="M12 15c2.200 2.400 5.800 2.400 8 0"/>`,
  canal: `<path d="${TOOTH}"/><path d="M11 23c.6-6 1.5-8.500 2.500-12h5c1 3.500 1.900 6 2.500 12"/>`,
  geral: '<circle cx="11" cy="11" r="7.500"/><circle cx="11" cy="11" r="3.500"/><path d="m16.500 16.500 4 4"/><path d="m20 20 8.500 8.500" stroke-width="3.200"/>',
};
const icone = (n, cls = 'ic-t') =>
  `<svg class="${cls}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DESENHOS[n]}</svg>`;

const ZAP_PATH = 'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.9-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200c0 1.300.9 2.5 1.1 2.700.1.2 1.900 2.900 4.500 4 1.700.7 2.300.8 3.100.7.500-.1 1.500-.6 1.7-1.200s.2-1.100.2-1.2-.3-.2-.5-.3Z';
const I = {
  zap: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ZAP_PATH}"/></svg>`,
  fone: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.700 21 3 13.300 3 5a2 2 0 0 1 2-2Z"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.800-7-11.500a7 7 0 0 1 14 0C19 15.200 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
  seta: '<svg class="ic ic-seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  insta: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r="1" fill="currentColor"/></svg>',
  face: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.700l.4-3.200h-3.100v-2c0-.9.300-1.6 1.600-1.6h1.7V4.300c-.3 0-1.300-.1-2.5-.1-2.4 0-4.100 1.5-4.100 4.200v2.400H7.5V14h2.7v8Z"/></svg>',
};
const estrelas = (n = 5) =>
  `<span class="stars" role="img" aria-label="${n} de 5 estrelas">${'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1.800 2.500 5.100 5.600.8-4.100 4 1 5.600-5-2.700-5 2.700 1-5.600-4.100-4 5.600-.8Z"/></svg>'.repeat(n)}</span>`;
const arco = (cls = 'arco') =>
  `<svg class="${cls}" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M6 8C70 36 210 40 294 6"/></svg>`;

const img = (base, larguras, [w, h], alt, { sizes = '100vw', base: b = '', eager = false, cls = '' } = {}) => {
  const pares = larguras.map((l) => (Array.isArray(l) ? l : [l, l]));
  const src = (l) => `${b}assets/img/${base}-${l}.webp`;
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(pares.at(-1)[0])}" srcset="${pares.map(([nome, real]) => `${src(nome)} ${real}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

/* ---------- dados estruturados ---------- */
const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hh = (n) => String(n).padStart(2, '0') + ':00';
const ldClinica = {
  '@type': 'Dentist',
  '@id': c.url + '#clinica',
  name: c.nomeCompleto,
  url: c.url,
  telephone: c.telefoneE164,
  image: c.url + 'assets/img/og-sorria-lucas.jpg',
  logo: c.url + 'assets/img/logo-sorria-lucas.webp',
  address: { '@type': 'PostalAddress', streetAddress: c.rua, addressLocality: c.cidade, addressRegion: c.uf, postalCode: c.cep, addressCountry: 'BR' },
  areaServed: c.cidade,
  hasMap: c.mapa,
  openingHoursSpecification: horarios.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dias.map((d) => DIAS[d]), opens: hh(h.abre), closes: hh(h.fecha) })),
  sameAs: [c.instagram, c.facebook],
};

/* ---------- estrutura comum ---------- */
function pagina({ base, caminho, titulo, desc, corpo, ld, preload = '', noindex = false }) {
  const url = c.url + caminho;
  const home = base === '' ? '' : base === '/' ? '/' : base;
  const ancora = (id) => `${home}#${id}`;
  const linkT = (t) => `${base}${t.slug}/`;
  const inicio = base || './';
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#ffffff">
<meta name="geo.region" content="BR-MT">
<meta name="geo.placename" content="${c.cidade}">
<meta property="og:locale" content="pt_BR">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.nome}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${c.url}assets/img/og-sorria-lucas.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/img/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${base}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${base}site.webmanifest">
<link rel="preload" href="${base}assets/fonts/urbanist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="${base}assets/css/style.css?v=${V_CSS}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld })}</script>
<script src="${base}assets/js/main.js?v=${V_JS}" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo">
  <i class="progresso" aria-hidden="true"></i>
  <div class="wrap topo-in">
    <a class="marca" href="${inicio}"><img src="${base}assets/img/logo-sorria-lucas.webp" width="250" height="77" alt="Sorria Lucas, clínica odontológica"></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span></span><span></span><span class="sr">Menu</span></button>
    <nav class="menu" id="menu" aria-label="Principal">
      <ul>
        <li><a href="${base === '' ? '#conteudo' : inicio}"${base === '' ? ' aria-current="page"' : ''}>Início</a></li>
        <li class="tem-sub">
          <a href="${ancora('tratamentos')}">Tratamentos</a>
          <ul class="sub">${tratamentos.map((t) => `<li><a href="${linkT(t)}">${icone(t.icone)}${t.nome}</a></li>`).join('')}</ul>
        </li>
        <li><a href="${ancora('clinica')}">A clínica</a></li>
        <li><a href="${ancora('equipe')}">Equipe</a></li>
        <li><a href="${ancora('depoimentos')}">Depoimentos</a></li>
        <li><a href="${ancora('contato')}">Contato</a></li>
      </ul>
      <a class="btn btn-p" href="${zap()}" ${EXT}>${I.zap}Agendar consulta</a>
    </nav>
  </div>
</header>
<main id="conteudo">
${corpo}
</main>
<footer class="rodape">
  <div class="wrap rodape-in">
    <div>
      <img src="${base}assets/img/logo-sorria-lucas.webp" width="250" height="77" alt="Sorria Lucas" loading="lazy">
      <p>Da nossa família para a sua.</p>
      <p class="redes">
        <a href="${c.instagram}" ${EXT} aria-label="Instagram">${I.insta}</a>
        <a href="${c.facebook}" ${EXT} aria-label="Facebook">${I.face}</a>
        <a href="${zap()}" ${EXT} aria-label="WhatsApp">${I.zap}</a>
      </p>
    </div>
    <nav aria-label="Tratamentos">
      <h2>Tratamentos</h2>
      <ul>${tratamentos.map((t) => `<li><a href="${linkT(t)}">${t.nome}</a></li>`).join('')}</ul>
    </nav>
    <div>
      <h2>Onde estamos</h2>
      <address>${c.rua}, ${c.bairro}<br>${c.cidade} – ${c.uf}, ${c.cep}<br><a href="tel:${c.telefoneE164}">${c.telefone}</a></address>
      <ul class="horas-r">${horarios.map((h) => `<li>${h.rotulo}: ${h.abre}h às ${h.fecha}h</li>`).join('')}</ul>
    </div>
    <div>
      <h2>Responsável técnica</h2>
      <p>${c.responsavel.nome}<br>${c.responsavel.titulo}<br>${c.responsavel.cro}</p>
    </div>
  </div>
  <div class="wrap rodape-base">
    <p>© <span data-ano>${ANO}</span> ${c.nome}. Todos os direitos reservados.</p>
    <p>Desenvolvido por <a href="https://superdental.com.br/" ${EXT}>SuperDental®</a></p>
  </div>
</footer>
<a class="zap-flut" href="${zap()}" ${EXT} aria-label="Falar pelo WhatsApp">${I.zap}</a>
<nav class="barra" aria-label="Contato rápido">
  <a href="tel:${c.telefoneE164}">${I.fone}<span>Ligar</span></a>
  <a href="${c.mapa}" ${EXT}>${I.pin}<span>Como chegar</span></a>
  <a class="barra-zap" href="${zap()}" ${EXT}>${I.zap}<span>Agendar consulta</span></a>
</nav>
</body>
</html>
`;
}

/* ---------- blocos ---------- */
const ondas = '<svg class="ondas" viewBox="0 0 600 300" fill="none" aria-hidden="true"><path d="M20 20c100 220 460 220 560 0"/><path d="M80 20c85 160 355 160 440 0"/><path d="M140 20c70 105 250 105 320 0"/></svg>';
const faixa = `<div class="faixa" aria-hidden="true"><div class="faixa-trilho">${[0, 1]
  .map(() => `<span>${tratamentos.map((t) => `<b>${t.nome}</b><svg viewBox="0 0 30 14" fill="none"><path d="M3 3c6 10 18 10 24 0"/></svg>`).join('')}</span>`)
  .join('')}</div></div>`;
const nota = `<a class="nota" href="${c.mapa}" ${EXT}><strong>${c.google.nota}</strong><span>${estrelas()}<small>${c.google.total} avaliações no Google</small></span></a>`;
const status = `<p class="status" data-horarios='${JSON.stringify(horarios.map(({ dias, abre, fecha }) => ({ dias, abre, fecha })))}' hidden><i></i><span></span></p>`;

function depoimentosBloco() {
  const iniciais = (nome) => nome.split(' ').filter((_, i, a) => i === 0 || i === a.length - 1).map((p) => p[0]).join('');
  return `<section class="sec depo" id="depoimentos" aria-labelledby="t-depo">
  <div class="wrap">
    <div class="cab cab-centro">
      <h2 id="t-depo">Quem já sorriu por aqui</h2>
      <p>A opinião de quem confiou o sorriso à nossa equipe.</p>
      ${nota}
    </div>
  </div>
  <div class="carrossel" data-carrossel aria-roledescription="carrossel" aria-label="Depoimentos de pacientes">
    <ul class="trilho" tabindex="0">${depoimentos
      .map((d) =>
        d.reservado
          ? `<li class="slide"><figure class="card-d reservado"><span class="ava">+</span><blockquote><p>Espaço reservado para um novo depoimento.</p></blockquote>${estrelas()}<figcaption>Em breve</figcaption></figure></li>`
          : `<li class="slide"><figure class="card-d"><span class="ava" aria-hidden="true">${iniciais(d.nome)}</span><blockquote><p>${esc(d.texto)}</p></blockquote>${d.estrelas ? estrelas(d.estrelas) : ''}<figcaption>${esc(d.nome)}${d.fonte ? `<small>via ${esc(d.fonte)}</small>` : ''}</figcaption></figure></li>`,
      )
      .join('')}</ul>
    <div class="ctrls">
      <button type="button" class="seta-btn" data-ant aria-label="Depoimento anterior">${I.seta}</button>
      <div class="pontos" data-pontos></div>
      <button type="button" class="seta-btn" data-pausa aria-label="Pausar rotação automática" aria-pressed="false"><svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="p-pausa" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.500z"/><path class="p-play" d="M8 5l11 7-11 7z"/></svg></button>
      <button type="button" class="seta-btn" data-prox aria-label="Próximo depoimento">${I.seta}</button>
    </div>
  </div>
</section>`;
}

function chamadaFinal(msg, titulo = 'Vamos cuidar do seu sorriso?') {
  return `<section class="sec final">
  <div class="wrap">
    <div class="final-painel revela">
      ${arco('arco arco-final')}
      <h2>${titulo}</h2>
      <p>Mande uma mensagem e a nossa equipe combina o melhor horário com você.</p>
      <div class="acoes">
        <a class="btn btn-sol btn-g" href="${zap(msg)}" ${EXT}>${I.zap}Agendar pelo WhatsApp</a>
        <a class="btn btn-linha-b btn-g" href="tel:${c.telefoneE164}">${I.fone}${c.telefone}</a>
      </div>
    </div>
  </div>
</section>`;
}

/* Vitrine do Instagram desenhada com a marca: não usa fotos, então não desatualiza */
function instagramBloco() {
  const mini = (cls, conteudo) => `<span class="ig-post ${cls}">${conteudo}</span>`;
  const posts = [
    mini('p-branco', icone('implante')),
    mini('p-sol', `<svg viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M8 12c10 18 34 18 44 0"/></svg>`),
    mini('p-claro', icone('clareamento')),
    mini('p-azul', icone('ortodontia')),
    mini('p-frase', 'Da nossa família para a sua'),
    mini('p-branco', icone('infantil')),
    mini('p-claro', icone('lentes')),
    mini('p-branco', `<img src="assets/img/icon-192.png" width="192" height="192" alt="" loading="lazy">`),
    mini('p-sol', icone('geral')),
  ].join('');
  const balao = (cls, d) => `<span class="ig-balao ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor">${d}</svg></span>`;
  return `<section class="sec insta" aria-labelledby="t-insta">
  <div class="wrap">
    <div class="ig-painel revela">
      <div class="ig-txt">
        <span class="ig-selo">${I.insta}${c.instagramUser}</span>
        <h2 id="t-insta">Acompanhe a gente <span class="sorriso">no Instagram${arco()}</span></h2>
        <p>É por lá que você conhece de perto a nossa clínica.</p>
        <ul class="ig-temas">
          <li>Dicas de cuidado</li>
          <li>Bastidores da clínica</li>
          <li>Novidades e horários</li>
        </ul>
        <a class="btn btn-sol btn-g" href="${c.instagram}" ${EXT}>${I.insta}Seguir no Instagram</a>
      </div>
      <div class="ig-palco">
        <a class="ig-fone" href="${c.instagram}" ${EXT} aria-label="Abrir o Instagram da Sorria Lucas">
          <span class="ig-perfil" aria-hidden="true">
            <span class="ig-avatar"><img src="assets/img/icon-192.png" width="192" height="192" alt="" loading="lazy"></span>
            <span><b>Sorria Lucas</b><small>${c.instagramUser}</small></span>
          </span>
          <span class="ig-grade" aria-hidden="true">${posts}</span>
          <span class="ig-seguir" aria-hidden="true">Seguir</span>
        </a>
        ${balao('b1', '<path d="M12 21S3 15.500 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300C21 15.500 12 21 12 21Z"/>')}
        ${balao('b2', '<path d="M12 3a9 8.500 0 0 0-7.400 13.400L3 21l5-1.300A9 8.500 0 1 0 12 3Z"/>')}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- página inicial ---------- */
function home() {
  const corpo = `<section class="hero">
  ${ondas}
  <div class="wrap hero-in">
    <div class="hero-txt">
      <h1><span class="sobre-t">Dentista em ${c.cidade}</span>
      <span class="grande">Da nossa família <span class="sorriso">para a sua.${arco()}</span></span></h1>
      <p class="lead">Do primeiro dentinho ao implante: cuidado acolhedor, especialistas e tudo o que o seu sorriso precisa em um só lugar.</p>
      <div class="acoes">
        <a class="btn btn-p btn-g" href="${zap()}" ${EXT}>${I.zap}Agende sua consulta</a>
        <a class="btn btn-linha btn-g" href="#tratamentos">Ver tratamentos</a>
      </div>
      ${nota}
    </div>
    <div class="hero-foto premio">
      <div class="janela">${img('premio-melhor-clinica', [480, 692], [692, 789], 'Representantes da Sorria Lucas com o troféu: 3º ano seguido como melhor clínica odontológica de Lucas do Rio Verde', { eager: true, sizes: '(max-width: 900px) 100vw, 460px' })}</div>
      <span class="selo" aria-hidden="true">${icone('infantil')}<span><b>Para toda a família</b><small>de crianças a adultos</small></span></span>
      ${status}
    </div>
  </div>
</section>

${faixa}

<section class="sec" id="tratamentos" aria-labelledby="t-trat">
  <div class="wrap">
    <div class="cab">
      <h2 id="t-trat">Tratamentos para cada fase da vida</h2>
      <p>Tudo o que você precisa em um só lugar.</p>
    </div>
    <ul class="bento">${tratamentos
      .map((t) => `<li class="revela b-${t.icone}"><a href="${t.slug}/">${icone(t.icone)}<span class="seta-c">${I.seta}</span><span class="bento-txt"><h3>${t.nome}</h3><p>${t.resumo}</p></span>${icone(t.icone, 'marca-dagua')}</a></li>`)
      .join('')}</ul>
  </div>
</section>

<section class="sec clinica" id="clinica" aria-labelledby="t-clin">
  <div class="wrap clinica-in">
    <div class="cab">
      <h2 id="t-clin">A clínica da família</h2>
      <p class="lead">A saúde começa pela boca. Aqui você é recebido com calma, do seu jeito, mesmo que faça tempo desde a última consulta.</p>
    </div>
    <div class="filme revela">
      <figure class="player" data-player>
        <video playsinline preload="none" poster="assets/video/sorria-lucas-apresentacao-poster.webp" width="720" height="1280" data-src="assets/video/sorria-lucas-apresentacao.mp4" aria-label="Vídeo de apresentação das unidades da Sorria Lucas"></video>
        <button type="button" class="play"><span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>Conheça a Sorria Lucas<small>Vídeo com som · 58 s</small></button>
      </figure>
    </div>
    <div class="clinica-txt">
      <ul class="difs">
        <li class="revela">${icone('infantil')}<div><h3>Tratamento em família</h3><p>Atendimento acolhedor, em que suas inseguranças e seus medos são compreendidos e respeitados.</p></div></li>
        <li class="revela">${icone('clareamento')}<div><h3>Tratamento ágil</h3><p>Uma forma de trabalhar moderna e eficiente, que valoriza o seu tempo.</p></div></li>
        <li class="revela">${icone('geral')}<div><h3>Equipe de especialistas</h3><p>Profissionais dedicados a cada área, sem você precisar ir a vários lugares.</p></div></li>
      </ul>
      <a class="link" href="${c.mapa}" ${EXT}>${I.pin}${c.rua}, ${c.cidade}${I.seta}</a>
    </div>
  </div>
</section>

<section class="sec equipe" id="equipe" aria-labelledby="t-eq">
  <div class="wrap">
    <div class="cab">
      <h2 id="t-eq">Quem cuida de você</h2>
      <p>Nossa equipe, com nome, especialidade e registro profissional.</p>
    </div>
    <ul class="pros">${equipe
      .map(
        (p) => `<li class="revela">
      <div class="retrato">${img(p.foto, [300, 560], [560, 700], `${p.nome}, ${p.especialidade}, na Sorria Lucas`, { sizes: '(max-width: 700px) 90vw, 360px' })}</div>
      <div class="ficha-pro">
      <h3>${p.nome}</h3>
      <p class="esp">${p.especialidade}${p.funcao ? ` · ${p.funcao}` : ''}</p>
      <p class="frase">${p.frase}</p>
      <p class="cro">${p.cro ?? 'CRO-MT a confirmar'}</p>
      </div>
    </li>`,
      )
      .join('')}</ul>
  </div>
</section>

${depoimentosBloco()}

${instagramBloco()}

<section class="sec contato" id="contato" aria-labelledby="t-cont">
  <div class="wrap">
    <div class="cab cab-centro">
      <h2 id="t-cont">Venha nos visitar</h2>
      <p>Estamos na Avenida Mato Grosso, prontos para receber você e a sua família.</p>
    </div>
    <div class="visita">
      <div class="mapa" data-mapa="${esc(c.mapaEmbed)}">
        <a href="${c.mapa}" ${EXT}>${I.pin}Abrir mapa da Sorria Lucas</a>
      </div>
      <div class="ficha">
        ${status}
        <div class="local">
          <span class="pino">${I.pin}</span>
          <address><b>${c.rua}</b>${c.bairro}, ${c.cidade} – ${c.uf}<br>CEP ${c.cep}</address>
        </div>
        <table class="horas"><caption class="sr">Horário de atendimento</caption><tbody>${horarios
          .map((h) => `<tr data-dias="${h.dias.join(',')}"><th scope="row">${h.rotulo}</th><td>${h.abre}h às ${h.fecha}h</td></tr>`)
          .join('')}</tbody></table>
        <a class="btn btn-sol btn-g" href="${c.mapa}" ${EXT}>${I.pin}Traçar rota</a>
        <div class="ficha-contatos">
          <a class="btn btn-linha-b" href="${zap()}" ${EXT}>${I.zap}WhatsApp</a>
          <a class="btn btn-linha-b" href="tel:${c.telefoneE164}">${I.fone}${c.telefone}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

  return pagina({
    base: '',
    caminho: '',
    titulo: 'Dentista em Lucas do Rio Verde | Sorria Lucas Odontologia',
    desc: 'Clínica odontológica da família em Lucas do Rio Verde-MT: implantes, ortodontia, lentes de contato dental, clareamento e odontopediatria. Agende pelo WhatsApp.',
    preload: `<link rel="preload" as="image" href="assets/img/premio-melhor-clinica-692.webp" imagesrcset="assets/img/premio-melhor-clinica-480.webp 480w, assets/img/premio-melhor-clinica-692.webp 692w" imagesizes="(max-width: 900px) 100vw, 460px">\n`,
    ld: [ldClinica, { '@type': 'WebSite', '@id': c.url + '#site', url: c.url, name: c.nome, inLanguage: 'pt-BR' }],
    corpo,
  });
}

/* ---------- páginas de tratamento ---------- */
function tratamentoPagina(t) {
  const msg = `Olá! Gostaria de agendar uma avaliação sobre ${t.titulo.toLowerCase()}. Meu nome é:`;
  const outros = tratamentos.filter((o) => o !== t);
  const fundoFaq = t.tipos ? ' alt' : '';
  const corpo = `<section class="hero hero-int">
  ${ondas}
  <div class="wrap hero-in">
    <div class="hero-txt">
      <nav class="trilha" aria-label="Você está em"><a href="../">Início</a><span>/</span><a href="../#tratamentos">Tratamentos</a><span>/</span><b aria-current="page">${t.nome}</b></nav>
      <h1><span class="grande">${t.titulo} <span class="sorriso">em ${c.cidade}${arco()}</span></span></h1>
      <p class="lead">${t.chamada}</p>
      <div class="acoes">
        <a class="btn btn-p btn-g" href="${zap(msg)}" ${EXT}>${I.zap}Agendar avaliação</a>
        <a class="btn btn-linha btn-g" href="#como">Como funciona</a>
      </div>
      ${nota}
    </div>
    <div class="hero-foto">
      ${
        t.foto
          ? `<div class="janela">${img(t.foto[0], t.foto[1], t.foto[2], t.foto[3], { base: '../', eager: true, sizes: '(max-width: 900px) 100vw, 600px' })}</div>`
          : `<div class="janela arte">${icone(t.icone, 'ic-t')}</div>`
      }
      <span class="selo" aria-hidden="true">${icone(t.icone)}<span><b>${t.nome}</b><small>avaliação pelo WhatsApp</small></span></span>
      ${status}
    </div>
  </div>
</section>
${faixa}

<section class="sec">
  <div class="wrap">
    <div class="cab cab-centro"><h2>Quando é indicado</h2></div>
    <ul class="cartoes">${t.indicado.map((x) => `<li class="revela">${icone(t.icone)}<p>${x}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="sec alt" id="como">
  <div class="wrap">
    <div class="cab cab-centro"><h2>Como funciona</h2><p>Cada caso é único. Estas são as etapas mais comuns.</p></div>
    <ol class="etapas">${t.etapas.map(([h, p]) => `<li class="revela"><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  </div>
</section>
${
  t.tipos
    ? `<section class="sec"><div class="wrap"><div class="cab cab-centro"><h2>${t.tiposTitulo}</h2></div><ul class="tipos">${t.tipos.map(([h, p]) => `<li class="revela">${icone(t.icone)}<h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></div></section>`
    : ''
}
<section class="sec${fundoFaq}">
  <div class="wrap">
    <div class="cab cab-centro"><h2>Perguntas frequentes</h2><p>As informações desta página não substituem a avaliação presencial.</p></div>
    <div class="faq">${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div>
</section>

<section class="sec outros${t.tipos ? '' : ' alt'}">
  <div class="wrap">
    <div class="cab cab-centro"><h2>Outros tratamentos</h2></div>
    <ul>${outros.map((o) => `<li><a href="../${o.slug}/">${icone(o.icone)}<span>${o.nome}</span>${I.seta}</a></li>`).join('')}</ul>
  </div>
</section>
${chamadaFinal(msg)}`;

  const url = c.url + t.slug + '/';
  return pagina({
    base: '../',
    caminho: t.slug + '/',
    titulo: t.seoTitulo,
    desc: t.seoDesc,
    corpo,
    ld: [
      ldClinica,
      { '@type': 'WebPage', '@id': url, url, name: t.seoTitulo, about: { '@type': 'MedicalProcedure', name: t.titulo }, provider: { '@id': c.url + '#clinica' }, inLanguage: 'pt-BR' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: c.url }, { '@type': 'ListItem', position: 2, name: t.nome, item: url }] },
      { '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  });
}

/* ---------- saída ---------- */
const grava = (arq, txt) => writeFileSync(RAIZ + arq, txt, 'utf8');
grava('index.html', home());
for (const t of tratamentos) {
  mkdirSync(RAIZ + t.slug, { recursive: true });
  grava(`${t.slug}/index.html`, tratamentoPagina(t));
}
grava('404.html', pagina({
  base: '/', caminho: '404.html', noindex: true,
  titulo: 'Página não encontrada | Sorria Lucas', desc: 'Página não encontrada.',
  ld: [ldClinica],
  corpo: `<section class="hero hero-int">${ondas}<div class="wrap cab-centro"><h1><span class="grande">Página não <span class="sorriso">encontrada${arco()}</span></span></h1><p class="lead">O endereço mudou ou não existe mais. O seu sorriso continua em boas mãos.</p><div class="acoes"><a class="btn btn-p btn-g" href="/">Voltar ao início</a></div></div></section>`,
}));
const hoje = new Date().toISOString().slice(0, 10);
grava('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...tratamentos.map((t) => t.slug + '/')].map((p) => `  <url><loc>${c.url}${p}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}
</urlset>
`);
grava('robots.txt', `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${c.url}sitemap.xml\n`);
grava('site.webmanifest', JSON.stringify({ name: c.nomeCompleto, short_name: c.nome, lang: 'pt-BR', start_url: './', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff', icons: [192, 512].map((s) => ({ src: `assets/img/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2));
console.log(`OK: ${tratamentos.length + 2} páginas geradas.`);

(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raiz = document.documentElement;

  // Permite navegar abrindo o index.html direto do computador, sem servidor
  if (location.protocol === 'file:') {
    $$('a[href]').forEach((a) => {
      const h = a.getAttribute('href');
      const m = /^((?:\.\.?\/)?(?:[\w-]+\/)?|\.\.\/|\.\/)(#[\w-]*)?$/.exec(h);
      if (m && m[1]) a.setAttribute('href', m[1] + 'index.html' + (m[2] || ''));
    });
  }

  const ano = $('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();

  /* Topo, menu e botão flutuante */
  const topo = $('.topo');
  const flut = $('.zap-flut');
  const aoRolar = () => {
    const total = raiz.scrollHeight - innerHeight;
    topo.style.setProperty('--lido', total > 0 ? Math.min(1, scrollY / total) : 0);
    topo.classList.toggle('rolou', scrollY > 8);
    // Some no topo (já há botão) e no rodapé (para não cobrir texto)
    const noFim = innerHeight + scrollY > raiz.scrollHeight - 160;
    flut.classList.toggle('oculto', scrollY < 500 || noFim);
  };
  addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  const btn = $('.menu-btn');
  const menu = $('.menu');
  const abrir = (v) => {
    btn.setAttribute('aria-expanded', v);
    menu.classList.toggle('aberto', v);
    raiz.style.overflow = v ? 'hidden' : '';
  };
  btn.addEventListener('click', () => abrir(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => e.target.closest('a') && abrir(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && abrir(false));
  matchMedia('(min-width: 1021px)').addEventListener('change', () => abrir(false));

  /* Aberto agora (fuso de Lucas do Rio Verde) */
  const agora = () => {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cuiaba', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
        .formatToParts(new Date())
        .map((x) => [x.type, x.value]),
    );
    return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), hora: +p.hour + p.minute / 60 };
  };
  const { dia, hora } = agora();
  $$('.horas tr').forEach((tr) => tr.classList.toggle('hoje', tr.dataset.dias.split(',').includes(String(dia))));

  $$('.status').forEach((st) => {
    const horarios = JSON.parse(st.dataset.horarios);
    const de = (d) => horarios.find((h) => h.dias.includes(d));
    const hoje = de(dia);
    let texto;
    if (hoje && hora >= hoje.abre && hora < hoje.fecha) {
      st.classList.add('aberto');
      texto = `Aberto agora, até as ${hoje.fecha}h`;
    } else if (hoje && hora < hoje.abre) {
      texto = `Abrimos hoje às ${hoje.abre}h`;
    } else {
      let n = 1;
      while (!de((dia + n) % 7)) n++;
      const nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
      texto = `Abrimos ${n === 1 ? 'amanhã' : nomes[(dia + n) % 7]} às ${de((dia + n) % 7).abre}h`;
    }
    $('span', st).textContent = texto;
    st.hidden = false;
  });

  /* Carrossel de depoimentos */
  const car = $('[data-carrossel]');
  if (car) {
    const trilho = $('.trilho', car);
    const slides = $$('.slide', car);
    const pontos = $('[data-pontos]', car);
    const pausa = $('[data-pausa]', car);
    const total = slides.length;
    let atual = 1; // começa no segundo, para haver um cartão de cada lado
    let pausado = calmo;
    let visivel = false;
    let ocupado = false; // mouse, toque ou foco sobre o carrossel

    const centro = (li) => li.offsetLeft - (trilho.clientWidth - li.offsetWidth) / 2;
    const marcar = () => {
      slides.forEach((li, i) => li.classList.toggle('ativo', i === atual));
      $$('button', pontos).forEach((p, i) => p.setAttribute('aria-current', i === atual));
    };
    const ir = (i, suave = !calmo) => {
      atual = (i + total) % total;
      trilho.scrollTo({ left: centro(slides[atual]), behavior: suave ? 'smooth' : 'instant' });
      marcar();
    };
    pontos.replaceChildren(
      ...slides.map((_, i) => {
        const p = document.createElement('button');
        p.type = 'button';
        p.setAttribute('aria-label', `Ir para o depoimento ${i + 1}`);
        p.addEventListener('click', () => ir(i));
        return p;
      }),
    );
    slides.forEach((li, i) => li.addEventListener('click', () => i !== atual && ir(i)));
    let t;
    trilho.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const meio = trilho.scrollLeft;
        atual = slides.reduce((m, li, i) => (Math.abs(centro(li) - meio) < Math.abs(centro(slides[m]) - meio) ? i : m), 0);
        marcar();
      }, 90);
    }, { passive: true });
    $('[data-ant]', car).addEventListener('click', () => ir(atual - 1));
    $('[data-prox]', car).addEventListener('click', () => ir(atual + 1));
    pausa.setAttribute('aria-pressed', pausado);
    pausa.addEventListener('click', () => {
      pausado = !pausado;
      pausa.setAttribute('aria-pressed', pausado);
      pausa.setAttribute('aria-label', pausado ? 'Retomar rotação automática' : 'Pausar rotação automática');
    });
    ['pointerenter', 'focusin', 'touchstart'].forEach((ev) => trilho.addEventListener(ev, () => (ocupado = true), { passive: true }));
    ['pointerleave', 'focusout'].forEach((ev) => trilho.addEventListener(ev, () => (ocupado = false)));
    new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0.4 }).observe(car);
    setInterval(() => !pausado && visivel && !ocupado && !document.hidden && ir(atual + 1), 5500);
    new ResizeObserver(() => ir(atual, false)).observe(trilho);
  }

  /* Vídeo e mapa só carregam quando estão perto da tela */
  const perto = (el, fn, margem = '300px') => {
    if (!el) return;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        o.disconnect();
        fn();
      }
    }, { rootMargin: margem });
    o.observe(el);
  };

  /* Vídeo: só baixa quando a pessoa toca em assistir */
  const player = $('[data-player]');
  if (player) {
    const video = $('video', player);
    const play = $('.play', player);
    play.addEventListener('click', () => {
      video.src = video.dataset.src;
      video.controls = true;
      play.hidden = true;
      video.play().catch(() => {});
      video.focus();
    });
    new IntersectionObserver(([e]) => !e.isIntersecting && video.pause(), { threshold: 0.25 }).observe(player);
  }

  const mapa = $('[data-mapa]');
  perto(mapa, () => {
    const f = document.createElement('iframe');
    f.src = mapa.dataset.mapa;
    f.title = 'Mapa: Sorria Lucas, Av. Mato Grosso, 807 E, Lucas do Rio Verde';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.addEventListener('load', () => $('a', mapa)?.remove()); // o link é só a reserva enquanto o mapa não chega
    mapa.append(f);
    // O mapa do Google pode manter o tamanho antigo quando a tela muda de faixa: recarrega
    ['(max-width: 700px)', '(max-width: 900px)', '(min-width: 1021px) and (max-width: 1600px)'].forEach((q) =>
      matchMedia(q).addEventListener('change', () => (f.src = mapa.dataset.mapa)),
    );
  });

  /* Atraso em sequência nos itens de uma mesma lista */
  $$('.bento, .pros, .cartoes, .etapas, .tipos').forEach((lista) => [...lista.children].forEach((li, i) => li.style.setProperty('--atraso', `${(i % 3) * 0.1}s`)));

  /* Arco sob os títulos */
  if (!calmo) {
    const titulos = $$('.cab h2');
    const ot = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visto');
        ot.unobserve(e.target);
      }
    }), { threshold: 0.9 });
    raiz.classList.add('js');
    titulos.forEach((h) => ot.observe(h));
  }

  /* Efeitos que só fazem sentido com mouse */
  if (!calmo && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.bento a').forEach((el) =>
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
      }),
    );
    $$('.retrato').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
        el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`);
      });
      el.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach((p) => el.style.removeProperty(p)));
    });
  }

  /* Nota e total do Google contam ao aparecer */
  if (!calmo) {
    $$('.nota').forEach((nota) => {
      const num = $('strong', nota);
      const tot = $('small', nota);
      const final = parseFloat(num.textContent.replace(',', '.'));
      const [, total, resto] = /^(\d+)(.*)$/.exec(tot.textContent);
      const o = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        const ini = performance.now();
        const passo = (t) => {
          const k = 1 - (1 - Math.min(1, (t - ini) / 1100)) ** 3;
          num.textContent = (final * k).toFixed(1).replace('.', ',');
          tot.textContent = Math.round(total * k) + resto;
          if (k < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      });
      o.observe(nota);
    });
  }

  /* Revelação ao rolar */
  const itens = $$('.revela');
  if (itens.length && !calmo) {
    raiz.classList.add('js');
    const o = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        o.unobserve(e.target);
      }
    }), { rootMargin: '0px 0px -5% 0px' });
    itens.forEach((i) => o.observe(i));
  }

  /* Medição: mesmas contas do site anterior, carregadas depois da página e só no domínio real */
  if (/(^|\.)sorrialucas\.com\.br$/.test(location.hostname)) {
    const script = (src) => document.head.append(Object.assign(document.createElement('script'), { src, async: true }));
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-S55K3SEMZ1');
    window.gtag('config', 'AW-608870923');

    const fbq = (window.fbq = function () { fbq.callMethod ? fbq.callMethod(...arguments) : fbq.queue.push(arguments); });
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] });
    fbq('init', '833788057485222');
    fbq('track', 'PageView');

    let carregado = false;
    const carregar = () => {
      if (carregado) return;
      carregado = true;
      script('https://www.googletagmanager.com/gtag/js?id=G-S55K3SEMZ1');
      script('https://connect.facebook.net/en_US/fbevents.js');
    };
    addEventListener('load', () => setTimeout(carregar, 2500));
    ['pointerdown', 'keydown', 'scroll'].forEach((ev) => addEventListener(ev, carregar, { once: true, passive: true }));

    // Conversão do Google Ads ao clicar em qualquer link do WhatsApp
    document.addEventListener('click', (e) => {
      if (e.target.closest('a[href*="wa.me"]')) {
        carregar();
        window.gtag('event', 'conversion', { send_to: 'AW-608870923/LppYCILE7qAcEIvEqqIC' });
      }
    });
  }
})();

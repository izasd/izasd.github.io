(() => {
  "use strict";

  const D = window.PORTFOLIO;
  if (!D) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<p style="padding:2rem;font-family:sans-serif">Não encontrei o <code>data.js</code> (ou ele tem um erro de digitação). Abra o console do navegador (F12) para ver o problema.</p>'
    );
    return;
  }

  const raiz = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (v = "") =>
    String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slug = (s) =>
    String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const dois = (n) => String(n).padStart(2, "0");

  const CORES = ["lilas", "rosa", "menta", "manteiga", "ceu", "pessego"];
  const corDe = (cor, i) => (CORES.includes(cor) ? cor : CORES[i % CORES.length]);
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EXTERNO = 'target="_blank" rel="noopener noreferrer"';

  const svg = (conteudo, viewBox = "0 0 24 24") =>
    `<svg viewBox="${viewBox}" aria-hidden="true" focusable="false">${conteudo}</svg>`;
  const traco = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICON = {
    github: svg(
      '<path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>',
      "0 0 16 16"
    ),
    linkedin: svg(
      '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>'
    ),
    email: svg(`<rect x="3" y="5" width="18" height="14" rx="3" ${traco}/><path d="m4 7.5 8 5.5 8-5.5" ${traco}/>`),
    seta: svg(`<path d="M5 12h14m-5-5 5 5-5 5" ${traco}/>`),
    abaixo: svg(`<path d="M12 5v14m-6-6 6 6 6-6" ${traco}/>`),
    externo: svg(`<path d="M7 17 17 7M8 7h9v9" ${traco}/>`),
    baixar: svg(`<path d="M12 4v11m-5-5 5 5 5-5M5 20h14" ${traco}/>`),
    pessoa: svg(`<circle cx="12" cy="8" r="4" ${traco}/><path d="M4 21a8 8 0 0 1 16 0" ${traco}/>`),
    link: svg(
      `<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" ${traco}/>`
    ),
  };

  const tags = (lista = []) => `<ul class="tags">${lista.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

  let timerAviso;
  function aviso(msg) {
    const el = $("#aviso");
    el.textContent = msg;
    el.classList.add("mostrar");
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => el.classList.remove("mostrar"), 2200);
  }

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      return false;
    }
  }

  function confirmar(botao, texto) {
    const rotulo = botao.querySelector("span") || botao;
    if (!botao.dataset.rotulo) botao.dataset.rotulo = rotulo.textContent;
    rotulo.textContent = texto;
    clearTimeout(botao._timer);
    botao._timer = setTimeout(() => (rotulo.textContent = botao.dataset.rotulo), 2000);
  }

  function chuva(x, y, quantidade = 16) {
    if (semMovimento) return;
    const simbolos = ["✿", "♡", "✦", "❀", "✧"];
    const cores = ["--rosa-ink", "--lilas-ink", "--menta-ink", "--manteiga-ink", "--ceu-ink"];
    for (let k = 0; k < quantidade; k++) {
      const p = document.createElement("span");
      const ang = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 130;
      p.className = "particula";
      p.textContent = simbolos[k % simbolos.length];
      p.style.cssText = `left:${x}px;top:${y}px;color:var(${cores[k % cores.length]});font-size:${14 + Math.random() * 16}px;--x:${Math.cos(ang) * dist}px;--y:${Math.sin(ang) * dist}px;--rot:${(Math.random() - 0.5) * 240}deg`;
      p.addEventListener("animationend", () => p.remove());
      document.body.appendChild(p);
    }
  }

  const perfil = D.perfil || {};
  const R = D.recrutador || {};
  const nome = perfil.nome || "";
  const papeis = perfil.papeis || [];
  const projetos = (D.projetos || []).filter((p) => !p.oculto).map((p, i) => ({
    ...p,
    _i: i,
    _cor: corDe(p.cor, i),
    _id: "projeto-" + (p.id || slug(p.titulo || `projeto ${i + 1}`)),
  }));
  const destaques = [...projetos.filter((p) => p.destaque), ...projetos.filter((p) => !p.destaque)].slice(0, 3);
  const favorito = projetos.find((p) => p.destaque);
  const todasTechs = (() => {
    const vistas = new Map();
    [...projetos.flatMap((p) => p.stack || []), ...(D.habilidades || []).flatMap((g) => g.itens || [])].forEach((t) => {
      if (!vistas.has(t.toLowerCase())) vistas.set(t.toLowerCase(), t);
    });
    return [...vistas.values()];
  })();
  const techsProjetos = [...new Map(projetos.flatMap((p) => p.stack || []).map((t) => [t.toLowerCase(), t])).values()];
  const experiencias = D.experiencias || [];
  const formacao = D.formacao || D.trajetoria || [];
  const anos = projetos.map((p) => parseInt(p.ano, 10)).filter(Boolean);
  const desde = perfil.codandoDesde || (anos.length ? String(Math.min(...anos)) : "");

  document.title = nome ? `${nome} · portfólio` : "portfólio";
  $("#logo-nome").textContent = nome.toLowerCase();

  const botaoTema = $("#tema-btn");

  function aplicarTema(tema, salvar = true) {
    raiz.dataset.tema = tema;
    $('meta[name="theme-color"]').content = tema === "noite" ? "#17121F" : "#FFF8F1";
    botaoTema.setAttribute("aria-pressed", String(tema === "noite"));
    if (salvar) {
      try {
        localStorage.setItem("tema", tema);
      } catch {}
    }
  }

  function alternarTema(origem) {
    const novo = raiz.dataset.tema === "noite" ? "dia" : "noite";
    if (!document.startViewTransition || semMovimento) {
      aplicarTema(novo);
      return novo;
    }
    const r = origem.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    raiz.classList.add("trocando-tema");
    const transicao = document.startViewTransition(() => aplicarTema(novo));
    transicao.ready
      .then(() =>
        raiz.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
    transicao.finished.finally(() => raiz.classList.remove("trocando-tema"));
    return novo;
  }

  aplicarTema(raiz.dataset.tema === "noite" ? "noite" : "dia", false);
  botaoTema.addEventListener("click", () => alternarTema(botaoTema));

  const redes = [
    perfil.github && { href: perfil.github, nome: "GitHub", icone: ICON.github, externo: true },
    perfil.linkedin && { href: perfil.linkedin, nome: "LinkedIn", icone: ICON.linkedin, externo: true },
    perfil.email && { href: `mailto:${perfil.email}`, nome: "E-mail", icone: ICON.email, externo: false },
  ].filter(Boolean);

  let ordem = 0;
  const passo = () => `style="--i:${ordem++}"`;
  const hero = $("#hero-texto");
  if (nome.length > 10) hero.classList.add("nome-longo");

  const numeros = [
    techsProjetos.length && { rotulo: "tecnologias", valor: techsProjetos.length, contar: true },
    desde && { rotulo: "codando desde", valor: desde },
  ].filter(Boolean);

  hero.innerHTML = `
    ${perfil.status ? `<p class="status" ${passo()}><span class="ponto" aria-hidden="true"></span>${esc(perfil.status)}</p>` : ""}
    <h1 class="titulo" ${passo()}>
      <span class="ola">${esc(perfil.saudacao || "oi, eu sou")}</span>
      <span class="nome">${esc(nome)}<span class="nome-flor" aria-hidden="true">✿</span></span>
    </h1>
    ${papeis.length ? `<p class="papeis" ${passo()}>${papeis.map((x) => esc(x)).join('<span aria-hidden="true">✦</span>')}</p>` : ""}
    ${perfil.bio ? `<p class="bio" ${passo()}>${esc(perfil.bio)}</p>` : ""}
    <div class="acoes" ${passo()}>
      <a class="btn btn-primario" href="#projetos">ver projetos ${ICON.abaixo}</a>
      <button class="btn" type="button" data-abrir-recrutador>⏱ resumo em 30s</button>
      ${perfil.curriculo ? `<a class="btn" href="${esc(perfil.curriculo)}" download>${ICON.baixar} currículo</a>` : ""}
    </div>
    <div class="hero-rodape" ${passo()}>
      ${
        numeros.length
          ? `<dl class="numeros">${numeros
              .map(
                (n) =>
                  `<div><dt>${n.rotulo}</dt><dd ${n.contar ? `data-contar="${n.valor}"` : ""}>${n.contar ? dois(n.valor) : esc(n.valor)}</dd></div>`
              )
              .join("")}</dl>`
          : ""
      }
      ${numeros.length && redes.length ? '<span class="divisor" aria-hidden="true"></span>' : ""}
      ${
        redes.length
          ? `<div class="redes">${redes
              .map(
                (r) =>
                  `<a class="icon-btn" href="${esc(r.href)}" ${r.externo ? EXTERNO : ""} aria-label="${r.nome}" title="${r.nome}">${r.icone}</a>`
              )
              .join("")}</div>`
          : ""
      }
    </div>
  `;

  if (!semMovimento) {
    $$("[data-contar]", hero).forEach((el) => {
      const alvo = Number(el.dataset.contar);
      const inicio = performance.now() + 550;
      el.textContent = "00";
      const quadro = (t) => {
        const k = Math.min(1, Math.max(0, (t - inicio) / 1300));
        el.textContent = dois(Math.round(alvo * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(quadro);
      };
      requestAnimationFrame(quadro);
    });
  }

  $("#hero-arte").innerHTML = `
    <div class="avatar-wrap">
      <button class="avatar" type="button" aria-label="uma surpresinha ✿">
        ${
          perfil.foto
            ? `<img src="${esc(perfil.foto)}" alt="">`
            : `<span class="avatar-emoji" aria-hidden="true">${esc(perfil.emoji || "✿")}</span>`
        }
      </button>
      ${(perfil.stickers || [])
        .slice(0, 4)
        .map((s, i) => `<span class="sticker s${i}">${esc(s)}</span>`)
        .join("")}
      <span class="brilho b-1" aria-hidden="true">✦</span>
      <span class="brilho b-2" aria-hidden="true">✦</span>
      <span class="brilho b-3" aria-hidden="true">✧</span>
    </div>
  `;

  $(".avatar").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    chuva(e.detail ? e.clientX : r.left + r.width / 2, e.detail ? e.clientY : r.top + r.height / 2);
  });

  const techsFita = D.tecnologias?.length ? D.tecnologias : todasTechs;
  if (techsFita.length) {
    const fita = (lista) => {
      let repetida = [...lista];
      while (repetida.length < 14) repetida = repetida.concat(lista);
      const itens = repetida.map((t) => `<span>${esc(t)}</span><span class="flor">✿</span>`).join("");
      return `<div class="trilho">${itens}${itens}</div>`;
    };
    $("#fitas").innerHTML = `
      <div class="fita fita-tras">${fita([...techsFita].reverse())}</div>
      <div class="fita fita-frente">${fita(techsFita)}</div>`;
  } else {
    $("#fitas").hidden = true;
  }

  const metaDe = (p) => [p.categoria, p.ano].filter(Boolean).map(esc).join(" · ");
  const tipoEstado = (s) => {
    const t = slug(s);
    return t.includes("produc") ? "producao" : t.includes("andamento") ? "andamento" : "concluido";
  };
  const estado = (s) => (s ? `<span class="estado" data-tipo="${tipoEstado(s)}"><i aria-hidden="true"></i>${esc(s)}</span>` : "");

  const capa = (p, extra = "") => `
    <div class="capa ${p.imagem ? "tem-imagem" : ""} ${extra}">
      <span class="janela" aria-hidden="true"><i></i><i></i><i></i></span>
      ${
        p.imagem
          ? `<img src="${esc(p.imagem)}" alt="Tela do projeto ${esc(p.titulo)}" loading="lazy">`
          : `<span class="capa-emoji" aria-hidden="true">${esc(p.emoji || "✿")}</span>`
      }
    </div>`;

  const card = (p) => {
    const l = p.links || {};
    return `
    <article class="card reveal" data-cor="${p._cor}" data-categoria="${esc(p.categoria || "")}" style="--d:${(p._i % 3) * 90}ms">
      ${capa(p)}
      ${p === favorito ? '<span class="selo">✦ favorito</span>' : ""}
      <div class="card-corpo">
        <div class="card-meta"><p class="meta">${metaDe(p)}</p>${estado(p.status)}</div>
        <h3><button class="card-abrir" type="button" data-i="${p._i}">${esc(p.titulo)}</button></h3>
        <p class="card-desc">${esc(p.resumo || "")}</p>
        ${p.impacto ? `<p class="card-impacto"><span aria-hidden="true">↗</span>${esc(p.impacto)}</p>` : ""}
        ${tags(p.stack)}
        <div class="card-pe">
          <span class="mais" aria-hidden="true">ver estudo de caso ${ICON.seta}</span>
          <span class="card-links">
            ${l.github ? `<a class="icon-btn" href="${esc(l.github)}" ${EXTERNO} aria-label="Código de ${esc(p.titulo)} no GitHub" title="ver código">${ICON.github}</a>` : ""}
            ${l.demo ? `<a class="icon-btn" href="${esc(l.demo)}" ${EXTERNO} aria-label="Ver ${esc(p.titulo)} online" title="ver online">${ICON.externo}</a>` : ""}
          </span>
        </div>
      </div>
    </article>`;
  };

  const grade = $("#grade");
  grade.innerHTML = projetos.map(card).join("");
  grade.classList.toggle("duas-colunas", projetos.length <= 4 && projetos.length % 2 === 0);

  if (perfil.github) {
    grade.insertAdjacentHTML(
      "afterend",
      `<p class="mais-github">Essa é uma seleção dos meus projetos. Os outros estão no <a href="${esc(perfil.github)}" ${EXTERNO}>${ICON.github}GitHub ↗</a></p>`
    );
  }

  const categorias = [...new Set(projetos.map((p) => p.categoria).filter(Boolean))];
  const filtros = $("#filtros");
  if (categorias.length > 1 && projetos.length >= 6) {
    filtros.innerHTML = ["todos", ...categorias]
      .map((c, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-categoria="${esc(c)}">${esc(c)}</button>`)
      .join("");
    filtros.addEventListener("click", (e) => {
      const botao = e.target.closest(".chip");
      if (!botao || botao.getAttribute("aria-pressed") === "true") return;
      const cat = botao.dataset.categoria;
      const aplicar = () => {
        $$(".chip", filtros).forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
        $$(".card", grade).forEach((c) => {
          c.hidden = !(cat === "todos" || c.dataset.categoria === cat);
          if (!c.hidden) c.classList.add("visivel");
        });
      };
      if (document.startViewTransition && !semMovimento) document.startViewTransition(aplicar);
      else aplicar();
    });
  } else {
    filtros.hidden = true;
  }

  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !semMovimento) {
    raiz.classList.add("inclina");
    grade.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
      c.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
      c.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      c.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
    grade.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".card");
      if (c && !c.contains(e.relatedTarget)) ["--rx", "--ry"].forEach((v) => c.style.removeProperty(v));
    });
  }

  const modal = $("#modal");
  const conteudo = $("#modal-conteudo");
  let atual = -1;

  function abrir(i, atualizarLink = true, foco = null) {
    const p = projetos[i];
    if (!p) return;
    const jaAberto = modal.open;
    atual = i;
    const l = p.links || {};
    const anterior = projetos[(i - 1 + projetos.length) % projetos.length];
    const proximo = projetos[(i + 1) % projetos.length];
    modal.dataset.cor = p._cor;
    modal.dataset.id = p._id;

    conteudo.innerHTML = `
      ${capa(p, "capa-grande")}
      <div class="m-corpo">
        <div class="m-topo"><p class="meta">${metaDe(p)}</p>${estado(p.status)}</div>
        <h2 id="modal-titulo" tabindex="-1">${esc(p.titulo)}</h2>
        ${p.papel ? `<p class="m-papel">${ICON.pessoa}${esc(p.papel)}</p>` : ""}
        ${p.descricao || p.resumo ? `<p class="m-desc">${esc(p.descricao || p.resumo)}</p>` : ""}
        ${
          p.impacto
            ? `<div class="m-impacto"><span class="m-impacto-icone" aria-hidden="true">↗</span><div><small>resultado</small><strong>${esc(p.impacto)}</strong></div></div>`
            : ""
        }
        ${
          p.problema || p.solucao
            ? `<div class="m-colunas">
                ${p.problema ? `<div class="m-coluna"><h3>o problema</h3><p>${esc(p.problema)}</p></div>` : ""}
                ${p.solucao ? `<div class="m-coluna"><h3>a solução</h3><p>${esc(p.solucao)}</p></div>` : ""}
              </div>`
            : ""
        }
        ${
          p.destaques?.length
            ? `<div class="m-secao"><h3>o que eu fiz</h3><ul class="m-lista">${p.destaques.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>`
            : ""
        }
        ${
          p.arquitetura?.length
            ? `<div class="m-secao"><h3>arquitetura</h3><div class="arquitetura" role="list">${p.arquitetura
                .map(
                  (n, k) =>
                    `${k ? `<span class="cabo" aria-hidden="true" style="--k:${k}"><i></i></span>` : ""}<span class="no" role="listitem" data-cor="${CORES[(CORES.indexOf(p._cor) + k) % CORES.length]}">${esc(n)}</span>`
                )
                .join("")}</div></div>`
            : ""
        }
        ${p.stack?.length ? `<div class="m-secao"><h3>tecnologias</h3>${tags(p.stack)}</div>` : ""}
        ${p.aprendizado ? `<blockquote class="m-aprendi"><h3>o que eu aprendi</h3><p>${esc(p.aprendizado)}</p></blockquote>` : ""}
        ${
          p.imagens?.length
            ? `<div class="m-secao"><h3>telas</h3><div class="galeria">${p.imagens
                .map((src, k) => `<img src="${esc(src)}" alt="Tela ${k + 1} de ${esc(p.titulo)}" loading="lazy">`)
                .join("")}</div></div>`
            : ""
        }
        <div class="m-acoes">
          ${l.github ? `<a class="btn btn-primario" href="${esc(l.github)}" ${EXTERNO}>${ICON.github} ver código</a>` : ""}
          ${l.demo ? `<a class="btn" href="${esc(l.demo)}" ${EXTERNO}>${ICON.externo} ver online</a>` : ""}
          <button class="btn btn-leve" type="button" data-copiar-link>${ICON.link}<span>copiar link deste projeto</span></button>
        </div>
        ${p.nota ? `<p class="m-nota"><span aria-hidden="true">ⓘ</span>${esc(p.nota)}</p>` : ""}
        ${
          projetos.length > 1
            ? `<nav class="m-navegacao" aria-label="Outros projetos">
                <button class="m-nav-btn m-nav-ant" type="button" data-ir="${anterior._i}"><small>← anterior</small><span>${esc(anterior.titulo)}</span></button>
                <button class="m-nav-btn m-nav-prox" type="button" data-ir="${proximo._i}"><small>próximo →</small><span>${esc(proximo.titulo)}</span></button>
              </nav>`
            : ""
        }
      </div>`;

    if (!jaAberto) {
      modal.showModal();
    } else {
      if (!semMovimento) {
        conteudo.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "ease-out" });
      }
      const alvo = foco ? $(foco === "proximo" ? ".m-nav-prox" : ".m-nav-ant", conteudo) : $("#modal-titulo");
      alvo?.focus({ preventScroll: true });
    }
    conteudo.scrollTop = 0;
    if (atualizarLink) history.replaceState(null, "", "#" + p._id);
  }

  const irPara = (delta) => modal.open && abrir((atual + delta + projetos.length) % projetos.length);

  grade.addEventListener("click", (e) => {
    const botao = e.target.closest(".card-abrir");
    if (botao) abrir(Number(botao.dataset.i));
  });

  conteudo.addEventListener("click", async (e) => {
    const ir = e.target.closest("[data-ir]");
    if (ir) {
      abrir(Number(ir.dataset.ir), true, ir.classList.contains("m-nav-prox") ? "proximo" : "anterior");
      return;
    }
    const botao = e.target.closest("[data-copiar-link]");
    if (!botao) return;
    const url = location.href.split("#")[0] + "#" + modal.dataset.id;
    if (await copiar(url)) confirmar(botao, "link copiado ✓");
    else window.prompt("Copie o link do projeto:", url);
  });

  modal.addEventListener("close", () => {
    if (location.hash.startsWith("#projeto-")) history.replaceState(null, "", location.pathname + location.search);
  });

  const rec = $("#recrutador");
  const recConteudo = $("#rec-conteudo");
  let timerRec;

  function abrirRecrutador(atualizarLink = true) {
    const fichas = [
      ["local", R.local],
      ["modalidade", R.modalidade],
      ["disponibilidade", R.disponibilidade],
      ["idiomas", R.idiomas],
    ].filter(([, v]) => v);
    const curso = formacao[0];
    const stack = R.stackPrincipal?.length ? R.stackPrincipal : todasTechs.slice(0, 6);

    recConteudo.innerHTML = `
      <div class="rec">
        <div class="rec-topo"><span>⏱ resumo em 30 segundos</span><span class="rec-tempo" id="rec-tempo" aria-hidden="true">30s</span></div>
        <div class="rec-barra" aria-hidden="true"><i></i></div>
        <h2 id="rec-titulo">${esc(nome)}</h2>
        ${papeis.length ? `<p class="rec-papeis">${papeis.map((x) => esc(x)).join(" · ")}</p>` : ""}
        ${perfil.status ? `<p class="status"><span class="ponto" aria-hidden="true"></span>${esc(perfil.status)}</p>` : ""}
        ${R.procuro ? `<p class="rec-procuro"><small>procuro</small>${esc(R.procuro)}</p>` : ""}
        ${
          fichas.length
            ? `<dl class="rec-fichas">${fichas
                .map(([k, v], i) => `<div class="ficha" data-cor="${CORES[(i + 1) % CORES.length]}"><dt>${k}</dt><dd>${esc(v)}</dd></div>`)
                .join("")}</dl>`
            : ""
        }
        ${
          experiencias.length
            ? `<div class="rec-secao"><h3>experiência</h3><ul class="rec-exp">${experiencias
                .slice(0, 3)
                .map(
                  (x, i) =>
                    `<li data-cor="${corDe(x.cor, i)}"><span class="rec-exp-ponto${x.atual ? " atual" : ""}" aria-hidden="true"></span><div><strong>${esc(
                      x.cargo
                    )}</strong><span>${esc([x.empresa, x.periodo].filter(Boolean).join(" · "))}</span></div></li>`
                )
                .join("")}</ul></div>`
            : ""
        }
        <div class="rec-duas">
          ${stack.length ? `<div class="rec-secao"><h3>stack principal</h3>${tags(stack)}</div>` : ""}
          ${
            curso
              ? `<div class="rec-secao"><h3>formação</h3><p class="rec-formacao">${esc(curso.titulo)}<span>${esc(
                  [curso.lugar, curso.periodo].filter(Boolean).join(" · ")
                )}</span></p></div>`
              : ""
          }
        </div>
        ${
          destaques.length
            ? `<div class="rec-secao"><h3>projetos em destaque</h3><ol class="rec-projetos">${destaques
                .map(
                  (p, k) => `
                  <li data-cor="${p._cor}">
                    <span class="rec-num">${dois(k + 1)}</span>
                    <div><strong>${esc(p.titulo)}</strong><small>${p.impacto ? `<b>↗ ${esc(p.impacto)}</b> · ` : ""}${esc((p.stack || []).slice(0, 3).join(", "))}</small></div>
                    <button class="btn btn-mini" type="button" data-ver-projeto="${p._i}">ver ${ICON.seta}</button>
                  </li>`
                )
                .join("")}</ol></div>`
            : ""
        }
        <div class="m-acoes">
          ${perfil.curriculo ? `<a class="btn btn-primario" href="${esc(perfil.curriculo)}" download>${ICON.baixar} baixar currículo</a>` : ""}
          ${perfil.email ? `<button class="btn ${perfil.curriculo ? "" : "btn-primario"}" type="button" data-copiar-email>${ICON.email}<span>copiar e-mail</span></button>` : ""}
          ${perfil.linkedin ? `<a class="btn" href="${esc(perfil.linkedin)}" ${EXTERNO}>${ICON.linkedin} LinkedIn</a>` : ""}
          ${perfil.github ? `<a class="btn" href="${esc(perfil.github)}" ${EXTERNO}>${ICON.github} GitHub</a>` : ""}
        </div>
      </div>`;

    $$("dialog[open]").forEach((d) => d !== rec && d.close());
    if (!rec.open) rec.showModal();
    recConteudo.scrollTop = 0;
    if (atualizarLink) history.replaceState(null, "", "#resumo");

    let restante = 30;
    const tempo = $("#rec-tempo");
    clearInterval(timerRec);
    timerRec = setInterval(() => {
      restante--;
      tempo.textContent = restante > 0 ? `${restante}s` : "pronto ✓ obrigado pelo seu tempo ♡";
      if (restante <= 0) clearInterval(timerRec);
    }, 1000);
  }

  recConteudo.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ver-projeto]");
    if (!b) return;
    rec.close();
    abrir(Number(b.dataset.verProjeto));
  });

  rec.addEventListener("close", () => {
    clearInterval(timerRec);
    if (location.hash === "#resumo") history.replaceState(null, "", location.pathname + location.search);
  });

  const terminal = $("#terminal");
  const termCorpo = $("#term-corpo");
  const termSaida = $("#term-saida");
  const termInput = $("#term-input");
  const usuario = slug(nome) || "visitante";
  const T = (cor, html) => `<span class="t-${cor}">${html}</span>`;
  const PROMPT = `${T("rosa", esc(usuario))}${T("fraco", "@")}${T("lilas", "portfolio")}${T("fraco", ":")}${T("ceu", "~")}${T("fraco", "$")}`;
  const cmdLink = (cmd, rotulo = esc(cmd)) => `<button type="button" class="t-link" data-cmd="${esc(cmd)}">${rotulo}</button>`;

  $("#term-prompt").innerHTML = PROMPT;
  $("#term-titulo").textContent = `${usuario}@portfolio: ~`;
  termInput.setAttribute("aria-label", "Digite um comando do terminal");

  let historico = [];
  let posHist = 0;
  let ocupado = false;
  let interagiu = false;

  function escrever(html, classe = "") {
    const linha = document.createElement("div");
    if (classe) linha.className = classe;
    linha.innerHTML = html;
    termSaida.appendChild(linha);
    termCorpo.scrollTop = termCorpo.scrollHeight;
    return linha;
  }

  function neofetch() {
    const p = (s) => T("rosa", s);
    const m = (s) => T("menta", s);
    const arte = [
      p("     _   _"),
      p("   _(_)_(_)_"),
      p("  (_)_ ") + T("manteiga", "@") + p(" _(_)"),
      p("    (_) (_)"),
      m("       |"),
      m("     \\ | /"),
      m("      \\|/"),
    ].join("\n");
    const nDestaques = projetos.filter((x) => x.destaque).length;
    const atual = experiencias.find((x) => x.atual);
    const info = [
      ["papel", papeis[0]],
      ["foco", papeis.slice(1).join(" · ")],
      ["atual", atual ? `${atual.cargo} @ ${atual.empresa}` : ""],
      ["stack", (R.stackPrincipal?.length ? R.stackPrincipal : todasTechs.slice(0, 5)).join(", ")],
      ["projetos", projetos.length ? `${projetos.length}${nDestaques ? ` (${nDestaques} em destaque)` : ""}` : ""],
      ["uptime", desde ? `codando desde ${desde}` : ""],
      ["local", R.local],
      ["idiomas", R.idiomas],
      ["status", perfil.status],
    ].filter(([, v]) => v);
    escrever(
      `<pre class="t-arte">${arte}</pre><div><div>${T("rosa", esc(usuario))}${T("fraco", "@")}${T("lilas", "portfolio")}</div><div class="t-fraco">${"-".repeat(usuario.length + 10)}</div><div class="t-tabela">${info
        .map(([k, v]) => `${T("lilas", k)}<span>${esc(v)}</span>`)
        .join("")}</div><div class="t-blocos" aria-hidden="true">${CORES.map((c) => `<i style="background:var(--t-${c})"></i>`).join("")}</div></div>`,
      "t-neofetch"
    );
  }

  async function sudo(args) {
    if (!/contrat|hire/.test(args.join(" ").toLowerCase())) {
      escrever(
        `${T("rosa", `${esc(usuario)} não está no arquivo sudoers.`)} este incidente será reportado ✿ ${T("fraco", "(tente:")} ${cmdLink("sudo contratar")}${T("fraco", ")")}`
      );
      return;
    }
    escrever(`${T("fraco", "[sudo] senha para recrutador:")} ********`);
    await espera(semMovimento ? 0 : 700);
    escrever(T("menta", "✓ permissão concedida"));
    await espera(semMovimento ? 0 : 350);
    const barra = escrever("");
    for (let i = 0; i <= 20; i++) {
      barra.innerHTML = `${T("lilas", "preparando contratação")} [${T("rosa", "=".repeat(i))}${" ".repeat(20 - i)}] ${i * 5}%`;
      termCorpo.scrollTop = termCorpo.scrollHeight;
      await espera(semMovimento ? 0 : 55);
    }
    await espera(semMovimento ? 0 : 250);
    escrever(`${T("manteiga", "♡ ótima escolha!")} ${esc(nome)} vai adorar conversar com você.`, "t-espaco");
    if (perfil.email) {
      escrever(
        `próximo passo: <a href="mailto:${esc(perfil.email)}?subject=${encodeURIComponent("Oportunidade")}">${esc(perfil.email)}</a> ✿`
      );
    }
    const r = terminal.getBoundingClientRect();
    chuva(r.left + r.width / 2, r.top + r.height / 2, 30);
  }

  const COMANDOS = {
    help: [
      "mostra esta lista",
      () => {
        escrever(
          Object.entries(COMANDOS)
            .map(([c, [d]]) => `${cmdLink(c, T("manteiga", c))}<span>${esc(d)}</span>`)
            .join(""),
          "t-tabela t-espaco"
        );
        escrever(
          `${T("fraco", "dica: ↑ ↓ navegam no histórico, Tab completa, e tem um easter egg em")} ${cmdLink("sudo contratar")} 👀`,
          "t-espaco"
        );
      },
    ],
    neofetch: ["informações do sistema (no caso, eu ✿)", neofetch],
    whoami: [
      "quem sou eu",
      () => {
        escrever(`${T("forte", esc(nome))} ${T("fraco", "—")} ${esc(papeis.join(" · "))}`);
        if (perfil.bio) escrever(esc(perfil.bio));
        if (perfil.status) escrever(`${T("menta", "●")} ${esc(perfil.status)}`);
      },
    ],
    projetos: [
      "lista meus projetos",
      () => {
        escrever(
          projetos
            .map(
              (p, i) =>
                `${T("fraco", dois(i + 1))}${cmdLink(`abrir ${i + 1}`, esc(p.titulo))}<span class="t-so-largo t-fraco">${esc(
                  [p.categoria, p.ano].filter(Boolean).join(" · ")
                )}${p.destaque ? " " + T("manteiga", "✦") : ""}</span>`
            )
            .join(""),
          "t-tabela t-tabela-3"
        );
        escrever(T("fraco", esc("clique num projeto ou digite: abrir <número>")));
      },
    ],
    abrir: [
      "abre um projeto · ex.: abrir 1",
      (args) => {
        const busca = args.join(" ").trim();
        if (!busca) {
          escrever(`uso: ${T("manteiga", "abrir")} ${T("fraco", esc("<número ou nome>"))} · ex.: ${cmdLink("abrir 1")}`);
          return;
        }
        const n = parseInt(busca, 10);
        const p = Number.isNaN(n) ? projetos.find((x) => slug(x.titulo).includes(slug(busca))) : projetos[n - 1];
        if (!p) {
          escrever(`${T("rosa", "projeto não encontrado:")} ${esc(busca)} ${T("fraco", "· veja a lista com")} ${cmdLink("projetos")}`);
          return;
        }
        escrever(`${T("menta", "✓")} abrindo ${T("forte", esc(p.titulo))}...`);
        setTimeout(() => abrir(p._i), semMovimento ? 0 : 350);
      },
    ],
    experiencia: [
      "onde eu trabalho e já trabalhei",
      () => {
        if (!experiencias.length) {
          escrever(T("fraco", "nenhuma experiência cadastrada ainda."));
          return;
        }
        experiencias.forEach((x, i) => {
          escrever(
            `${T(corDe(x.cor, i), esc(x.cargo))}${x.atual ? " " + T("menta", "● atual") : ""}\n${esc(x.empresa)} ${T("fraco", `· ${esc(x.periodo)}`)}`,
            i ? "t-espaco" : ""
          );
        });
        const comProjeto = experiencias.find((x) => x.projeto && projetos.some((p) => p.id === x.projeto));
        if (comProjeto) {
          const p = projetos.find((x) => x.id === comProjeto.projeto);
          escrever(`${T("fraco", "veja também:")} ${cmdLink(`abrir ${p._i + 1}`, esc(p.titulo))}`, "t-espaco");
        }
      },
    ],
    stack: [
      "tecnologias que eu uso",
      () => {
        const grupos = D.habilidades || [];
        if (!grupos.length) {
          escrever(esc(todasTechs.join(" · ")));
          return;
        }
        escrever(
          grupos.map((g, i) => `${T(corDe(g.cor, i), esc(g.grupo))}<span>${esc((g.itens || []).join(" · "))}</span>`).join(""),
          "t-tabela"
        );
      },
    ],
    contato: [
      "como falar comigo",
      () => {
        const itens = [
          perfil.email && ["e-mail", `<a href="mailto:${esc(perfil.email)}">${esc(perfil.email)}</a>`],
          perfil.linkedin && ["linkedin", `<a href="${esc(perfil.linkedin)}" ${EXTERNO}>${esc(perfil.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</a>`],
          perfil.github && ["github", `<a href="${esc(perfil.github)}" ${EXTERNO}>${esc(perfil.github.replace(/^https?:\/\//, ""))}</a>`],
        ].filter(Boolean);
        escrever(itens.map(([k, v]) => `${T("lilas", k)}<span>${v}</span>`).join(""), "t-tabela");
        escrever(`${T("fraco", "ou, se preferir:")} ${cmdLink("sudo contratar")}`);
      },
    ],
    cv: [
      "baixa meu currículo",
      () => {
        if (perfil.curriculo) {
          const a = document.createElement("a");
          a.href = perfil.curriculo;
          a.download = "";
          document.body.appendChild(a);
          a.click();
          a.remove();
          escrever(`${T("menta", "✓")} baixando currículo...`);
        } else {
          escrever(
            `o currículo está disponível por e-mail${perfil.email ? `: <a href="mailto:${esc(perfil.email)}">${esc(perfil.email)}</a>` : "."}`
          );
        }
      },
    ],
    resumo: [
      "modo recrutador: tudo em 30 segundos",
      () => {
        escrever(`${T("menta", "✓")} abrindo o modo recrutador ⏱`);
        setTimeout(abrirRecrutador, semMovimento ? 0 : 300);
      },
    ],
    tema: [
      "alterna entre modo dia e noite",
      () => escrever(alternarTema(termInput) === "noite" ? "modo noite ativado ☾" : "modo dia ativado ☀"),
    ],
    clear: ["limpa a tela (ou Ctrl+L)", () => (termSaida.innerHTML = "")],
  };

  const APELIDOS = {
    ajuda: "help", "?": "help", h: "help", sobre: "whoami", ls: "projetos", projects: "projetos",
    open: "abrir", cat: "abrir", skills: "stack", exp: "experiencia", "experiência": "experiencia",
    experiencias: "experiencia", jobs: "experiencia", trabalho: "experiencia", carreira: "experiencia", contact: "contato", curriculo: "cv", "currículo": "cv",
    resume: "cv", recrutador: "resumo", "30s": "resumo", theme: "tema", limpar: "clear", cls: "clear", fetch: "neofetch",
  };

  const saudar = () => escrever(`oi! ♡ que bom ter você por aqui. digite ${cmdLink("help")} para começar.`);
  const agora = () => escrever(new Date().toLocaleString("pt-BR", { dateStyle: "full", timeStyle: "short" }));
  const cafe = () => escrever("☕ recarregando... energia em 100%");
  const verHistorico = () => escrever(historico.map((h, i) => `${String(i + 1).padStart(3, " ")}  ${esc(h)}`).join("\n"));
  const EXTRAS = {
    sudo,
    date: agora, data: agora,
    echo: (args, linha) => escrever(esc(linha.replace(/^\S+\s?/, ""))),
    pwd: () => escrever(`/home/${esc(usuario)}/portfolio`),
    cd: () => escrever("você já está no melhor diretório ✿"),
    exit: () => escrever("não dá pra sair de um portfólio tão legal assim ✿"),
    rm: () => escrever(`${T("rosa", "rm: permissão negada.")} aqui a gente só cria coisas ✿`),
    cafe, coffee: cafe, "café": cafe,
    history: verHistorico, historico: verHistorico,
    oi: saudar, ola: saudar, "olá": saudar, hi: saudar, hello: saudar,
  };

  async function executar(bruto) {
    const linha = bruto.trim();
    escrever(`${PROMPT} ${esc(linha)}`);
    if (!linha) return;
    historico.push(linha);
    posHist = historico.length;
    const [primeiro, ...args] = linha.split(/\s+/);
    const chave = primeiro.toLowerCase();
    const comando = COMANDOS[APELIDOS[chave] || chave];
    if (comando) return comando[1](args, linha);
    if (EXTRAS[chave]) return EXTRAS[chave](args, linha);
    escrever(`${T("rosa", "comando não encontrado:")} ${esc(primeiro)} ${T("fraco", "· tente")} ${cmdLink("help")}`);
  }

  async function ocupar(tarefa) {
    if (ocupado) return;
    ocupado = true;
    termInput.readOnly = true;
    try {
      await tarefa();
    } finally {
      ocupado = false;
      termInput.readOnly = false;
    }
  }

  const rodar = (cmd, velocidade = 28) =>
    ocupar(async () => {
      interagiu = true;
      termInput.value = "";
      if (!semMovimento) {
        for (const letra of cmd) {
          termInput.value += letra;
          await espera(velocidade);
        }
        await espera(160);
      }
      termInput.value = "";
      await executar(cmd);
    });

  $("#term-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (ocupado) return;
    interagiu = true;
    const valor = termInput.value;
    termInput.value = "";
    ocupar(() => executar(valor));
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && historico.length) {
      e.preventDefault();
      posHist = Math.max(0, posHist - 1);
      termInput.value = historico[posHist];
    } else if (e.key === "ArrowDown" && historico.length) {
      e.preventDefault();
      posHist = Math.min(historico.length, posHist + 1);
      termInput.value = historico[posHist] || "";
    } else if (e.key === "Tab" && termInput.value.trim()) {
      e.preventDefault();
      const digitado = termInput.value.trimStart().toLowerCase();
      const opcoes = [...Object.keys(COMANDOS), "sudo contratar"].filter((n) => n.startsWith(digitado));
      if (opcoes.length === 1) termInput.value = opcoes[0] + (opcoes[0] === "abrir" ? " " : "");
      else if (opcoes.length > 1) escrever(opcoes.map((o) => T("manteiga", esc(o))).join("   "));
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      termSaida.innerHTML = "";
    }
  });

  termCorpo.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cmd]");
    if (b) {
      rodar(b.dataset.cmd);
      return;
    }
    if (e.target.closest("a")) return;
    if (!String(getSelection())) termInput.focus({ preventScroll: true });
  });

  const sugestoes = ["help", "neofetch", "projetos", "experiencia", "contato", "sudo contratar"];
  const caixaSugestoes = $("#term-sugestoes");
  caixaSugestoes.innerHTML = `<span>experimente:</span>${sugestoes
    .map((s) => `<button class="chip" type="button" data-cmd="${s}">${s}</button>`)
    .join("")}`;
  caixaSugestoes.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cmd]");
    if (b) rodar(b.dataset.cmd);
  });

  async function introducao() {
    escrever(T("fraco", "boas-vindas ao terminal do portfólio ✿"));
    await rodar("neofetch", 75);
    escrever(`digite ${cmdLink("help")} para ver os comandos, ou clique numa sugestão abaixo.`, "t-espaco");
  }
  if ("IntersectionObserver" in window) {
    const aoVerTerminal = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((en) => en.isIntersecting)) {
          aoVerTerminal.disconnect();
          if (!interagiu) introducao();
        }
      },
      { threshold: 0.35 }
    );
    aoVerTerminal.observe(terminal);
  } else {
    introducao();
  }

  if (experiencias.length) {
    $("#experiencias").innerHTML = experiencias
      .map((x, i) => {
        const projeto = x.projeto ? projetos.find((p) => p.id === x.projeto) : null;
        return `
        <li class="exp reveal" data-cor="${corDe(x.cor, i)}" style="--d:${i * 90}ms">
          <div class="exp-lado">
            <p class="exp-periodo">${esc(x.periodo || "")}</p>
            ${x.atual ? '<span class="estado" data-tipo="producao"><i aria-hidden="true"></i>atual</span>' : ""}
            ${x.local ? `<p class="exp-local">${esc(x.local)}</p>` : ""}
          </div>
          <div class="exp-corpo">
            <h3>${esc(x.cargo || "")}</h3>
            <p class="exp-empresa">${esc(x.empresa || "")}</p>
            ${x.itens?.length ? `<ul class="m-lista">${x.itens.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
            ${x.stack?.length ? tags(x.stack) : ""}
            ${projeto ? `<button class="exp-projeto" type="button" data-ver-projeto="${projeto._i}">ver estudo de caso do projeto ${ICON.seta}</button>` : ""}
          </div>
        </li>`;
      })
      .join("");
    $("#experiencias").addEventListener("click", (e) => {
      const b = e.target.closest("[data-ver-projeto]");
      if (b) abrir(Number(b.dataset.verProjeto));
    });
  } else {
    $("#experiencia").hidden = true;
    $('.nav-links a[href="#experiencia"]')?.parentElement.remove();
  }

  $("#sobre-texto").innerHTML = `
    ${(D.sobre || []).map((t) => `<p>${esc(t)}</p>`).join("")}
    ${D.curiosidades?.length ? `<ul class="curiosidades">${D.curiosidades.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
  `;
  if (!D.sobre?.length && !D.curiosidades?.length) $("#sobre-texto").hidden = true;

  $("#habilidades").innerHTML = (D.habilidades || [])
    .map(
      (g, i) => `
      <div class="grupo reveal" data-cor="${corDe(g.cor, i)}" style="--d:${i * 80}ms">
        <h3>${esc(g.grupo)}</h3>
        ${tags(g.itens)}
      </div>`
    )
    .join("");

  $("#trajetoria").innerHTML = formacao
    .map(
      (t, i) => `
      <li class="marco reveal" style="--d:${i * 80}ms">
        <p class="quando">${esc(t.periodo || "")}</p>
        <div>
          <h4>${esc(t.titulo || "")}</h4>
          ${t.lugar ? `<p class="onde">${esc(t.lugar)}</p>` : ""}
          ${t.texto ? `<p class="marco-texto">${esc(t.texto)}</p>` : ""}
        </div>
      </li>`
    )
    .join("");
  if (!formacao.length) $("#trajetoria-titulo").hidden = true;

  $("#contato-card").innerHTML = `
    <span class="flor-deco f1" aria-hidden="true">✿</span>
    <span class="flor-deco f2" aria-hidden="true">❀</span>
    <span class="flor-deco f3" aria-hidden="true">✦</span>
    <span class="flor-deco f4" aria-hidden="true">✧</span>
    <p class="kicker">04 · contato</p>
    <h2>vamos <em>conversar?</em></h2>
    ${perfil.contatoTexto ? `<p class="contato-texto">${esc(perfil.contatoTexto)}</p>` : ""}
    <div class="acoes">
      ${perfil.email ? `<button class="btn btn-primario" type="button" data-copiar-email>${ICON.email}<span>copiar e-mail</span></button>` : ""}
      ${perfil.linkedin ? `<a class="btn" href="${esc(perfil.linkedin)}" ${EXTERNO}>${ICON.linkedin} LinkedIn</a>` : ""}
      ${perfil.github ? `<a class="btn" href="${esc(perfil.github)}" ${EXTERNO}>${ICON.github} GitHub</a>` : ""}
    </div>
    ${perfil.email ? `<p class="email-texto"><a href="mailto:${esc(perfil.email)}">${esc(perfil.email)}</a></p>` : ""}
  `;

  $("#rodape").innerHTML = `
    <div>
      <p>feito com <span class="coracao">♡</span> e muito café · © ${new Date().getFullYear()} ${esc(nome)}</p>
      <p>HTML, CSS e JavaScript puros · zero frameworks${
        perfil.codigoFonte ? ` · <a href="${esc(perfil.codigoFonte)}" ${EXTERNO}>ver código-fonte ↗</a>` : ""
      }</p>
    </div>
    <a href="#inicio">voltar ao topo ↑</a>
  `;

  document.addEventListener("click", async (e) => {
    if (e.target.closest("[data-abrir-recrutador]")) {
      abrirRecrutador();
      return;
    }
    const fechar = e.target.closest("[data-fechar]");
    if (fechar) {
      fechar.closest("dialog").close();
      return;
    }
    const botaoEmail = e.target.closest("[data-copiar-email]");
    if (botaoEmail) {
      if (await copiar(perfil.email)) {
        confirmar(botaoEmail, "e-mail copiado ✓");
        if (!$("dialog[open]")) aviso("e-mail copiado ♡");
      } else {
        location.href = `mailto:${perfil.email}`;
      }
    }
  });

  [modal, rec].forEach((d) => d.addEventListener("click", (e) => e.target === d && d.close()));

  document.addEventListener("keydown", (e) => {
    const emCampo = e.target.closest?.("input, textarea, select, [contenteditable]");
    if (emCampo || e.ctrlKey || e.metaKey || e.altKey) return;
    if (modal.open) {
      if (e.key === "ArrowRight") irPara(1);
      if (e.key === "ArrowLeft") irPara(-1);
      return;
    }
    if (e.key === "/" && !$("dialog[open]")) {
      e.preventDefault();
      terminal.scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "center" });
      termInput.focus({ preventScroll: true });
    }
  });

  if ("IntersectionObserver" in window) {
    const aoAparecer = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visivel");
            aoAparecer.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal").forEach((el) => aoAparecer.observe(el));

    const links = $$(".nav-links a");
    const secoes = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
          }
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["inicio", "projetos", "experiencia", "terminal-secao", "sobre", "contato"].forEach((id) => secoes.observe(document.getElementById(id)));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("visivel"));
  }

  const barraProgresso = $("#progresso");
  let agendado = false;
  const atualizarProgresso = () => {
    const max = raiz.scrollHeight - innerHeight;
    barraProgresso.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    agendado = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!agendado) {
        agendado = true;
        requestAnimationFrame(atualizarProgresso);
      }
    },
    { passive: true }
  );

  function abrirPeloLink() {
    const hash = decodeURIComponent(location.hash);
    if (hash === "#resumo") {
      abrirRecrutador(false);
      return;
    }
    const i = projetos.findIndex((p) => "#" + p._id === hash);
    if (i >= 0) {
      if (rec.open) rec.close();
      $("#projetos").scrollIntoView();
      abrir(i, false);
    }
  }
  addEventListener("hashchange", abrirPeloLink);
  abrirPeloLink();
})();

// Pas à pas — francuska gramatika korak po korak
(() => {
  const KEY = 'pasapas-v1';
  const app = document.getElementById('app');
  const PROLAZ = 0.7; // 70 % za zelenu kvačicu

  // ───────── stanje
  const load = () => {
    try { return Object.assign({ rez: {}, greske: [], brzina: 'n', slova: 'n' }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch { return { rez: {}, greske: [], brzina: 'n', slova: 'n' }; }
  };
  let st = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };

  const SLOVA = { n: '19px', v: '21px', vv: '24px' };
  const applyFont = () => { document.documentElement.style.fontSize = SLOVA[st.slova] || SLOVA.n; };
  applyFont();

  // ───────── instalacija
  let installEvt = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const onHome = () => !location.hash || location.hash === '#/' || location.hash === '#';
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); installEvt = e;
    if (onHome()) { const y = window.scrollY; renderHome(); window.scrollTo(0, y); }
  });
  window.addEventListener('appinstalled', () => { installEvt = null; if (onHome()) renderHome(); });

  // ───────── govor
  let frVoice = null;
  const pickVoice = () => {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    frVoice = vs.find((v) => v.lang === 'fr-FR' && /google|amélie|thomas|audrey/i.test(v.name))
      || vs.find((v) => v.lang === 'fr-FR') || vs.find((v) => v.lang && v.lang.startsWith('fr')) || null;
  };
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const say = (txt) => {
    if (!('speechSynthesis' in window) || !txt) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt.replace(/___/g, ''));
      u.lang = 'fr-FR';
      if (frVoice) u.voice = frVoice;
      u.rate = st.brzina === 's' ? 0.65 : 0.9;
      speechSynthesis.speak(u);
    } catch {}
  };

  // ───────── pomoćne
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = (id) => LEKCIJE.find((l) => l.id === id);
  const idx = (id) => LEKCIJE.findIndex((l) => l.id === id);
  const passed = (id) => { const r = st.rez[id]; return r && r.best / r.total >= PROLAZ; };
  const go = (h) => { location.hash = h; };
  const top = () => window.scrollTo(0, 0);
  const fullSentence = (ex) => {
    if (!ex.q.includes('___')) return ex.o[0];
    const a = ex.o[0];
    return /'$/.test(a) ? ex.q.replace(/___ ?/, a) : ex.q.replace('___', a);
  };
  const stars = (score, total) => { const p = score / total; return p >= 0.95 ? 3 : p >= 0.8 ? 2 : p >= PROLAZ ? 1 : 0; };
  const starHtml = (n) => '★'.repeat(n) + `<span class="off">${'★'.repeat(3 - n)}</span>`;

  // rečenica → pločice (interpunkciju ? ! : ; pripaja prethodnoj riječi)
  const tokens = (fr) => {
    const out = [];
    fr.split(' ').forEach((w) => { if (/^[?!:;]$/.test(w) && out.length) out[out.length - 1] += ' ' + w; else out.push(w); });
    return out;
  };

  // ───────── POČETNA
  function renderHome() {
    const doneN = LEKCIJE.filter((l) => passed(l.id)).length;
    const next = LEKCIJE.find((l) => !passed(l.id));
    const gN = st.greske.length;
    const anyDone = Object.keys(st.rez).length > 0;

    let h = `
      <div class="hero"><h1>Pas<span class="fl"></span>à pas</h1><p>Francuska gramatika, korak po korak</p></div>
      <div class="prog"><div class="bar"><i style="width:${(doneN / LEKCIJE.length) * 100}%"></i></div>
        <small>Savladano ${doneN} od ${LEKCIJE.length} lekcija</small></div>`;
    if (next) h += `<button class="btn" data-go="#/l/${next.id}">${anyDone ? 'Nastavi' : 'Počni'}: ${esc(next.naslov)}<small>Lekcija ${idx(next.id) + 1}</small></button>`;
    else h += `<button class="btn" data-go="#/mix">Sve lekcije savladane! 🎉<small>Miješano ponavljanje</small></button>`;
    if (gN) h += `<button class="btn soft" data-go="#/greske">Ponovi greške (${gN})</button>`;
    if (anyDone && next) h += `<button class="btn ghost" data-go="#/mix">Miješano ponavljanje</button>`;
    if (!isStandalone()) {
      if (installEvt) h += `<button class="btn inst" id="install">📲 Instaliraj aplikaciju<small>Dodaj Pas à pas na početni zaslon</small></button>`;
      else if (isIOS() && !st.iosSkriven) h += `<div class="inst-ios"><button class="x" id="iosx" aria-label="Zatvori">✕</button>
        <b>📲 Instaliraj aplikaciju</b><br>U Safariju dodirni <b>Dijeli</b> (kvadrat sa strelicom ⬆) pa <b>Dodaj na početni zaslon</b>.</div>`;
    }

    RAZINE.forEach((r) => {
      h += `<h2 class="lvl">${r.naziv}</h2>`;
      LEKCIJE.slice(r.od, r.do).forEach((l, i) => {
        const rz = st.rez[l.id];
        const n = rz ? stars(rz.best, rz.total) : 0;
        h += `<button class="les ${passed(l.id) ? 'done' : ''}" data-go="#/l/${l.id}">
          <span class="num">${passed(l.id) ? '✓' : r.od + i + 1}</span>
          <span class="tx"><strong>${esc(l.naslov)}</strong><span>${esc(l.kratko)}</span></span>
          ${rz ? `<span class="sc">${starHtml(n)}</span>` : ''}
        </button>`;
      });
    });

    h += `<h2 class="lvl">Postavke</h2>
      <div class="set">
        <div class="row"><span>Veličina slova</span><div class="seg" data-set="slova">
          <button data-v="n" class="${st.slova === 'n' ? 'on' : ''}">A</button>
          <button data-v="v" class="${st.slova === 'v' ? 'on' : ''}">A+</button>
          <button data-v="vv" class="${st.slova === 'vv' ? 'on' : ''}">A++</button></div></div>
        <div class="row"><span>Izgovor</span><div class="seg" data-set="brzina">
          <button data-v="n" class="${st.brzina === 'n' ? 'on' : ''}">Normalno</button>
          <button data-v="s" class="${st.brzina === 's' ? 'on' : ''}">Sporije</button></div></div>
        <div class="row"><span>Napredak</span><button class="link" id="reset">Kreni ispočetka</button></div>
      </div>
      <p class="foot">Dodirni francusku rečenicu da je čuješ.</p>`;
    app.innerHTML = h;

    app.querySelectorAll('.seg').forEach((seg) => seg.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      st[seg.dataset.set] = b.dataset.v; save(); applyFont();
      if (seg.dataset.set === 'brzina') say('Bonjour ! Ça va ?');
      const y = window.scrollY; renderHome(); window.scrollTo(0, y);
    }));
    const ib = document.getElementById('install');
    if (ib) ib.onclick = async () => {
      if (!installEvt) return;
      installEvt.prompt();
      try { await installEvt.userChoice; } catch {}
      installEvt = null; renderHome();
    };
    const ix = document.getElementById('iosx');
    if (ix) ix.onclick = () => { st.iosSkriven = true; save(); renderHome(); };
    document.getElementById('reset').onclick = () => {
      if (confirm('Obrisati sav napredak i krenuti ispočetka?')) { st = Object.assign(load(), { rez: {}, greske: [] }); save(); renderHome(); }
    };
  }

  // ───────── LEKCIJA (teorija)
  function renderLesson(id) {
    const l = byId(id); if (!l) return go('#/');
    const i = idx(id);
    let h = `<div class="top"><button class="back" data-go="#/">‹ Lekcije</button><span class="ttl">${i + 1} / ${LEKCIJE.length}</span></div>
      <div class="lh"><div class="k">Lekcija ${i + 1}</div><h1>${esc(l.naslov)}</h1></div><div class="th">`;
    l.teorija.forEach((b) => {
      if (b.b === 'p') h += `<p>${b.x}</p>`;
      else if (b.b === 'n') h += `<div class="note">${b.x}</div>`;
      else if (b.b === 'e') h += `<button class="ex" data-say="${esc(b.fr)}"><span><span class="fr">${esc(b.fr)}</span><span class="hr">${esc(b.hr)}</span></span><span class="spk">🔊</span></button>`;
      else if (b.b === 't') {
        const [head, ...rows] = b.rows;
        h += `<div class="tw"><table class="tb ${head.length > 3 ? 'wide' : ''}"><tr>${head.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>`;
        rows.forEach((r) => { h += `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`; });
        h += `</table></div>`;
      }
    });
    h += `</div><button class="btn" data-go="#/v/${l.id}">Vježbaj<small>${l.vjezbe.length} zadataka</small></button>`;
    if (i < LEKCIJE.length - 1) h += `<button class="btn ghost" data-go="#/l/${LEKCIJE[i + 1].id}">Sljedeća lekcija ›</button>`;
    app.innerHTML = h;
    top();
  }

  // ───────── VJEŽBE
  // items: [{ lid, n, ex }]
  function runQuiz(items, opts) {
    let pos = 0, score = 0;
    const wrongKeys = [];

    const finish = () => {
      if (opts.lessonId) {
        const prev = st.rez[opts.lessonId];
        st.rez[opts.lessonId] = { best: Math.max(score, prev ? prev.best : 0), total: items.length, last: score };
      }
      save();
      const n = stars(score, items.length);
      const msg = score === items.length ? 'Savršeno! Parfait !' : n >= 2 ? 'Odlično! Très bien !' : n === 1 ? 'Dobro! Lekcija je savladana.' : 'Dobar pokušaj – pročitaj objašnjenje još jednom i pokušaj ponovno.';
      let h = `<div class="res"><div class="stars">${starHtml(n)}</div>
        <h1>${score} / ${items.length}</h1><p>${msg}</p>`;
      if (opts.lessonId) {
        const i = idx(opts.lessonId);
        if (n >= 1 && i < LEKCIJE.length - 1) h += `<button class="btn" data-go="#/l/${LEKCIJE[i + 1].id}">Sljedeća lekcija ›<small>${esc(LEKCIJE[i + 1].naslov)}</small></button>`;
        h += `<button class="btn ${n >= 1 ? 'soft' : ''}" data-go="#/l/${opts.lessonId}">Ponovi objašnjenje</button>`;
        h += `<button class="btn ghost" id="again">Vježbaj ponovno</button>`;
      } else {
        h += `<button class="btn" id="again">Još jedan krug</button>`;
      }
      h += `<button class="btn ghost" data-go="#/">Natrag na popis</button></div>`;
      app.innerHTML = h; top();
      const a = document.getElementById('again');
      if (a) a.onclick = () => (opts.again ? opts.again() : null);
      if (score === items.length) say('Parfait !');
    };

    const mark = (it, ok) => {
      const k = `${it.lid}:${it.n}`;
      if (ok) { score++; st.greske = st.greske.filter((g) => g !== k); }
      else { wrongKeys.push(k); if (!st.greske.includes(k)) st.greske.push(k); }
      save();
    };

    const feedback = (it, ok, box) => {
      const ex = it.ex;
      const full = ex.t === 'i' ? fullSentence(ex) : ex.fr;
      const fb = document.createElement('div');
      fb.className = 'fb ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = `<h3>${ok ? 'Točno! ✓' : 'Nije točno'}</h3>
        <button class="full" data-say="${esc(full)}"><span>${esc(full)}</span><span class="spk">🔊</span></button>
        ${ex.hr && ex.t === 'i' ? `<p>${esc(ex.hr)}</p>` : ''}
        ${ex.why ? `<p><b>Zašto:</b> ${esc(ex.why)}</p>` : ''}`;
      box.appendChild(fb);
      const nx = document.createElement('button');
      nx.className = 'btn'; nx.textContent = pos + 1 < items.length ? 'Dalje ›' : 'Završi';
      nx.onclick = () => { pos++; pos < items.length ? show() : finish(); };
      box.appendChild(nx);
      say(full);
      setTimeout(() => nx.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60);
    };

    const show = () => {
      const it = items[pos], ex = it.ex;
      const back = opts.lessonId ? `#/l/${opts.lessonId}` : '#/';
      let h = `<div class="top"><button class="back" data-go="${back}">‹ ${opts.lessonId ? 'Objašnjenje' : 'Lekcije'}</button><span class="ttl">${esc(opts.title)}</span></div>
        <div class="qtop"><div class="bar"><i style="width:${(pos / items.length) * 100}%"></i></div><span>${pos + 1} / ${items.length}</span></div>
        <div id="box">`;
      if (ex.t === 'i') {
        const isQ = !ex.q.includes('___');
        h += `<p class="task">${isQ ? 'Odaberi točan odgovor' : 'Nadopuni rečenicu'}</p>`;
        h += isQ ? `<p class="q" style="font-family:inherit;font-size:1.25rem">${esc(ex.q)}</p>`
          : `<p class="q">${esc(ex.q).replace('___', '<span class="blank">?</span>')}</p>`;
        h += ex.hr ? `<p class="qhr">${esc(ex.hr)}</p>` : `<div style="height:1rem"></div>`;
        h += `<div class="opts">${shuffle(ex.o).map((o) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      } else {
        h += `<p class="task">Složi rečenicu na francuskom</p><p class="q" style="font-family:inherit;font-size:1.25rem">${esc(ex.hr)}</p>
          <div class="ans" id="ans"></div><div class="bank" id="bank"></div>
          <button class="btn" id="check" disabled>Provjeri</button>`;
      }
      h += `</div>`;
      app.innerHTML = h; top();
      const box = document.getElementById('box');

      if (ex.t === 'i') {
        box.querySelector('.opts').addEventListener('click', (e) => {
          const b = e.target.closest('.opt'); if (!b || b.disabled) return;
          const ok = b.dataset.o === ex.o[0];
          box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; if (x.dataset.o === ex.o[0]) x.classList.add('ok'); });
          if (!ok) b.classList.add('bad');
          const bl = box.querySelector('.blank'); if (bl) bl.textContent = ex.o[0];
          mark(it, ok); feedback(it, ok, box);
        });
      } else {
        const correct = tokens(ex.fr);
        let order = shuffle(correct.map((w, i) => i));
        if (correct.length > 1) { let g = 0; while (order.every((v, i) => correct[v] === correct[i]) && g++ < 20) order = shuffle(order); }
        const picked = [];
        const bank = document.getElementById('bank'), ans = document.getElementById('ans'), chk = document.getElementById('check');
        const draw = () => {
          bank.innerHTML = order.map((ti) => `<button class="tok ${picked.includes(ti) ? 'used' : ''}" data-t="${ti}">${esc(correct[ti])}</button>`).join('');
          ans.innerHTML = picked.map((ti, p) => `<button class="tok" data-p="${p}">${esc(correct[ti])}</button>`).join('');
          chk.disabled = picked.length !== correct.length;
        };
        draw();
        bank.onclick = (e) => { const b = e.target.closest('.tok'); if (!b || b.classList.contains('used')) return; picked.push(+b.dataset.t); draw(); };
        ans.onclick = (e) => { const b = e.target.closest('.tok'); if (!b) return; picked.splice(+b.dataset.p, 1); draw(); };
        chk.onclick = () => {
          const ok = picked.map((ti) => correct[ti]).join(' ') === correct.join(' ');
          bank.onclick = ans.onclick = null; chk.remove(); bank.remove();
          ans.querySelectorAll('.tok').forEach((t) => { t.disabled = true; t.style.borderColor = ok ? 'var(--green)' : 'var(--red)'; });
          mark(it, ok); feedback(it, ok, box);
        };
      }
    };
    show();
  }

  const lessonItems = (l) => l.vjezbe.map((ex, n) => ({ lid: l.id, n, ex }));
  const fromKey = (k) => { const [lid, n] = k.split(':'); const l = byId(lid); return l && l.vjezbe[+n] ? { lid, n: +n, ex: l.vjezbe[+n] } : null; };

  function startLessonQuiz(id) {
    const l = byId(id); if (!l) return go('#/');
    const items = lessonItems(l);
    // prvo zadaci s izborom (promiješani), na kraju slaganje rečenica
    const run = () => runQuiz([...shuffle(items.filter((x) => x.ex.t === 'i')), ...shuffle(items.filter((x) => x.ex.t === 's'))],
      { lessonId: id, title: `Lekcija ${idx(id) + 1}`, again: run });
    run();
  }

  function startMistakes() {
    const run = () => {
      const items = shuffle(st.greske.map(fromKey).filter(Boolean)).slice(0, 10);
      if (!items.length) { app.innerHTML = `<div class="top"><button class="back" data-go="#/">‹ Lekcije</button></div><p class="empty">Nema grešaka za ponavljanje. Bravo! 🎉</p>`; return; }
      runQuiz(items, { title: 'Greške', again: run });
    };
    run();
  }

  function startMix() {
    const run = () => {
      const ids = Object.keys(st.rez);
      const pool = (ids.length ? ids : [LEKCIJE[0].id]).flatMap((id) => (byId(id) ? lessonItems(byId(id)) : []));
      runQuiz(shuffle(pool).slice(0, 10), { title: 'Ponavljanje', again: run });
    };
    run();
  }

  // ───────── klikovi (navigacija i izgovor)
  app.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); if (location.hash === g.dataset.go) route(); else go(g.dataset.go); return; }
    const s = e.target.closest('[data-say]');
    if (s) say(s.dataset.say);
  });

  // ───────── usmjeravanje
  function route() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const h = location.hash || '#/';
    let m;
    if ((m = h.match(/^#\/l\/(.+)$/))) renderLesson(m[1]);
    else if ((m = h.match(/^#\/v\/(.+)$/))) startLessonQuiz(m[1]);
    else if (h === '#/greske') startMistakes();
    else if (h === '#/mix') startMix();
    else { renderHome(); top(); }
  }
  window.addEventListener('hashchange', route);
  route();

  // ───────── service worker + automatsko osvježavanje
  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloading) return;
      reloading = true; location.reload();
    });
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
  }
})();

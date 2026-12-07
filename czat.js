// Czat na stronie (okienko w prawym dolnym rogu). Rozmowa idzie przez /api/czat – klucz Gemini jest tylko na serwerze.
(() => {
  if (window.__czat) return; window.__czat = 1;
  const TXT_EN = {
    open: 'Chat with assistant', close: 'Close chat', title: 'Mateusz’s assistant', sub: 'AI · replies in seconds',
    hello: 'Hi! I can answer questions about websites, prices and how working with Mateusz looks. What would you like to know?',
    ph: 'Type your question…', send: 'Send', note: 'AI assistant – it can make mistakes. Don’t share personal data here.',
    sugg: ['How much does a website cost?', 'How long does it take?', 'What do I need to prepare?'],
    err: 'Something went wrong. Please try again or call +48 797 414 907.', limit: 'Too many questions for today – please use the form or call +48 797 414 907.',
    busy: 'The assistant is busy right now. Try again in a minute.', off: 'The chat is unavailable right now. Please use the form: mateuszrys.pl/oferta#zamow',
    policy: 'Privacy policy', reset: 'New chat'
  };
  const TXT_PL = {
    open: 'Czat z asystentem', close: 'Zamknij czat', title: 'Asystent Mateusza', sub: 'AI · odpowiada od razu',
    hello: 'Cześć! Odpowiem na pytania o strony internetowe, ceny i to, jak wygląda współpraca z Mateuszem. W czym mogę pomóc?',
    ph: 'Napisz pytanie…', send: 'Wyślij', note: 'Asystent AI – może się mylić. Nie podawaj tu danych osobowych.',
    sugg: ['Ile kosztuje strona?', 'Ile trwa wykonanie?', 'Co muszę przygotować?'],
    err: 'Coś poszło nie tak. Spróbuj ponownie albo zadzwoń: 797 414 907.', limit: 'Na dziś za dużo pytań – skorzystaj z formularza albo zadzwoń: 797 414 907.',
    busy: 'Asystent jest teraz zajęty. Spróbuj za minutę.', off: 'Czat jest chwilowo niedostępny. Skorzystaj z formularza: mateuszrys.pl/oferta#zamow',
    policy: 'Polityka prywatności', reset: 'Nowa rozmowa'
  };
  const KEY = 'czat-historia';
  let hist = [];
  try { hist = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(hist.slice(-20))); } catch (e) {} };

  const css = `
#cz-btn{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(120deg,#7c5cff,#22d3ee);color:#fff;box-shadow:0 10px 30px rgba(124,92,255,.45);display:flex;align-items:center;justify-content:center;transition:transform .2s}
#cz-btn:hover{transform:scale(1.06)} #cz-btn:focus-visible,#cz-box button:focus-visible,#cz-box textarea:focus-visible{outline:2px solid #22d3ee;outline-offset:2px}
#cz-box{position:fixed;right:20px;bottom:92px;z-index:2147483000;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));display:none;flex-direction:column;background:#11142a;border:1px solid #252a40;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55);font:15px/1.5 Inter,system-ui,sans-serif;color:#eef0f8}
#cz-box.on{display:flex}
#cz-head{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(120deg,rgba(124,92,255,.25),rgba(34,211,238,.15));border-bottom:1px solid #252a40}
#cz-head>div:nth-child(2){min-width:0} #cz-head b{font-family:Sora,Inter,sans-serif;display:block;font-size:15px} #cz-head small{display:block;color:#9aa1bd;font-size:12px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cz-dot{width:10px;height:10px;border-radius:50%;background:#34d399;box-shadow:0 0 0 3px rgba(52,211,153,.2);flex:none}
#cz-head .cz-x{margin-left:auto;display:flex;gap:4px} #cz-head .cz-x{flex:none} #cz-head .cz-x button{white-space:nowrap;background:none;border:0;color:#9aa1bd;cursor:pointer;padding:6px;border-radius:8px;font:inherit;font-size:12px}
#cz-head .cz-x button:hover{color:#fff;background:rgba(255,255,255,.06)}
#cz-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.cz-m{max-width:85%;padding:10px 13px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}
.cz-m a{color:#22d3ee;text-decoration:underline}
.cz-bot{background:#1a1f36;border:1px solid #252a40;align-self:flex-start;border-bottom-left-radius:4px}
.cz-me{background:linear-gradient(120deg,#7c5cff,#5b8cff);align-self:flex-end;border-bottom-right-radius:4px;color:#fff}
.cz-err{background:rgba(248,113,113,.12);border:1px solid rgba(248,113,113,.35);align-self:flex-start}
.cz-typing span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#9aa1bd;animation:czb 1s infinite}
.cz-typing span:nth-child(2){animation-delay:.15s}.cz-typing span:nth-child(3){animation-delay:.3s}
@keyframes czb{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}
#cz-sugg{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}
#cz-sugg button{background:transparent;border:1px solid #353b58;color:#eef0f8;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}
#cz-sugg button:hover{border-color:#7c5cff}
#cz-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #252a40;background:#0e1124}
#cz-box #cz-in{flex:1;resize:none;height:44px;min-height:0;width:auto;margin:0;box-shadow:none;line-height:1.4;background:#141829;border:1px solid #252a40;border-radius:12px;color:#eef0f8;font:inherit;padding:10px 12px;max-height:110px}
#cz-box #cz-send{align-self:flex-end;height:44px;min-height:0;margin:0;border:0;border-radius:12px;padding:0 14px;cursor:pointer;background:linear-gradient(120deg,#7c5cff,#22d3ee);color:#fff;font-weight:600;font:inherit}
#cz-box #cz-send:disabled{opacity:.5;cursor:default}
#cz-note{font-size:11px;color:#7d84a3;padding:0 14px 10px;background:#0e1124} #cz-note a{color:#9aa1bd;text-decoration:underline}
@media (max-width:480px){#cz-box{right:12px;bottom:84px;height:calc(100vh - 110px)}#cz-btn{right:14px;bottom:14px}}
@media (prefers-reduced-motion:reduce){#cz-btn,.cz-typing span{transition:none;animation:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const ICON_CHAT = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  const ICON_X = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  const btn = document.createElement('button');
  btn.id = 'cz-btn'; btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('data-no-i18n', ''); btn.innerHTML = ICON_CHAT;

  const box = document.createElement('div');
  box.id = 'cz-box'; box.setAttribute('role', 'dialog'); box.setAttribute('data-no-i18n', '');
  box.innerHTML = `<div id="cz-head"><span id="cz-dot"></span><div><b></b><small></small></div><div class="cz-x"><button type="button" class="cz-reset"></button><button type="button" class="cz-close">${ICON_X}</button></div></div>
<div id="cz-log" aria-live="polite"></div><div id="cz-sugg"></div>
<form id="cz-form"><textarea id="cz-in" rows="1" maxlength="800"></textarea><button id="cz-send" type="submit"></button></form>
<div id="cz-note"><span></span> <a href="/polityka-prywatnosci"></a></div>`;
  let EN, T, shownLang;
  const pick = () => { EN = (document.documentElement.lang || '').toLowerCase().startsWith('en'); T = EN ? TXT_EN : TXT_PL; };
  function labels() {
  pick();
  btn.setAttribute('aria-label', box.classList.contains('on') ? T.close : T.open); box.setAttribute('aria-label', T.title);
  box.querySelector('#cz-head b').textContent = T.title;
  box.querySelector('#cz-head small').textContent = T.sub;
  box.querySelector('.cz-reset').textContent = T.reset;
  box.querySelector('.cz-close').setAttribute('aria-label', T.close);
  box.querySelector('#cz-in').placeholder = T.ph;
  box.querySelector('#cz-in').setAttribute('aria-label', T.ph);
  box.querySelector('#cz-send').textContent = T.send;
  box.querySelector('#cz-note span').textContent = T.note;
  box.querySelector('#cz-note a').textContent = T.policy;
  box.querySelector('#cz-note a').href = '/polityka-prywatnosci#' + (EN ? 'chat' : 'czat');
  }
  document.body.append(box, btn);
  labels();

  const log = box.querySelector('#cz-log'), form = box.querySelector('#cz-form'), input = box.querySelector('#cz-in'),
        send = box.querySelector('#cz-send'), sugg = box.querySelector('#cz-sugg');

  // Bezpieczne wstawianie tekstu: linki i **pogrubienie**, bez HTML-a z odpowiedzi
  function render(el, text) {
    const re = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|mateuszrys\.pl\/[^\s)]*|\+?48 ?\d{3} ?\d{3} ?\d{3}|\b\d{3} \d{3} \d{3}\b|[\w.+-]+@[\w-]+\.[\w.]+)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) el.append(text.slice(last, m.index));
      let tok = m[0], tail = '';
      const p = tok.match(/[.,;:!?]+$/); if (p && !tok.startsWith('**')) { tail = p[0]; tok = tok.slice(0, -tail.length); }
      if (tok.startsWith('**')) { const b = document.createElement('b'); b.textContent = tok.slice(2, -2); el.append(b); }
      else {
        const a = document.createElement('a'); a.textContent = tok;
        if (tok.includes('@')) a.href = 'mailto:' + tok;
        else if (/^[+\d]/.test(tok)) { const dg = tok.replace(/\D/g, ''); a.href = 'tel:+' + (dg.length === 9 ? '48' + dg : dg); }
        else { a.href = tok.startsWith('http') ? tok : 'https://' + tok; }
        try { if (new URL(a.href).host !== location.host && !a.href.startsWith('tel:') && !a.href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener nofollow'; } } catch (e) {}
        el.append(a);
      }
      if (tail) el.append(tail);
      last = m.index + m[0].length;
    }
    el.append(text.slice(last));
  }
  function bubble(cls, text) {
    const d = document.createElement('div'); d.className = 'cz-m ' + cls;
    render(d, text); log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function drawAll() {
    shownLang = EN;
    log.textContent = '';
    bubble('cz-bot', T.hello);
    hist.forEach(m => bubble(m.role === 'user' ? 'cz-me' : 'cz-bot', m.text));
    sugg.textContent = '';
    if (!hist.length) T.sugg.forEach(s => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = s;
      b.onclick = () => ask(s); sugg.appendChild(b);
    });
  }

  let busy = false;
  async function ask(text) {
    text = (text || '').trim().slice(0, 800);
    if (!text || busy) return;
    busy = true; send.disabled = true; sugg.textContent = '';
    hist.push({ role: 'user', text }); save();
    bubble('cz-me', text); input.value = ''; input.style.height = '';
    const typing = bubble('cz-bot cz-typing', ''); typing.innerHTML = '<span></span><span></span><span></span>';
    try {
      const r = await fetch('/api/czat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-12) }) });
      const d = await r.json().catch(() => ({}));
      typing.remove();
      if (d.ok && d.reply) { hist.push({ role: 'model', text: d.reply }); save(); bubble('cz-bot', d.reply); }
      else {
        hist.pop(); save();
        bubble('cz-err', d.error === 'rate-limit' ? T.limit : d.error === 'busy' ? T.busy : d.error === 'no-key' ? T.off : T.err);
      }
    } catch (e) {
      typing.remove(); hist.pop(); save(); bubble('cz-err', T.err);
    }
    busy = false; send.disabled = false; input.focus();
  }

  function toggle(on) {
    box.classList.toggle('on', on);
    btn.innerHTML = on ? ICON_X : ICON_CHAT;
    btn.setAttribute('aria-expanded', String(on));
    labels();
    if (on) { if (!log.childElementCount || shownLang !== EN) drawAll(); setTimeout(() => input.focus(), 50); }
  }
  btn.onclick = () => toggle(!box.classList.contains('on'));
  box.querySelector('.cz-close').onclick = () => { toggle(false); btn.focus(); };
  box.querySelector('.cz-reset').onclick = () => { hist = []; save(); drawAll(); input.focus(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) { toggle(false); btn.focus(); } });
  form.onsubmit = e => { e.preventDefault(); ask(input.value); };
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input.value); } });
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 110) + 'px'; });
})();

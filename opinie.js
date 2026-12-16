// Opinie klientów na stronie z ofertą: wyświetlanie zatwierdzonych opinii i formularz „Zostaw opinię”.
// Opinie zapisuje /api/opinie; na stronie pojawiają się dopiero po zatwierdzeniu w CRM.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var form = $('revForm');
  if (!form) return;
  var t = function (s) { return window.t ? window.t(s) : s; };
  var isEn = function () { return !!(window.getLang && window.getLang() === 'en'); };
  var START = Date.now();
  var SHOW = 6;

  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += i <= Math.round(n) ? '★' : '☆'; return s; }
  function plural(n) {
    if (isEn()) return n === 1 ? 'review' : 'reviews';
    if (n === 1) return 'opinia';
    var d = n % 10, h = n % 100;
    return d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'opinie' : 'opinii';
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  // ---------- lista opinii ----------
  function card(r) {
    var c = el('article', 'rev-card');
    var st = el('span', 'rev-stars', stars(r.rating));
    st.setAttribute('aria-label', r.rating + '/5');
    c.appendChild(st);
    c.appendChild(el('p', '', r.text));
    var f = el('footer');
    f.appendChild(el('span', 'rev-av', (r.name || '?').trim().charAt(0).toUpperCase()));
    var who = el('div');
    who.appendChild(el('b', '', r.name));
    var sub = [r.company, r.city].filter(Boolean).join(' · ');
    if (sub) who.appendChild(el('span', '', sub));
    f.appendChild(who);
    c.appendChild(f);
    return c;
  }

  function render(data) {
    var list = (data && data.reviews) || [];
    if (!list.length) return;
    $('revEmpty').hidden = true;
    var grid = $('revGrid');
    grid.textContent = '';
    list.forEach(function (r, i) { var c = card(r); if (i >= SHOW) c.hidden = true; grid.appendChild(c); });
    var more = $('revMore');
    if (list.length > SHOW) {
      more.hidden = false;
      more.onclick = function () { grid.querySelectorAll('.rev-card[hidden]').forEach(function (c) { c.hidden = false; }); more.hidden = true; };
    }
    $('revAvg').textContent = String(data.avg).replace('.', isEn() ? '.' : ',');
    $('revSumStars').textContent = stars(data.avg);
    $('revCount').textContent = '· ' + data.count + ' ' + plural(data.count);
    $('revSummary').hidden = false;
  }

  fetch('/api/opinie', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(render)
    .catch(function () {});

  // ---------- formularz ----------
  var openBtn = $('revOpen');
  function openForm(scroll) {
    form.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    openBtn.parentNode.hidden = true;
    if (scroll) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { var first = form.querySelector('#rs5'); if (first) first.focus({ preventScroll: true }); }, scroll ? 450 : 0);
  }
  openBtn.addEventListener('click', function () { openForm(true); });

  // Link dla klientów: mateuszrys.pl/opinia → /oferta?opinia#opinie
  if (/[?&]opinia\b/.test(location.search) || location.hash === '#dodaj-opinie') {
    window.addEventListener('load', function () { openForm(true); });
  }

  function setErr(input, on) {
    input.classList.toggle('invalid', on);
    input.setAttribute('aria-invalid', on ? 'true' : 'false');
  }
  function userErr(m) { var e = new Error(m); e.user = true; return e; }
  function status(msg, err) { var s = $('revStatus'); s.textContent = msg; s.classList.toggle('err', !!err); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var rating = form.querySelector('input[name=rating]:checked');
    var name = $('revName'), text = $('revText'), email = $('revEmail'), consent = $('revConsent');
    var bad = [];
    $('revRateErr').classList.toggle('on', !rating); if (!rating) bad.push($('rs5'));
    var tOk = text.value.trim().length >= 20; setErr(text, !tOk); if (!tOk) bad.push(text);
    var nOk = name.value.trim().length >= 2; setErr(name, !nOk); if (!nOk) bad.push(name);
    var ev = email.value.trim();
    var eOk = !ev || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev); setErr(email, !eOk); if (!eOk) bad.push(email);
    $('revConsentErr').classList.toggle('on', !consent.checked); if (!consent.checked) bad.push(consent);
    if (bad.length) { status(t('Popraw zaznaczone pola.'), true); bad[0].focus(); return; }

    var btn = $('revSend');
    btn.disabled = true; status(t('Wysyłam…'));
    fetch('/api/opinie', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating: Number(rating.value), text: text.value, name: name.value, company: $('revCompany').value,
        city: $('revCity').value, email: ev, consent: true, lang: isEn() ? 'en' : 'pl',
        hp: $('revHp').value, elapsed: Date.now() - START
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.ok) {
          form.textContent = '';
          var box = el('div', 'rev-thanks');
          box.appendChild(el('span', 'rev-stars', stars(Number(rating.value))));
          box.appendChild(el('h3', '', t('Dziękuję za opinię!')));
          box.appendChild(el('p', '', t('Pojawi się na stronie, gdy ją zatwierdzę – zwykle w ciągu jednego dnia.')));
          form.appendChild(box);
          box.setAttribute('tabindex', '-1'); box.focus();
          return;
        }
        if (r.status === 429) throw userErr(t('Za dużo prób – spróbuj ponownie za godzinę.'));
        if (j.fields && j.fields.indexOf('links') !== -1) throw userErr(t('W treści może być najwyżej jeden link.'));
        throw userErr(t('Nie udało się wysłać. Spróbuj ponownie za chwilę albo napisz na mateuszrys1805@gmail.com.'));
      });
    }).catch(function (err) {
      status(err && err.user ? err.message : t('Nie udało się wysłać. Spróbuj ponownie za chwilę albo napisz na mateuszrys1805@gmail.com.'), true);
      btn.disabled = false;
    });
  });
})();

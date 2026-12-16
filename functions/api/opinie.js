// /api/opinie
//   GET  – zatwierdzone opinie do pokazania na stronie (bez e-maili)
//   POST – nowa opinia z formularza; trafia do CRM ze statusem „nowa” i pojawia się na stronie dopiero po zatwierdzeniu
import { json, sha256Hex } from '../../lib/orders.js';
import { ensureReviews, validateReview } from '../../lib/reviews.js';

const ALLOWED_ORIGINS = ['https://mateuszrys.pl', 'https://www.mateuszrys.pl', 'https://mateuszrys.pages.dev'];
const MAX_BODY = 16 * 1024;
const LIMIT_PER_HOUR = 3;

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ ok: true, reviews: [], count: 0, avg: null });
  try {
    await ensureReviews(env.DB);
    const { results } = await env.DB.prepare(
      `SELECT name, company, city, rating, text, approved_at FROM reviews
       WHERE status = 'zatwierdzona' ORDER BY approved_at DESC, id DESC LIMIT 60`
    ).all();
    const count = results.length;
    const avg = count ? Math.round((results.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10 : null;
    return json({ ok: true, reviews: results, count, avg }, 200, { 'Cache-Control': 'public, max-age=120' });
  } catch {
    return json({ ok: true, reviews: [], count: 0, avg: null });
  }
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  let sameOrigin = false;
  try { sameOrigin = new URL(origin).host === new URL(request.url).host } catch {}
  const okOrigin = sameOrigin || ALLOWED_ORIGINS.includes(origin) || /^https:\/\/[a-z0-9-]+\.mateuszrys\.pages\.dev$/.test(origin);
  if (!okOrigin) return json({ ok: false, error: 'origin' }, 403);

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ ok: false, error: 'too-large' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ ok: false, error: 'bad-json' }, 400);
  }

  // Pułapka na boty: ukryte pole albo wysłanie w mniej niż 3 sekundy
  if (body.hp || Number(body.elapsed) < 3000) return json({ ok: true });

  const v = validateReview(body);
  if (!v.ok) return json({ ok: false, error: 'validation', fields: v.errors }, 422);
  if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

  await ensureReviews(env.DB);

  const ip = request.headers.get('CF-Connecting-IP') || '';
  const day = new Date().toISOString().slice(0, 10);
  const ipHash = ip ? (await sha256Hex(`mr-opinie|${day}|${ip}`)).slice(0, 32) : null;
  if (ipHash) {
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
    const { results } = await env.DB.prepare('SELECT COUNT(*) AS n FROM reviews WHERE ip_hash = ? AND created_at >= ?')
      .bind(ipHash, since).all();
    if ((results?.[0]?.n || 0) >= LIMIT_PER_HOUR) return json({ ok: false, error: 'rate-limit' }, 429);
  }

  const r = v.row;
  await env.DB.prepare(
    `INSERT INTO reviews (status, lang, name, company, city, rating, text, email, ip_hash)
     VALUES ('nowa', ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(r.lang, r.name, r.company, r.city, r.rating, r.text, r.email, ipHash).run();

  return json({ ok: true }, 201);
}

export const onRequest = () => json({ ok: false, error: 'method' }, 405, { Allow: 'GET, POST' });

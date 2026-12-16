// Opinie klientów: tabela w bazie CRM, walidacja i statusy.
// Tabela tworzy się sama przy pierwszym użyciu (nie trzeba nic uruchamiać w konsoli D1).
import { cleanText, isEmail } from './orders.js';

export const REVIEW_STATUSES = ['nowa', 'zatwierdzona', 'ukryta'];

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS reviews (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
    approved_at  TEXT,
    status       TEXT NOT NULL DEFAULT 'nowa',
    lang         TEXT NOT NULL DEFAULT 'pl',
    name         TEXT NOT NULL,
    company      TEXT,
    city         TEXT,
    rating       INTEGER NOT NULL,
    text         TEXT NOT NULL,
    email        TEXT,
    ip_hash      TEXT
  )`,
  'CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews (status, approved_at)',
  'CREATE INDEX IF NOT EXISTS idx_reviews_ip ON reviews (ip_hash, created_at)',
];

let ready = false;
export async function ensureReviews(db) {
  if (ready) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  ready = true;
}

// Sprawdza opinię z formularza; zwraca { ok, errors, row }
export function validateReview(b) {
  const errors = [];
  if (!b || typeof b !== 'object') return { ok: false, errors: ['body'] };
  const oneLine = (v, max) => cleanText(v, max).replace(/\s+/g, ' ');
  const name = oneLine(b.name, 60);
  const company = oneLine(b.company, 80);
  const city = oneLine(b.city, 60);
  const text = cleanText(b.text, 1500).replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n');
  const email = cleanText(b.email, 254);
  const rating = Number(b.rating);

  if (name.length < 2) errors.push('name');
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('rating');
  if (text.length < 20) errors.push('text');
  if (email && !isEmail(email)) errors.push('email');
  if (b.consent !== true) errors.push('consent');
  // Spam: dużo linków w treści
  if ((text.match(/https?:\/\/|www\./gi) || []).length > 1) errors.push('links');

  return {
    ok: !errors.length,
    errors,
    row: { name, company: company || null, city: city || null, text, email: email || null, rating, lang: b.lang === 'en' ? 'en' : 'pl' },
  };
}

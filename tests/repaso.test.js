import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TARJETAS } from '../src/data/tarjetas.js';
import { review, sessionQueue, deckStats, addDays, isDue } from '../src/engine/repaso/srs.js';
import { buildPool, drawRound, cardQuestion } from '../src/engine/repaso/pool.js';
import { seeded } from '../src/engine/drills/random.js';
import { TEMAS, BLOQUES } from '../src/data/temario/index.js';
import { BANK } from '../src/data/preguntas/index.js';

const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();

test('tarjetas: ids únicos, tema válido, fuente y tres opciones falsas distintas de la buena', () => {
  const ids = TARJETAS.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  const temas = new Set(TEMAS.map((t) => t.id));
  for (const c of TARJETAS) {
    assert.ok(temas.has(c.tema), c.id);
    assert.ok(c.q && c.a && c.src, c.id);
    assert.equal(c.wrong.length, 3, c.id);
    const all = [c.a, ...c.wrong].map(norm);
    assert.equal(new Set(all).size, 4, `${c.id}: opciones repetidas`);
  }
  // Todos los temas tienen tarjetas.
  for (const t of TEMAS) assert.ok(TARJETAS.some((c) => c.tema === t.id), t.id);
});

test('una tarjeta como pregunta: 4 opciones y la buena en su sitio', () => {
  const rng = seeded(2);
  for (const c of TARJETAS) {
    const q = cardQuestion(c, rng);
    assert.equal(q.options.length, 4);
    assert.equal(q.options[q.answer], c.a);
  }
});

test('cajas de Leitner: acertar aleja, fallar vuelve a hoy', () => {
  const day = '2026-11-27';
  let s = review(undefined, true, day);
  assert.deepEqual(s, { box: 1, due: '2026-11-28', ok: 1, ko: 0 });
  s = review(s, true, day);
  assert.equal(s.due, addDays(day, 3));
  s = review(s, false, day);
  assert.deepEqual([s.box, s.due], [1, day]);
  assert.ok(isDue(s, day));
});

test('sesión de tarjetas: primero las pendientes y luego las nuevas', () => {
  const day = '2026-11-27';
  const states = { [TARJETAS[5].id]: { box: 2, due: '2026-11-20', ok: 1, ko: 0 } };
  const q = sessionQueue(TARJETAS, states, day, 4);
  assert.equal(q[0].id, TARJETAS[5].id);
  assert.equal(q.length, 5);
  const st = deckStats(TARJETAS, states, day);
  assert.equal(st.pendientes, 1);
  assert.equal(st.nuevas, TARJETAS.length - 1);
});

test('test por bloque: rondas de 10 de las tres fuentes y solo de los temas del bloque', () => {
  for (const b of BLOQUES) {
    const ids = b.temas.map((t) => t.id);
    const pool = buildPool(ids, { questions: BANK, temas: TEMAS, rng: seeded(b.n) });
    assert.ok(pool.banco.length >= 30 && pool.ficha.length >= 6 && pool.cards.length >= 10, `bloque ${b.n}`);
    const round = drawRound(pool, 10, seeded(b.n));
    assert.equal(round.length, 10);
    assert.equal(new Set(round.map((q) => q.id)).size, 10);
    assert.ok(round.some((q) => q.source === 'banco'));
    for (const q of round) assert.ok(q.answer >= 0 && q.answer < q.options.length, q.id);
  }
});

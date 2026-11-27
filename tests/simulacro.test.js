import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMixedExam, reparto, seenBefore, TAMANOS } from '../src/engine/simulacro.js';
import { scoreExam } from '../src/utils/scoring.js';
import { BANK } from '../src/data/preguntas/index.js';
import { seeded } from '../src/engine/drills/random.js';

test('el reparto suma lo pedido y da preguntas a todos los temas', () => {
  for (const n of TAMANOS) {
    const r = reparto(BANK, n);
    assert.equal(Object.values(r).reduce((a, b) => a + b, 0), n, `n = ${n}`);
    assert.equal(Object.keys(r).length, 11);
    if (n >= 25) assert.ok(Object.values(r).every((x) => x >= 1), `n = ${n}: ${JSON.stringify(r)}`);
  }
  // Nunca pide más preguntas de las que tiene un tema.
  const all = reparto(BANK, 10_000);
  assert.equal(Object.values(all).reduce((a, b) => a + b, 0), BANK.length);
});

test('simulacro mezclado: sin repetidas, numerado, ordenado por tema y distinto cada vez', () => {
  const rng = seeded(3);
  const seen = new Set();
  for (let i = 0; i < 30; i++) {
    const { title, questions } = buildMixedExam(BANK, { n: 50, rng });
    assert.equal(questions.length, 50);
    assert.match(title, /50 preguntas/);
    assert.equal(new Set(questions.map((q) => q.id)).size, 50, 'sin repetidas');
    assert.deepEqual(questions.map((q) => q.seq), Array.from({ length: 50 }, (_, k) => k + 1));
    assert.deepEqual(questions.map((q) => q.tema), [...questions.map((q) => q.tema)].sort());
    const r = scoreExam(questions, Object.fromEntries(questions.map((q) => [q.id, q.answer])), 1 / 3);
    assert.equal(r.total, 50);
    assert.equal(r.net, 50);
    seen.add(questions.map((q) => q.id).join());
  }
  assert.ok(seen.size > 25, 'cada simulacro sale distinto');
});

test('priorizar nuevas: primero las que nunca se han respondido', () => {
  // Una de cada tres respondida: a todos los temas les quedan nuevas.
  const answers = Object.fromEntries(BANK.filter((_, i) => i % 3 === 0).map((q) => [q.id, { last: 'ok' }]));
  const { questions } = buildMixedExam(BANK, { n: 50, answers, soloNuevas: true, rng: seeded(5) });
  assert.equal(seenBefore(questions, answers).seen, 0);
  const sin = buildMixedExam(BANK, { n: 50, answers, soloNuevas: false, rng: seeded(5) });
  assert.ok(seenBefore(sin.questions, answers).seen > 0);
});

test('corrección: −1/3 por error y en blanco no resta, desglosada por tema', () => {
  const qs = BANK.filter((q) => q.tema === 'B1T01').slice(0, 6);
  const answers = { [qs[0].id]: qs[0].answer, [qs[1].id]: qs[1].answer, [qs[2].id]: qs[2].answer === 'a' ? 'b' : 'a' };
  const r = scoreExam(qs, answers, 1 / 3);
  assert.deepEqual([r.correct, r.wrong, r.blank], [2, 1, 3]);
  assert.ok(Math.abs(r.net - (2 - 1 / 3)) < 1e-9);
  assert.equal(r.topics.B1T01.total, 6);
});

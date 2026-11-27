import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LOGROS, CATEGORIES, newlyEarned, dayStreak, levelOf, xpOf } from '../src/data/logros.js';
import { kindsOf } from '../src/engine/drills/index.js';
import { today } from '../src/utils/dates.js';

const empty = () => ({ lessons: {}, answers: {}, attempts: [], streak: { current: 0, best: 0 }, days: [], drills: {}, questions: [] });

test('los logros tienen id único, categoría válida y no se conceden sin progreso', () => {
  const ids = LOGROS.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  const cats = new Set(CATEGORIES.map((c) => c.id));
  for (const l of LOGROS) assert.ok(cats.has(l.cat), l.id);
  assert.deepEqual(newlyEarned(empty(), {}), []);
});

test('se conceden al cumplir la condición y no se repiten', () => {
  const ctx = empty();
  ctx.lessons = { B1T01: { done: true }, 'test-B2': { done: true } };
  ctx.answers = { a: { ok: 1, ko: 1, last: 'ok' } };
  ctx.streak = { current: 12, best: 12 };
  ctx.days = [today()];
  const got = newlyEarned(ctx, {});
  for (const id of ['primer-paso', 'primera-respuesta', 'primer-dia', 'racha-10', 'remontada', 'test-bloque-2']) {
    assert.ok(got.includes(id), `falta ${id}`);
  }
  assert.ok(!got.includes('racha-25') && !got.includes('test-bloque-1'));
  assert.deepEqual(newlyEarned(ctx, Object.fromEntries(got.map((id) => [id, 1]))), []);
});

test('tema dominado: todas las preguntas del tema acertadas', () => {
  const ctx = empty();
  ctx.questions = [
    { id: 'q1', tema: 'B3T10' },
    { id: 'q2', tema: 'B3T10' },
    { id: 'q3', tema: 'B3T10' },
  ];
  ctx.answers = { q1: { last: 'ok' }, q2: { last: 'ok' } };
  assert.ok(!newlyEarned(ctx, {}).includes('tema-dominado'));
  ctx.answers.q3 = { last: 'ok' };
  assert.ok(newlyEarned(ctx, {}).includes('tema-dominado'));
});

test('el test entero: las 100 preguntas del test del temario', () => {
  const ctx = empty();
  ctx.questions = [
    ...Array.from({ length: 100 }, (_, i) => ({ id: `test-${i + 1}`, tema: 'B1T01', origen: 'test' })),
    { id: 'bp-1', tema: 'B1T01', origen: 'propia' },
  ];
  ctx.answers = Object.fromEntries(Array.from({ length: 99 }, (_, i) => [`test-${i + 1}`, { last: 'ko' }]));
  ctx.answers['bp-1'] = { last: 'ok' };
  assert.ok(!newlyEarned(ctx, {}).includes('test-entero'));
  ctx.answers['test-100'] = { last: 'ok' };
  assert.ok(newlyEarned(ctx, {}).includes('test-entero'));
});

test('racha de días: cuenta hasta hoy o hasta ayer', () => {
  const now = new Date(2026, 10, 9);
  const d = (n) => today(new Date(2026, 10, 9 - n));
  assert.equal(dayStreak([d(0), d(1), d(2)], now), 3);
  assert.equal(dayStreak([d(1), d(2)], now), 2); // hoy aún no ha estudiado
  assert.equal(dayStreak([d(0), d(2)], now), 1);
  assert.equal(dayStreak([], now), 0);
});

test('niveles y puntos', () => {
  assert.equal(levelOf(0).n, 1);
  assert.equal(levelOf(100).n, 2);
  assert.equal(levelOf(99999).to, null);
  const ctx = empty();
  ctx.lessons = { 'test-B1': { done: true }, B1T01: { done: true } };
  ctx.answers = { a: { last: 'ok' }, b: { last: 'ko' } };
  ctx.drills = { cargaUtil: 3 };
  assert.equal(xpOf(ctx, { x: 1 }), 20 + 15 + 3 + 2 + 3 * 2 + 10);
});

test('simulacros: «Listo para el examen» y «Nivel real» no se ganan con preguntas ya vistas', () => {
  const ctx = empty();
  const sim = (net, seen) => ({ kind: 'simulacro', at: 1, title: 'S', net, total: 100, seen, seenTotal: 100 });
  ctx.attempts = [sim(90, 80), { kind: 'simulacro', at: 2, title: 'Antiguo', net: 95, total: 100 }];
  let got = newlyEarned(ctx, {});
  assert.ok(!got.includes('simulacro-70') && !got.includes('nivel-real'), 'de memoria o sin el dato, no cuenta');
  ctx.attempts = [sim(72, 50)];
  got = newlyEarned(ctx, {});
  assert.ok(got.includes('simulacro-70') && !got.includes('nivel-real'));
  ctx.attempts = [sim(55, 0)];
  got = newlyEarned(ctx, {});
  assert.ok(got.includes('nivel-real') && !got.includes('simulacro-70'));
});

test('repaso: 10 falladas superadas', () => {
  const ctx = empty();
  const superada = { ok: 3, ko: 1, last: 'ok', box: 4, due: '2030-01-01' };
  ctx.answers = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`q${i}`, superada]));
  ctx.answers.pendiente = { ok: 1, ko: 1, last: 'ok', box: 2, due: '2030-01-01' };
  assert.ok(!newlyEarned(ctx, {}).includes('repaso-10'));
  ctx.answers.q9 = superada;
  assert.ok(newlyEarned(ctx, {}).includes('repaso-10'));
});

test('«Sin calculadora»: 5 aciertos de cada tipo de cálculo', () => {
  const ctx = empty();
  const kinds = kindsOf('calculos');
  assert.ok(kinds.length >= 3);
  ctx.drills = Object.fromEntries(kinds.map((k, i) => [k, i === 0 ? 4 : 5]));
  assert.ok(!newlyEarned(ctx, {}).includes('calculos'));
  ctx.drills[kinds[0]] = 5;
  assert.ok(newlyEarned(ctx, {}).includes('calculos'));
  assert.ok(!newlyEarned(ctx, {}).includes('normas'));
});

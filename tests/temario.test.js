import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TEMAS, BLOQUES, findTema, temaLabel } from '../src/data/temario/index.js';

test('el temario tiene los 11 temas en 3 bloques, numerados del 1 al 11 y completos', () => {
  assert.deepEqual(
    BLOQUES.map((b) => b.temas.length),
    [5, 2, 4],
  );
  assert.deepEqual(
    TEMAS.map((t) => t.n),
    Array.from({ length: 11 }, (_, i) => i + 1),
  );
  for (const t of TEMAS) {
    assert.match(t.id, new RegExp(`^B${t.bloque}T${String(t.n).padStart(2, '0')}$`));
    assert.ok(t.short && t.title && t.body.length > 1500, `${t.id} incompleto`);
    assert.ok(t.quiz.length >= 3, `${t.id}: test demasiado corto`);
    for (const q of t.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${t.id}: ${q.q}`);
      assert.equal(new Set(q.options).size, q.options.length, `${t.id}: opciones repetidas en «${q.q}»`);
      assert.ok(q.why, `${t.id}: falta la explicación de «${q.q}»`);
    }
  }
  assert.equal(temaLabel('B2T06'), 'Tema 6');
  assert.equal(findTema('B9T99'), null);
});

test('las tablas de las fichas están bien formadas (misma cantidad de columnas)', () => {
  for (const t of TEMAS) {
    const lines = t.body.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].startsWith('|')) continue;
      const cols = (l) => l.trim().replace(/^\||\|$/g, '').split('|').length;
      const head = cols(lines[i]);
      for (; i < lines.length && lines[i].startsWith('|'); i++) assert.equal(cols(lines[i]), head, `${t.id}: ${lines[i]}`);
    }
  }
});

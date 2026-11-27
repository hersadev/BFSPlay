import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildResumen, serializar, FICHERO } from '../scripts/resumen.js';

test('src/data/resumen.json está al día (si falla: npm run resumen)', () => {
  assert.equal(readFileSync(FICHERO, 'utf8'), serializar(buildResumen()));
});

test('el resumen cuenta el temario, el banco y las tarjetas', () => {
  const r = buildResumen();
  assert.equal(r.temas, 11);
  assert.equal(r.test, 100);
  assert.ok(r.preguntas > 200, `solo ${r.preguntas} preguntas`);
  assert.ok(r.tarjetas > 80);
  assert.equal(r.temasOrden.length, 11);
});

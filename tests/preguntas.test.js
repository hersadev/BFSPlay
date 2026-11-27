import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BANK, TEST_QUESTIONS, findQuestion } from '../src/data/preguntas/index.js';
import { TEMAS } from '../src/data/temario/index.js';

// Plantilla de respuestas del test del temario, tal cual viene en el PDF.
const PLANTILLA =
  'bacbdacbcbacbdabacbaabccbbacabbcbacbaabacbbccbdcbbbbabbbbccbbddaddacbbadbcabbcbcccabbbabbbdbddbadcbd';

test('las 100 preguntas del test, con la respuesta de su plantilla', () => {
  assert.equal(TEST_QUESTIONS.length, 100);
  assert.equal(PLANTILLA.length, 100);
  TEST_QUESTIONS.forEach((q, i) => {
    assert.equal(q.n, i + 1);
    assert.equal(q.answer, PLANTILLA[i], `pregunta ${q.n}`);
  });
});

test('todas las preguntas del banco están completas y bien formadas', () => {
  const ids = BANK.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'ids repetidos');
  const temas = new Set(TEMAS.map((t) => t.id));
  const textos = new Set();
  for (const q of BANK) {
    assert.ok(temas.has(q.tema), `${q.id} → ${q.tema}`);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, `${q.id}: opciones repetidas`);
    assert.ok(['a', 'b', 'c', 'd'].includes(q.answer), q.id);
    assert.ok(q.text.length > 10 && q.explanation.length > 10, q.id);
    assert.ok(['test', 'propia'].includes(q.origen), q.id);
    assert.ok(!textos.has(q.text), `${q.id}: enunciado repetido`);
    textos.add(q.text);
    assert.equal(findQuestion(q.id), q);
  }
});

test('todos los temas tienen preguntas de sobra y las respuestas no se concentran en una letra', () => {
  for (const t of TEMAS) {
    const n = BANK.filter((q) => q.tema === t.id).length;
    assert.ok(n >= 18, `${t.id}: solo ${n} preguntas`);
  }
  const propias = BANK.filter((q) => q.origen === 'propia');
  for (const l of 'abcd') {
    const share = propias.filter((q) => q.answer === l).length / propias.length;
    assert.ok(share > 0.05, `pocas respuestas «${l}» en las propias (${share.toFixed(2)})`);
  }
});

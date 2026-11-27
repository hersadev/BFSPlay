import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeExercise, checkExercise, DRILL_KINDS, DRILL_GROUPS, kindsOf } from '../src/engine/drills/index.js';
import { parseInt10 } from '../src/engine/drills/calculos.js';
import { seeded } from '../src/engine/drills/random.js';

const solve = (ex) => Object.fromEntries(ex.fields.map((f) => [f.key, String(f.answer)]));

test('cada tipo pertenece a un grupo y cada grupo tiene tipos', () => {
  const groups = new Set(DRILL_GROUPS.map((g) => g.id));
  for (const [k, v] of Object.entries(DRILL_KINDS)) assert.ok(groups.has(v.group), k);
  for (const g of DRILL_GROUPS) assert.ok(kindsOf(g.id).length >= 3, g.id);
});

test('todos los ejercicios se resuelven con su solución y no con una respuesta vacía', () => {
  const rng = seeded(11);
  for (const kind of Object.keys(DRILL_KINDS)) {
    for (let i = 0; i < 300; i++) {
      const ex = makeExercise(kind, rng);
      assert.ok(ex.prompt && ex.explain, kind);
      assert.ok(checkExercise(ex, solve(ex)).ok, `${kind}: ${ex.prompt}`);
      assert.ok(!checkExercise(ex, {}).ok, kind);
      for (const f of ex.fields) {
        if (f.type === 'int') assert.ok(Number.isInteger(f.answer) && f.answer >= 0, `${kind}: ${f.answer}`);
      }
      if (ex.choices) {
        assert.equal(ex.fields.length, 1);
        assert.ok(ex.choices.includes(ex.fields[0].answer), `${kind}: ${ex.prompt}`);
        assert.equal(new Set(ex.choices).size, ex.choices.length, kind);
        assert.ok(ex.choices.length >= 3, kind);
      }
    }
  }
});

test('los enteros se aceptan escritos de varias formas', () => {
  assert.equal(parseInt10('8.000'), 8000);
  assert.equal(parseInt10(' 8 000 kg'), 8000);
  assert.equal(parseInt10('25000'), 25000);
  assert.equal(parseInt10('35 h'), 35);
  assert.equal(parseInt10('ocho'), null);
  assert.equal(parseInt10(''), null);
});

test('carga útil: MMA − tara (y en el conjunto, menos la suma de las taras)', () => {
  const rng = seeded(3);
  for (let i = 0; i < 100; i++) {
    const ex = makeExercise('cargaUtil', rng);
    const nums = [...ex.prompt.matchAll(/\*\*[^*\d]*([\d.]+) kg\*\*/g)].map((m) => Number(m[1].replace(/\./g, '')));
    const [mma, ...taras] = nums;
    assert.equal(ex.fields[0].answer, mma - taras.reduce((a, b) => a + b, 0), ex.prompt);
    assert.ok(ex.fields[0].answer > 0);
  }
});

test('pausas: más de 6 h → 30 min; más de 9 h → 45 min; 6 h justas, ninguna', () => {
  const rng = seeded(5);
  const seen = {};
  for (let i = 0; i < 400; i++) {
    const ex = makeExercise('pausas', rng);
    const h = Number(ex.prompt.match(/\*\*([\d,]+) h/)[1].replace(',', '.'));
    const want = h > 9 ? '45 minutos' : h > 6 ? '30 minutos' : 'Ninguna obligatoria';
    assert.equal(ex.fields[0].answer, want, `${h} h`);
    seen[h] = want;
  }
  assert.equal(seen[6], 'Ninguna obligatoria');
  assert.equal(seen[9], '30 minutos');
});

test('antigüedad del autocar escolar: a 1 de septiembre, 10 años la regla general y 16 el máximo', () => {
  const rng = seeded(7);
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const kinds = new Set();
  for (let i = 0; i < 400; i++) {
    const ex = makeExercise('antiguedad', rng);
    const [, d, mes, y] = ex.prompt.match(/el \*\*(\d+) de (\w+) de (\d+)\*\*/);
    const curso = Number(ex.prompt.match(/septiembre de \*\*(\d+)\*\*/)[1]);
    const matric = Date.UTC(Number(y), MESES.indexOf(mes), Number(d));
    const ref = Date.UTC(curso, 8, 1);
    const plus = (n) => Date.UTC(Number(y) + n, MESES.indexOf(mes), Number(d));
    const want = plus(10) >= ref ? 'general' : plus(16) >= ref ? 'excep' : 'no';
    const got = ex.fields[0].answer.startsWith('Sí') ? 'general' : ex.fields[0].answer.startsWith('Solo') ? 'excep' : 'no';
    assert.equal(got, want, ex.prompt);
    assert.ok(matric < ref);
    kinds.add(got);
  }
  assert.equal(kinds.size, 3, 'salen los tres casos');
});

test('jornada semanal: decide con el promedio de 48 h y el tope de 60 h', () => {
  const rng = seeded(9);
  for (let i = 0; i < 300; i++) {
    const ex = makeExercise('semanas', rng);
    const [, a, h1, b, h2] = ex.prompt.match(/\*\*(\d+) semanas de (\d+) h\*\* y \*\*(\d+) semanas de (\d+) h\*\*/).map(Number);
    assert.equal(a + b, 16);
    const want = Math.max(h1, h2) > 60 ? 'alguna semana' : (a * h1 + b * h2) / 16 > 48 ? '48 h de promedio' : 'Cumple';
    assert.ok(ex.fields[0].answer.includes(want), `${ex.prompt} → ${ex.fields[0].answer}`);
  }
});

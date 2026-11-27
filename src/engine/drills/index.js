// Ejercicios generados al azar (página Practica). Cada tipo tiene
// make(rng) → { prompt, fields, choices?, explain }; checkExercise corrige
// las respuestas normalizándolas según el tipo de cada campo, así que
// «8.000», «8000» y «8 000 kg» valen lo mismo.

import { CALC_KINDS, CALC_GROUPS, parseInt10 } from './calculos.js';

export const DRILL_KINDS = CALC_KINDS;
export const DRILL_GROUPS = CALC_GROUPS;

const TYPES = { int: parseInt10, choice: (raw) => raw };
export const FIELD_TYPE_NAMES = Object.keys(TYPES);

export function makeExercise(kind, rng = Math.random) {
  const k = DRILL_KINDS[kind];
  if (!k) throw new Error(`Tipo de ejercicio desconocido: ${kind}`);
  return { kind, ...k.make(rng) };
}

// answers: { clave: texto }. Devuelve { ok, fields: { clave: true|false } }.
export function checkExercise(ex, answers) {
  const fields = {};
  for (const f of ex.fields) {
    const norm = TYPES[f.type];
    const got = norm(String(answers[f.key] ?? ''));
    fields[f.key] = got !== null && String(got) === String(norm(String(f.answer)));
  }
  return { ok: Object.values(fields).every(Boolean), fields };
}

// Tipos de un grupo, en el orden en que se declaran.
export const kindsOf = (group) => Object.keys(DRILL_KINDS).filter((k) => DRILL_KINDS[k].group === group);

// Banco de preguntas: las 100 del test del temario (con la respuesta de su
// plantilla) y las propias de BFSPlay, redactadas a partir del temario.
// Todas tienen la misma forma:
//   { id, tema, text, options: [4], answer: 'a'…'d', explanation,
//     origen: 'test' | 'propia', examId, partId, label, n? }
// partId es siempre 'primera' (no hay supuestos prácticos): lo usan el Road
// y el simulacro para filtrar.
import { TEST } from './test.js';
import { PROPIAS } from './propias.js';

export const ORIGENES = {
  test: { label: 'Test del temario', short: 'Test' },
  propia: { label: 'Pregunta de BFSPlay', short: 'BFSPlay' },
};

// Las explicaciones que solo remiten al apartado («(7.3).») se completan.
const explicar = (e) => (e.startsWith('(') ? `Así lo recoge el temario ${e}` : e);

const test = TEST.map((q) => ({
  ...q,
  origen: 'test',
  examId: 'test',
  partId: 'primera',
  reserve: false,
  label: `Test del temario · Pregunta ${q.n}`,
}));

const propias = PROPIAS.map((q) => ({
  ...q,
  explanation: explicar(q.explanation),
  origen: 'propia',
  examId: 'propias',
  partId: 'primera',
  reserve: false,
  label: 'Pregunta de BFSPlay (a partir del temario)',
}));

export const TEST_QUESTIONS = test;
export const BANK = [...test, ...propias];
// Alias: todo el banco cuenta para el Road, el simulacro y los logros.
export const ALL_QUESTIONS = BANK;

const byId = new Map(BANK.map((q) => [q.id, q]));
export const findQuestion = (id) => byId.get(id) ?? null;

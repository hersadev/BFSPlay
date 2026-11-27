// Preguntas para los tests por bloque: reúne, para unos temas dados, las
// preguntas del banco, las del test de cada ficha del temario y otras
// generadas a partir de las tarjetas de memorización. Todas quedan con la
// misma forma:
//   { id, source: 'banco'|'ficha'|'tarjeta', text, options, answer (índice), why, label }

import { TARJETAS } from '../../data/tarjetas.js';

const shuffle = (list, rng) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Cada tarjeta trae sus tres opciones falsas, escritas a mano para que
// ninguna pueda ser también correcta.
export const distractorsFor = (card) => card.wrong.slice(0, 3);

export function cardQuestion(card, rng = Math.random) {
  const options = shuffle([card.a, ...distractorsFor(card)], rng);
  return {
    id: `tarjeta:${card.id}`,
    source: 'tarjeta',
    text: card.q,
    options,
    answer: options.indexOf(card.a),
    why: `${card.a} (${card.src}).`,
    label: 'Dato para memorizar',
  };
}

const LETTERS = 'abcd';

// questions: preguntas del banco (BANK); temas: fichas (TEMAS).
export function buildPool(temaIds, { questions = [], temas = [], tarjetas = TARJETAS, rng = Math.random } = {}) {
  const want = new Set(temaIds);
  const banco = questions
    .filter((q) => want.has(q.tema) && !q.annulled && q.answer)
    .map((q) => ({
      id: q.id,
      source: 'banco',
      text: q.text,
      options: q.options,
      answer: LETTERS.indexOf(q.answer),
      why: q.explanation,
      label: q.label,
    }));
  const ficha = temas
    .filter((t) => want.has(t.id))
    .flatMap((t) =>
      t.quiz.map((q, i) => {
        // Barajadas: en las fichas la buena suele ir en la misma posición.
        const options = shuffle(q.options, rng);
        return { id: `ficha:${t.id}:${i}`, source: 'ficha', text: q.q, options, answer: options.indexOf(q.options[q.answer]), why: q.why, label: `Ficha del tema ${t.n}` };
      }),
    );
  const cards = tarjetas.filter((c) => want.has(c.tema)).map((c) => cardQuestion(c, rng));
  return { banco, ficha, cards };
}

// Una ronda: mezcla equilibrada de las tres fuentes (prioridad a las del
// banco), barajada.
export function drawRound(pool, size = 10, rng = Math.random) {
  const banco = shuffle(pool.banco, rng);
  const ficha = shuffle(pool.ficha, rng);
  const cards = shuffle(pool.cards, rng);
  const nBanco = Math.min(banco.length, Math.ceil(size * 0.5));
  const nFicha = Math.min(ficha.length, Math.ceil(size * 0.2));
  const picked = [...banco.slice(0, nBanco), ...ficha.slice(0, nFicha)];
  const rest = [...cards, ...banco.slice(nBanco), ...ficha.slice(nFicha)];
  picked.push(...rest.slice(0, size - picked.length));
  return shuffle(picked, rng);
}

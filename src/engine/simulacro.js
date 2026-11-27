// Simulacro mezclado: un examen nuevo con preguntas al azar de todo el
// banco, en vez del test del temario tal cual.
//
// - `n` preguntas repartidas entre los 11 temas en proporción a las que
//   tiene cada uno en el banco (resto mayor), para que ningún tema se quede
//   fuera ni se coma el examen.
// - Ordenadas por tema, como suele ir un examen.
// - Con soloNuevas, dentro de cada tema van primero las que nunca se han
//   respondido (answers): así el simulacro mide lo que sabes y no lo que
//   recuerdas. Cuando ya no quedan nuevas, se completa con las demás.
//
// Las preguntas conservan su id (el progreso se guarda igual) y llevan
// `seq`, su número dentro del simulacro.

export const TAMANOS = [25, 50, 100];

const shuffle = (list, rng) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const playable = (q) => q.answer && !q.annulled && q.tema;

// Cuántas preguntas de cada tema: proporcional al banco, por resto mayor.
export function reparto(questions, n) {
  const count = {};
  for (const q of questions.filter(playable)) count[q.tema] = (count[q.tema] ?? 0) + 1;
  const total = Object.values(count).reduce((a, b) => a + b, 0);
  const want = Math.min(n, total);
  const rows = Object.entries(count).map(([tema, c]) => {
    const exact = (want * c) / total;
    return { tema, c, take: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let left = want - rows.reduce((a, r) => a + r.take, 0);
  for (const r of [...rows].sort((a, b) => b.rest - a.rest || a.tema.localeCompare(b.tema))) {
    if (left <= 0) break;
    if (r.take < r.c) {
      r.take++;
      left--;
    }
  }
  return Object.fromEntries(rows.sort((a, b) => a.tema.localeCompare(b.tema)).map((r) => [r.tema, r.take]));
}

export function buildMixedExam(questions, { n = 50, rng = Math.random, answers = {}, soloNuevas = false } = {}) {
  const isNew = (q) => !answers[q.id];
  const cuotas = reparto(questions, n);
  const picked = [];
  for (const [tema, take] of Object.entries(cuotas)) {
    const pool = shuffle(
      questions.filter((q) => playable(q) && q.tema === tema),
      rng,
    );
    const ordered = soloNuevas ? [...pool.filter(isNew), ...pool.filter((q) => !isNew(q))] : pool;
    picked.push(...ordered.slice(0, take));
  }
  return {
    title: `Simulacro mezclado de ${picked.length} preguntas`,
    questions: picked.map((q, i) => ({ ...q, reserve: false, seq: i + 1 })),
  };
}

// Cuántas de las preguntas que puntúan se habían respondido antes de
// empezar: si son muchas, la nota mide en parte memoria.
export function seenBefore(questions, answers) {
  const scored = questions.filter((q) => !q.reserve && !q.annulled);
  return { seen: scored.filter((q) => answers[q.id]).length, total: scored.length };
}

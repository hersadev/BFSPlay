// Logros y niveles. Todo se calcula a partir del progreso guardado (ctx):
//   { lessons, answers, attempts, streak, days, cards, road, roadLoco, drills, questions }
// donde questions son las preguntas del banco (se pasan desde fuera para que
// este módulo no dependa del banco y se pueda probar con node --test).
//
// Cada logro tiene check(ctx) → boolean y, si es de contador, progress(ctx)
// → [actual, objetivo] para pintar la barra de lo que falta.

import { TEMAS, BLOQUES } from './temario/index.js';
import { today } from '../utils/dates.js';
import { buildRoad, cleanStreak, passedAfterFails, stageCleared, N_BLOQUES } from '../engine/road.js';
import { inRepaso } from '../engine/repaso/falladas.js';
import { kindsOf } from '../engine/drills/index.js';
import { examAnswers, answered, correct, drillsSolved, xpOf, LEVELS, levelOf } from './niveles.js';

const done = (ctx, id) => Boolean(ctx.lessons[id]?.done);
const temasDone = (ctx, list = TEMAS) => list.filter((t) => done(ctx, t.id)).length;
const examAttempts = (ctx, kind) => ctx.attempts.filter((a) => a.kind === kind);
const pctOf = (a) => (a.total ? a.net / a.total : 0);
// Parte de las preguntas del intento que ya se habían respondido antes
// (null en los intentos de antes de guardarse este dato).
const seenFrac = (a) => (a.seenTotal ? a.seen / a.seenTotal : null);
// Falladas que salieron del repaso: se acertaron tres veces seguidas.
const repasoSuperadas = (ctx) => examAnswers(ctx).filter((a) => a.ko > 0 && !inRepaso(a)).length;
// Tipos de ejercicio de un grupo con al menos `n` aciertos.
const drillGroup = (group, n) => (ctx) => {
  const kinds = kindsOf(group);
  return [kinds.filter((k) => (ctx.drills?.[k] ?? 0) >= n).length, kinds.length];
};
const ROMAN = ['I', 'II', 'III'];

// Días seguidos de estudio, contando hasta hoy (o hasta ayer, para no
// perder la racha por la mañana antes de haber estudiado).
export function dayStreak(days, now = new Date()) {
  const set = new Set(days);
  const d = new Date(now);
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(today(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

// Un tema está dominado si se han acertado (en el último intento) todas sus
// preguntas, y tiene al menos 3. Las preguntas, en total y por tema, se
// agrupan una vez por lista: los logros se evalúan tras cada respuesta.
const validCache = new WeakMap();
const validOf = (ctx) => {
  if (!validCache.has(ctx.questions)) {
    const all = ctx.questions.filter((q) => !q.annulled);
    const porTema = new Map();
    for (const q of all) porTema.set(q.tema, [...(porTema.get(q.tema) ?? []), q]);
    validCache.set(ctx.questions, { all, porTema });
  }
  return validCache.get(ctx.questions);
};
const temasDominados = (ctx) => {
  const { porTema } = validOf(ctx);
  return TEMAS.filter((t) => {
    const qs = porTema.get(t.id) ?? [];
    return qs.length >= 3 && qs.every((q) => ctx.answers[q.id]?.last === 'ok');
  }).length;
};
const testRespondido = (ctx) => {
  const qs = validOf(ctx).all.filter((q) => q.origen === 'test');
  return [qs.filter((q) => ctx.answers[q.id]).length, qs.length];
};

// Los tramos del Road dependen de las preguntas: se calculan una vez por lista.
const roadCache = new WeakMap();
const roadOf = (ctx) => {
  if (!roadCache.has(ctx.questions)) roadCache.set(ctx.questions, buildRoad(ctx.questions));
  return roadCache.get(ctx.questions);
};
const roadCleared = (ctx) => ctx.road?.cleared ?? 0;
const locoCleared = (ctx) => ctx.roadLoco?.cleared ?? 0;

const counter = (fn, target) => ({ check: (ctx) => fn(ctx) >= target, progress: (ctx) => [Math.min(fn(ctx), target), target] });
const fromProgress = (progress) => ({ check: (ctx) => { const [a, b] = progress(ctx); return b > 0 && a >= b; }, progress });

export const CATEGORIES = [
  { id: 'inicio', title: 'Primeros pasos' },
  { id: 'temario', title: 'Temario' },
  { id: 'practica', title: 'Practica' },
  { id: 'preguntas', title: 'Preguntas' },
  { id: 'examen', title: 'Simulacros' },
  { id: 'road', title: 'Road' },
  { id: 'constancia', title: 'Constancia' },
];

export const LOGROS = [
  { id: 'primer-paso', cat: 'inicio', icon: '🔑', name: 'Contacto', desc: 'Supera tu primera ficha del temario.', ...counter((c) => temasDone(c), 1) },
  { id: 'primera-respuesta', cat: 'inicio', icon: '✅', name: 'Primera de muchas', desc: 'Acierta tu primera pregunta.', ...counter(correct, 1) },
  { id: 'primer-dia', cat: 'inicio', icon: '🌱', name: 'Aquí empieza todo', desc: 'Estudia tu primer día con BFSPlay.', ...counter((c) => c.days.length, 1) },

  { id: 'fichas-5', cat: 'temario', icon: '📚', name: 'Cinco temas', desc: 'Supera 5 fichas del temario.', ...counter((c) => temasDone(c), 5) },
  ...BLOQUES.map((b) => ({
    id: `bloque-${b.n}`,
    cat: 'temario',
    icon: ['🚌', '⚖️', '⛑️'][b.n - 1],
    name: `Bloque ${b.roman} superado`,
    desc: `Supera todas las fichas del bloque ${b.roman}: ${b.title}.`,
    ...fromProgress((c) => [temasDone(c, TEMAS.filter((t) => t.bloque === b.n)), b.temas.length]),
  })),
  { id: 'temario-completo', cat: 'temario', icon: '🎓', name: 'Temario al completo', desc: `Supera las ${TEMAS.length} fichas del temario.`, ...counter((c) => temasDone(c), TEMAS.length) },
  ...BLOQUES.map((b) => ({
    id: `test-bloque-${b.n}`,
    cat: 'temario',
    icon: ['🛞', '📋', '🧯'][b.n - 1],
    name: `Test del bloque ${b.roman}`,
    desc: `Saca al menos 8 de 10 en el test del bloque ${b.roman} (Practica).`,
    check: (c) => done(c, `test-B${b.n}`),
  })),

  { id: 'calculos', cat: 'practica', icon: '🧮', name: 'Sin calculadora', desc: 'Acierta 5 ejercicios de cada tipo de cálculo: carga útil, masa en carga, distancia de detención y energía.', ...fromProgress(drillGroup('calculos', 5)) },
  { id: 'normas', cat: 'practica', icon: '📏', name: 'Cifras en su sitio', desc: 'Acierta 5 ejercicios de cada tipo de normativa con números: pausas, jornada semanal, antigüedad y CAP.', ...fromProgress(drillGroup('normas', 5)) },
  { id: 'reconocer', cat: 'practica', icon: '🔎', name: 'Ojo clínico', desc: 'Acierta 5 ejercicios de cada tipo de reconocer: fuegos, cambio automático, multas del tacógrafo y RCP.', ...fromProgress(drillGroup('reconocer', 5)) },
  { id: 'ejercicios-100', cat: 'practica', icon: '💪', name: 'Cien ejercicios', desc: 'Acierta 100 ejercicios de Practica.', ...counter(drillsSolved, 100) },
  { id: 'memoria-30', cat: 'practica', icon: '🐘', name: 'Memoria de elefante', desc: 'Domina 30 tarjetas de datos clave (caja 4 o más).', ...counter((c) => Object.values(c.cards ?? {}).filter((x) => x.box >= 4).length, 30) },

  { id: 'preguntas-25', cat: 'preguntas', icon: '🎯', name: 'Calentando', desc: 'Responde 25 preguntas distintas.', ...counter(answered, 25) },
  { id: 'preguntas-100', cat: 'preguntas', icon: '💯', name: 'Centenario', desc: 'Responde 100 preguntas distintas.', ...counter(answered, 100) },
  { id: 'test-entero', cat: 'preguntas', icon: '📝', name: 'El test entero', desc: 'Responde las 100 preguntas del test del temario.', ...fromProgress(testRespondido) },
  {
    id: 'preguntas-todas',
    cat: 'preguntas',
    icon: '🗂️',
    name: 'Las he visto todas',
    desc: 'Responde todas las preguntas del banco al menos una vez.',
    ...fromProgress((c) => {
      const valid = validOf(c).all;
      return [valid.filter((q) => c.answers[q.id]).length, valid.length];
    }),
  },
  { id: 'aciertos-50', cat: 'preguntas', icon: '⭐', name: 'Medio centenar', desc: 'Ten 50 preguntas acertadas (en tu último intento).', ...counter(correct, 50) },
  { id: 'racha-10', cat: 'preguntas', icon: '🔥', name: 'En racha', desc: 'Acierta 10 preguntas seguidas.', ...counter((c) => c.streak.best, 10) },
  { id: 'racha-25', cat: 'preguntas', icon: '☄️', name: 'Imparable', desc: 'Acierta 25 preguntas seguidas.', ...counter((c) => c.streak.best, 25) },
  { id: 'repaso-10', cat: 'preguntas', icon: '🧷', name: 'Esta ya no se escapa', desc: 'Saca 10 preguntas falladas del repaso: cada una acertada tres veces seguidas, en días distintos.', ...counter(repasoSuperadas, 10) },
  { id: 'remontada', cat: 'preguntas', icon: '🔄', name: 'Aprender del error', desc: 'Acierta una pregunta que habías fallado antes.', check: (c) => examAnswers(c).some((a) => a.ko > 0 && a.last === 'ok') },
  { id: 'tema-dominado', cat: 'preguntas', icon: '🏅', name: 'Tema dominado', desc: 'Acierta todas las preguntas de un tema.', ...counter(temasDominados, 1) },

  { id: 'primer-simulacro', cat: 'examen', icon: '⏱️', name: 'Prueba de fuego', desc: 'Termina un simulacro.', ...counter((c) => examAttempts(c, 'simulacro').length, 1) },
  { id: 'simulacros-5', cat: 'examen', icon: '🗓️', name: 'Rodaje', desc: 'Termina 5 simulacros.', ...counter((c) => examAttempts(c, 'simulacro').length, 5) },
  {
    id: 'simulacro-70',
    cat: 'examen',
    icon: '🏆',
    name: 'Listo para el examen',
    desc: 'Saca al menos un 70 % de aciertos netos en un simulacro en el que no hubieras visto antes más de la mitad de las preguntas.',
    check: (c) => examAttempts(c, 'simulacro').some((a) => pctOf(a) >= 0.7 && seenFrac(a) !== null && seenFrac(a) <= 0.5),
  },
  {
    id: 'nivel-real',
    cat: 'examen',
    icon: '🎯',
    name: 'Nivel real',
    desc: 'Aprueba (al menos la mitad de aciertos netos) un simulacro en el que todas las preguntas eran nuevas para ti.',
    check: (c) => examAttempts(c, 'simulacro').some((a) => pctOf(a) >= 0.5 && seenFrac(a) === 0),
  },

  { id: 'road-1', cat: 'road', icon: '🚩', name: 'Primer tramo', desc: 'Supera tu primer tramo del Road: 10 preguntas seguidas sin fallar.', ...counter(roadCleared, 1) },
  { id: 'road-5', cat: 'road', icon: '🛣️', name: 'Kilómetros', desc: 'Supera 5 tramos del Road.', ...counter(roadCleared, 5) },
  ...Array.from({ length: N_BLOQUES }, (_, i) => i + 1).map((n) => ({
    id: `road-jefe-${n}`,
    cat: 'road',
    icon: ['🏰', '🗿', '🐉'][n - 1],
    name: `Jefe del bloque ${ROMAN[n - 1]}`,
    desc: `Vence al jefe del bloque ${ROMAN[n - 1]} en el Road.`,
    check: (c) => stageCleared(c.road, roadOf(c), `B${n}-jefe`),
  })),
  { id: 'road-meta', cat: 'road', icon: '🏁', name: 'Fin de trayecto', desc: 'Completa el Road entero, meta incluida.', ...fromProgress((c) => [roadCleared(c), roadOf(c).length]) },
  { id: 'road-limpio', cat: 'road', icon: '✨', name: 'Sin tropiezos', desc: 'Supera 3 tramos seguidos del Road a la primera.', ...counter((c) => cleanStreak(c.road, roadOf(c)), 3) },
  { id: 'loco-1', cat: 'road', icon: '🎲', name: 'Tirada alocada', desc: 'Supera un tramo del camino alocado: 10 preguntas seguidas de cualquier tema.', ...counter(locoCleared, 1) },
  { id: 'loco-meta', cat: 'road', icon: '🌀', name: 'Caos dominado', desc: 'Completa el camino alocado entero.', ...fromProgress((c) => [locoCleared(c), roadOf(c).length]) },
  { id: 'road-perseverante', cat: 'road', icon: '🧗', name: 'Perseverante', desc: 'Supera un tramo del Road que habías fallado 3 veces o más.', check: (c) => passedAfterFails(c.road, roadOf(c), 3) },

  { id: 'dias-3', cat: 'constancia', icon: '📅', name: 'Tres en raya', desc: 'Estudia 3 días seguidos.', ...counter((c) => dayStreak(c.days), 3) },
  { id: 'dias-7', cat: 'constancia', icon: '🗓️', name: 'Semana completa', desc: 'Estudia 7 días seguidos.', ...counter((c) => dayStreak(c.days), 7) },
  { id: 'dias-30', cat: 'constancia', icon: '🌳', name: 'Hábito de opositor', desc: 'Acumula 30 días de estudio.', ...counter((c) => c.days.length, 30) },
];

// Los niveles viven en data/niveles.js (los pinta la cabecera); se
// reexportan aquí para quien ya los toma de este módulo.
export { xpOf, LEVELS, levelOf };

// Logros que se acaban de conseguir (no ganados todavía y con check cierto).
export function newlyEarned(ctx, badges) {
  return LOGROS.filter((l) => !badges[l.id] && l.check(ctx)).map((l) => l.id);
}

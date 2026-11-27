// Experiencia y niveles: una forma sencilla de ver el avance de un vistazo.
// Va aparte de los logros (data/logros.js) porque lo pinta la cabecera en
// todas las páginas y no debe arrastrar el temario ni el banco a la carga
// inicial: solo usa el progreso guardado.

export const examAnswers = (ctx) => Object.values(ctx.answers);
export const answered = (ctx) => examAnswers(ctx).length;
export const correct = (ctx) => examAnswers(ctx).filter((a) => a.last === 'ok').length;
// Ejercicios de la página Practica resueltos (todos los tipos).
export const drillsSolved = (ctx) => Object.values(ctx.drills ?? {}).reduce((a, b) => a + b, 0);

export function xpOf(ctx, badges = {}) {
  const lessons = Object.entries(ctx.lessons).filter(([, l]) => l.done);
  const temas = lessons.filter(([id]) => /^B\dT\d\d$/.test(id)).length;
  return (
    (lessons.length - temas) * 20 +
    temas * 15 +
    correct(ctx) * 3 +
    answered(ctx) +
    drillsSolved(ctx) * 2 +
    ctx.attempts.length * 25 +
    ((ctx.road?.cleared ?? 0) + (ctx.roadLoco?.cleared ?? 0)) * 15 +
    Object.keys(badges).length * 10
  );
}

export const LEVELS = [
  { min: 0, name: 'En la cochera' },
  { min: 100, name: 'Arrancando motores' },
  { min: 250, name: 'Primera parada' },
  { min: 500, name: 'Línea regular' },
  { min: 850, name: 'Conductor de confianza' },
  { min: 1300, name: 'Ruta dominada' },
  { min: 1900, name: 'Experto en el temario' },
  { min: 2600, name: 'Listo para el examen' },
];

export function levelOf(xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].min) i++;
  const next = LEVELS[i + 1];
  return { n: i + 1, name: LEVELS[i].name, xp, from: LEVELS[i].min, to: next?.min ?? null };
}

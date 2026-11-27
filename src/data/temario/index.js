// Temario de la oposición BFS: los 11 temas de la formación del conductor
// profesional de viajeros (CAP), agrupados en los tres bloques de materias
// de la cualificación (RD 284/2021). Cada tema lleva una ficha de repaso
// propia y un test corto; sus preguntas se enlazan por el campo `tema` de
// cada pregunta del banco.
//
// Ids «B<bloque>T<nº de tema>»: el número del tema es correlativo en todo
// el temario (del 1 al 11), como en el PDF.
import { bloque1 } from './bloque1.js';
import { bloque2 } from './bloque2.js';
import { bloque3 } from './bloque3.js';

export const BLOQUES = [
  { n: 1, roman: 'I', title: 'Conducción racional y segura', temas: bloque1 },
  { n: 2, roman: 'II', title: 'Aplicación de la reglamentación', temas: bloque2 },
  { n: 3, roman: 'III', title: 'Salud, seguridad, servicio y logística', temas: bloque3 },
];

export const TEMAS = BLOQUES.flatMap((b) => b.temas.map((t) => ({ ...t, bloque: b.n, roman: b.roman, n: Number(t.id.slice(3)) })));

const byId = new Map(TEMAS.map((t) => [t.id, t]));
export const findTema = (id) => byId.get(id) ?? null;

// «B2T06» → «Tema 6»
export const temaLabel = (id) => {
  const t = findTema(id);
  return t ? `Tema ${t.n}` : id;
};

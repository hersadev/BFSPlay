// Genera src/data/resumen.json: los recuentos que pinta la portada (temas,
// preguntas y tarjetas). Así la portada no importa el temario ni el banco,
// que se descargan solo al entrar en sus apartados.
//   npm run resumen
// Se ejecuta solo antes de `npm run dev` y `npm run build`; el test
// tests/resumen.test.js avisa si el fichero no está al día.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { TEMAS } from '../src/data/temario/index.js';
import { BANK, TEST_QUESTIONS } from '../src/data/preguntas/index.js';
import { TARJETAS } from '../src/data/tarjetas.js';

export const FICHERO = new URL('../src/data/resumen.json', import.meta.url);

export const buildResumen = () => ({
  temas: TEMAS.length,
  preguntas: BANK.length,
  test: TEST_QUESTIONS.length,
  tarjetas: TARJETAS.length,
  temasOrden: TEMAS.map((t) => ({ id: t.id, short: t.short })),
});

export const serializar = (resumen) => `${JSON.stringify(resumen, null, 2)}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(FICHERO, serializar(buildResumen()));
}

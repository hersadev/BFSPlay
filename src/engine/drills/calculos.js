// Ejercicios generados al azar a partir de los datos del temario. Cada tipo
// tiene make(rng) → { prompt, fields, choices?, explain }. Con `choices` el
// ejercicio se responde pulsando una opción (un solo campo de tipo choice);
// si no, escribiendo números enteros (tipo int).
//
// Los datos se eligen para que todas las cuentas salgan exactas.

import { int, pick } from './random.js';

const miles = (n) => n.toLocaleString('es-ES');
const kg = (n) => `${miles(n)} kg`;
const shuffle = (list, rng) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const hours = (h) => `${String(h).replace('.', ',')} h`;

// Una pregunta de elegir: el campo «c» y sus opciones barajadas.
const choice = (rng, prompt, right, wrong, explain) => ({
  prompt,
  choices: shuffle([right, ...wrong], rng),
  fields: [{ key: 'c', label: 'Respuesta', type: 'choice', answer: right }],
  explain,
});

export const CALC_KINDS = {
  cargaUtil: {
    label: 'Carga útil',
    group: 'calculos',
    make(rng) {
      if (rng() < 0.5) {
        const mma = pick(rng, [12000, 14000, 16000, 18000, 19000, 26000]);
        const tara = int(rng, Math.ceil(mma * 0.0045), Math.floor(mma * 0.007)) * 100;
        return {
          prompt: `Un vehículo tiene una **MMA de ${kg(mma)}** y una **tara de ${kg(tara)}**. ¿Cuál es su **carga útil**?`,
          fields: [{ key: 'n', label: 'Carga útil (kg)', type: 'int', answer: mma - tara, placeholder: '0' }],
          explain: `**Carga útil = MMA − tara**: ${miles(mma)} − ${miles(tara)} = **${kg(mma - tara)}**. Es un límite teórico: además hay que respetar la masa máxima de cada eje (5.4).`,
        };
      }
      const mma = pick(rng, [36000, 38000, 40000, 42000, 44000]);
      const tractor = int(rng, 60, 85) * 100;
      const remolque = int(rng, 50, 80) * 100;
      const tara = tractor + remolque;
      return {
        prompt: `Un conjunto de **tractor y semirremolque** tiene una **MMA de ${kg(mma)}**. La tara del tractor es de **${kg(tractor)}** y la del semirremolque, de **${kg(remolque)}**. ¿Cuál es la **carga útil del conjunto**?`,
        fields: [{ key: 'n', label: 'Carga útil (kg)', type: 'int', answer: mma - tara, placeholder: '0' }],
        explain: `Primero la **tara total**, que es la suma de las taras: ${miles(tractor)} + ${miles(remolque)} = ${kg(tara)}. Después, **MMA del conjunto − tara total**: ${miles(mma)} − ${miles(tara)} = **${kg(mma - tara)}** (5.4).`,
      };
    },
  },

  masaCarga: {
    label: 'Masa en carga',
    group: 'calculos',
    make(rng) {
      const plazas = pick(rng, [35, 50, 55, 59]);
      const pax = int(rng, Math.round(plazas * 0.5), plazas);
      const medio = pick(rng, [70, 75, 80]);
      const tara = pick(rng, [11500, 12000, 12500, 13000]);
      const equipaje = int(rng, 4, 12) * 100;
      const mma = 19500;
      const enCarga = tara + pax * medio + equipaje;
      // Con estos números nunca se supera la MMA: el margen es lo que queda.
      return {
        prompt: `Un autocar de **${plazas} plazas** tiene una tara de **${kg(tara)}** y una MMA de **${kg(mma)}**. Viajan **${pax} pasajeros** (calcula **${medio} kg** de media por persona, conductor incluido en la tara) y **${kg(equipaje)}** de equipaje. ¿Cuál es su **masa en carga** y cuántos kg le quedan hasta la MMA?`,
        fields: [
          { key: 'masa', label: 'Masa en carga (kg)', type: 'int', answer: enCarga, placeholder: '0' },
          { key: 'libre', label: 'Hasta la MMA (kg)', type: 'int', answer: mma - enCarga, placeholder: '0' },
        ],
        explain: `La **masa en carga** es la masa real con ocupantes y carga: ${miles(tara)} (tara) + ${pax} × ${medio} (${miles(pax * medio)}, pasajeros) + ${miles(equipaje)} (equipaje) = **${kg(enCarga)}**. Hasta la MMA quedan ${miles(mma)} − ${miles(enCarga)} = **${kg(mma - enCarga)}**. Ojo: aunque no se supere la MMA, una bodega mal repartida puede sobrecargar un eje (5.4 y 5.6).`,
      };
    },
  },

  reaccion: {
    label: 'Distancia de detención',
    group: 'calculos',
    make(rng) {
      const v = pick(rng, [36, 54, 72, 90, 108]);
      const ms = (v * 10) / 36; // v ÷ 3,6, exacto: las velocidades son múltiplos de 18
      const t = pick(rng, [1, 1, 2, 3]);
      const reaccion = ms * t;
      const frenado = int(rng, 4, 16) * 5;
      return {
        prompt: `Un autocar circula a **${v} km/h**. El conductor tarda **${t} s** en reaccionar ante un peligro y después necesita **${frenado} m** para frenar. ¿Qué distancia recorre mientras reacciona y cuál es la **distancia de detención**?`,
        fields: [
          { key: 'r', label: 'Distancia de reacción (m)', type: 'int', answer: reaccion, placeholder: '0' },
          { key: 'd', label: 'Distancia de detención (m)', type: 'int', answer: reaccion + frenado, placeholder: '0' },
        ],
        explain: `Para pasar de km/h a metros por segundo se divide entre 3,6: ${v} ÷ 3,6 = ${ms} m/s. Durante el **tiempo de reacción** el vehículo sigue avanzando: ${ms} × ${t} = **${reaccion} m**. **Distancia de detención = reacción + frenado**: ${reaccion} + ${frenado} = **${reaccion + frenado} m** (3.4). Con fatiga, alcohol o distracciones el tiempo de reacción crece, y con él toda la distancia.`,
      };
    },
  },

  energia: {
    label: 'Energía y velocidad',
    group: 'calculos',
    make(rng) {
      const [a, b] = pick(rng, [
        [30, 60],
        [40, 80],
        [50, 100],
        [60, 120],
        [30, 90],
        [20, 60],
        [40, 120],
        [25, 100],
        [20, 80],
      ]);
      const f = (b / a) ** 2;
      return {
        prompt: `Si un autocar pasa de **${a} km/h** a **${b} km/h**, ¿por cuánto se multiplica su **energía cinética**?`,
        fields: [{ key: 'n', label: 'Se multiplica por', type: 'int', answer: f, placeholder: '0' }],
        explain: `La energía cinética **crece con el cuadrado de la velocidad**. La velocidad se multiplica por ${b / a}, así que la energía lo hace por ${b / a}² = **${f}**. Esa energía es la que hay que disipar al frenar o la que se libera en un choque; y, a igual velocidad, un vehículo con más masa tiene más (3.6.2).`,
      };
    },
  },

  pausas: {
    label: 'Pausas',
    group: 'normas',
    make(rng) {
      const h = pick(rng, [5, 5.5, 6, 6.5, 7, 8, 8.5, 9, 9.5, 10, 11]);
      const right = h > 9 ? '45 minutos' : h > 6 ? '30 minutos' : 'Ninguna obligatoria';
      const why =
        h > 9
          ? `Supera las 9 horas de trabajo diario, así que la pausa mínima es de **45 minutos**.`
          : h > 6
            ? `Supera las 6 horas de jornada continuada (pero no las 9 diarias): pausa mínima de **30 minutos**.`
            : `No **supera** las 6 horas continuadas: con ${hours(h)} no hay pausa mínima obligatoria por esta regla.`;
      return choice(
        rng,
        `Un conductor va a trabajar **${hours(h)} seguidas** en su jornada de hoy. ¿Qué pausa mínima le corresponde?`,
        right,
        ['Ninguna obligatoria', '30 minutos', '45 minutos'].filter((x) => x !== right),
        `${why} Las reglas: más de **6 h** continuadas → **30 min**; más de **9 h** diarias → **45 min**. Las pausas no son tiempo de trabajo efectivo ni se confunden con los descansos diarios o semanales (6.1).`,
      );
    },
  },

  semanas: {
    label: 'Jornada semanal',
    group: 'normas',
    make(rng) {
      const kind = pick(rng, ['cumple', 'promedio', 'pico']);
      const a = int(rng, 4, 12);
      const b = 16 - a;
      let h1;
      let h2;
      if (kind === 'pico') {
        h1 = pick(rng, [61, 62, 64]);
        h2 = pick(rng, [36, 38, 40]);
      } else if (kind === 'promedio') {
        h1 = pick(rng, [52, 54, 56, 58]);
        h2 = pick(rng, [50, 52]);
      } else {
        h1 = pick(rng, [54, 56, 58, 60]);
        h2 = pick(rng, [36, 38, 40, 42]);
      }
      const media = (a * h1 + b * h2) / 16;
      // Si el «cumple» sale por encima de 48 de media, se recalcula como promedio.
      const real = h1 > 60 || h2 > 60 ? 'pico' : media > 48 ? 'promedio' : 'cumple';
      const OPTS = {
        cumple: 'Cumple los límites',
        promedio: 'No: supera las 48 h de promedio',
        pico: 'No: alguna semana supera las 60 h',
      };
      const fmt = (x) => x.toLocaleString('es-ES', { maximumFractionDigits: 2 });
      return choice(
        rng,
        `En los últimos **4 meses** (16 semanas), un conductor ha hecho **${a} semanas de ${h1} h** y **${b} semanas de ${h2} h** de trabajo efectivo. ¿Cumple los límites de jornada?`,
        OPTS[real],
        Object.entries(OPTS)
          .filter(([k]) => k !== real)
          .map(([, v]) => v),
        `Hay dos límites a la vez: **48 h de promedio** en 4 meses y **60 h como máximo** en cualquier semana. El promedio es (${a} × ${h1} + ${b} × ${h2}) ÷ 16 = **${fmt(media)} h**${media > 48 ? ', por encima de 48' : ', dentro de 48'}; y la semana más larga tiene **${Math.max(h1, h2)} h**${Math.max(h1, h2) > 60 ? ', que supera las 60' : ''}. ${real === 'cumple' ? 'Las dos cosas se cumplen.' : real === 'pico' ? 'Aunque el promedio salga bien, ninguna semana puede pasar de 60 h.' : 'Ninguna semana pasa de 60 h, pero el promedio sí supera 48.'} (6.1)`,
      );
    },
  },

  antiguedad: {
    label: 'Antigüedad del autocar escolar',
    group: 'normas',
    make(rng) {
      const curso = int(rng, 2026, 2029);
      const years = pick(rng, [7, 9, 10, 10, 11, 13, 15, 16, 16, 17]);
      // Matrícula: `years` años antes del 1 de septiembre, ± unos meses.
      const shift = pick(rng, [-4, -2, -1, 1, 3, 5]);
      const y = curso - years;
      const m = 9 + shift; // 5 … 14
      const date = new Date(Date.UTC(m > 12 ? y + 1 : y, (m > 12 ? m - 12 : m) - 1, int(rng, 1, 28)));
      const ref = new Date(Date.UTC(curso, 8, 1));
      const plus = (n) => new Date(Date.UTC(date.getUTCFullYear() + n, date.getUTCMonth(), date.getUTCDate()));
      const general = plus(10) >= ref;
      const excep = plus(16) >= ref;
      const fmt = (d) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
      const full = ref.getUTCFullYear() - date.getUTCFullYear() - (ref < plus(ref.getUTCFullYear() - date.getUTCFullYear()) ? 1 : 0);
      const OPTS = {
        general: 'Sí: no supera los 10 años',
        excep: 'Solo si cumple los requisitos de la excepción (hasta 16 años)',
        no: 'No: supera los 16 años',
      };
      const right = general ? 'general' : excep ? 'excep' : 'no';
      return choice(
        rng,
        `Un autocar matriculado el **${fmt(date)}** se quiere usar en un transporte escolar regular de uso especial en el curso que empieza en septiembre de **${curso}**. ¿Puede hacerlo?`,
        OPTS[right],
        Object.entries(OPTS)
          .filter(([k]) => k !== right)
          .map(([, v]) => v),
        `La antigüedad se calcula a **1 de septiembre** de ${curso}: el autocar tiene entonces **${full} años** cumplidos${general ? '' : ' (y algunos días o meses)'}. Regla general: **no superar 10 años**; con las excepciones legales, hasta **16**; y **ningún** vehículo de este régimen puede superar los 16 al empezar el curso (7.1).`,
      );
    },
  },

  cap: {
    label: 'CAP y formación continua',
    group: 'normas',
    make(rng) {
      const kind = pick(rng, ['primero', 'total', 'periodos']);
      if (kind === 'primero') {
        const year = int(rng, 2019, 2026);
        return {
          prompt: `Una conductora obtuvo su primer CAP en **marzo de ${year}**. ¿Antes de qué **año** (mismo mes) tiene que haber hecho su primer curso de formación continua?`,
          fields: [{ key: 'n', label: 'Año', type: 'int', answer: year + 5, placeholder: 'AAAA' }],
          explain: `El primer curso de formación continua se hace **antes de que pasen cinco años** desde el primer CAP: marzo de ${year} + 5 = **marzo de ${year + 5}**. Después, al menos **cada 5 años** (6.3).`,
        };
      }
      if (kind === 'total') {
        const n = pick(rng, [10, 15, 20, 25, 30]);
        const cursos = n / 5;
        return {
          prompt: `Un conductor obtiene el CAP por la vía **ordinaria** y conduce **${n} años**, renovando siempre a tiempo. ¿Cuántas **horas** de formación habrá hecho en total, contando la cualificación inicial y la formación continua?`,
          fields: [{ key: 'n', label: 'Horas', type: 'int', answer: 280 + cursos * 35, placeholder: '0' }],
          explain: `Cualificación inicial **ordinaria: 280 h** (la acelerada son 140). Formación continua: **35 h cada 5 años**, así que en ${n} años son ${cursos} cursos × 35 = ${cursos * 35} h. Total: 280 + ${cursos * 35} = **${280 + cursos * 35} h** (6.3).`,
        };
      }
      return {
        prompt: `Si el curso de **formación continua** del CAP se divide en periodos discontinuos, ¿cuántos periodos puede tener **como máximo**?`,
        fields: [{ key: 'n', label: 'Periodos', type: 'int', answer: 5, placeholder: '0' }],
        explain: `El curso es de **35 h** y cada periodo debe durar **al menos 7 h**: 35 ÷ 7 = **5** periodos como máximo, impartidos por la **misma empresa CAP** y dentro del **mismo año natural** (6.3).`,
      };
    },
  },

  fuego: {
    label: 'Clases de fuego',
    group: 'reconocer',
    make(rng) {
      const [what, cls] = pick(rng, [
        ['madera', 'A'],
        ['papel y cartón', 'A'],
        ['tejidos de los asientos', 'A'],
        ['gasolina', 'B'],
        ['gasóleo', 'B'],
        ['disolventes', 'B'],
        ['butano', 'C'],
        ['propano', 'C'],
        ['gas natural', 'C'],
        ['metales combustibles', 'D'],
        ['aceite de una freidora', 'F'],
        ['grasas de cocina', 'F'],
      ]);
      const NAMES = { A: 'sólidos', B: 'líquidos inflamables', C: 'gases inflamables', D: 'metales combustibles', F: 'aceites y grasas de cocina' };
      return choice(
        rng,
        `Arde **${what}**. ¿De qué clase es el fuego?`,
        cls,
        Object.keys(NAMES).filter((k) => k !== cls).slice(0, 3),
        `Clase **${cls}**: ${NAMES[cls]}. Recuerda: **A** sólidos, **B** líquidos inflamables, **C** gases, **D** metales, **F** aceites y grasas de cocina. Los fuegos eléctricos no son una clase propia, y nunca se echa agua sobre líquidos inflamables ni sobre equipos con tensión (10.3).`,
      );
    },
  },

  selector: {
    label: 'Cambio automático',
    group: 'reconocer',
    make(rng) {
      const [sit, pos] = pick(rng, [
        ['Dejas el autocar estacionado y quieres **bloquear la transmisión**.', 'P'],
        ['Tienes que **retroceder** para entrar en la cochera.', 'R'],
        ['Quieres dejar la transmisión en **punto muerto** con el vehículo parado.', 'N'],
        ['Vas a **circular hacia delante** por ciudad.', 'D'],
        ['Has terminado el servicio y vas a **apagar el motor y bajar** del vehículo.', 'P'],
        ['Necesitas hacer una **maniobra marcha atrás** en la estación.', 'R'],
      ]);
      const NAMES = { P: 'Parking: estacionamiento, bloquea la transmisión', R: 'Reverse: marcha atrás', N: 'Neutral: punto muerto', D: 'Drive: marcha hacia delante' };
      return choice(
        rng,
        `${sit} ¿Qué posición del selector usas?`,
        pos,
        Object.keys(NAMES).filter((k) => k !== pos),
        `**${pos}** = ${NAMES[pos]}. R y P solo se seleccionan con el vehículo **completamente detenido**, y **N nunca** se usa para bajar pendientes (5.3).`,
      );
    },
  },

  sancion: {
    label: 'Sanciones del tacógrafo',
    group: 'reconocer',
    make(rng) {
      const [conducta, right] = pick(rng, [
        ['**Manipular** el tacógrafo para alterar sus mediciones', '4.001 – 6.000 €'],
        ['Instalar un **dispositivo** para alterar el funcionamiento del tacógrafo', '4.001 – 6.000 €'],
        ['**No utilizar** el tacógrafo obligatorio', '2.001 – 4.000 €'],
        ['Conducir con la **tarjeta de otro conductor**', '2.001 – 4.000 €'],
        ['**No insertar la tarjeta** cuando es obligatorio (supuesto tipificado)', '2.001 – 4.000 €'],
      ]);
      return choice(
        rng,
        `${conducta}. Según la LOTT, ¿qué multa le corresponde?`,
        right,
        ['4.001 – 6.000 €', '2.001 – 4.000 €', '401 – 1.000 €', '1.001 – 2.000 €'].filter((x) => x !== right).slice(0, 3),
        `Todas estas conductas son infracciones **muy graves** de la Ley 16/1987 (LOTT): **manipular** (o instalar dispositivos para alterar) se multa con **4.001 a 6.000 €**; **no usar** el tacógrafo o la **tarjeta** (no insertarla, usar la de otro), con **2.001 a 4.000 €** (6.2).`,
      );
    },
  },

  rcp: {
    label: 'RCP',
    group: 'reconocer',
    make(rng) {
      const ciclos = int(rng, 2, 8);
      return {
        prompt: `Haces **${ciclos} ciclos completos** de RCP a un adulto. ¿Cuántas **compresiones** y cuántas **ventilaciones** has hecho?`,
        fields: [
          { key: 'c', label: 'Compresiones', type: 'int', answer: ciclos * 30, placeholder: '0' },
          { key: 'v', label: 'Ventilaciones', type: 'int', answer: ciclos * 2, placeholder: '0' },
        ],
        explain: `Cada ciclo son **30 compresiones y 2 ventilaciones**: ${ciclos} × 30 = **${ciclos * 30}** y ${ciclos} × 2 = **${ciclos * 2}**. A **100-120** compresiones por minuto, **5-6 cm** de profundidad, y el DEA en cuanto llegue (10.2).`,
      };
    },
  },
};

// Grupos de la página de prácticas, en orden.
export const CALC_GROUPS = [
  { id: 'calculos', title: 'Cálculos', text: 'Carga útil, masa en carga, distancia de detención y energía. Las cuentas que pueden caer con números.' },
  { id: 'normas', title: 'Normativa con números', text: 'Pausas, jornada semanal, antigüedad del autocar escolar y CAP: aplicar las cifras a casos concretos.' },
  { id: 'reconocer', title: 'Reconocer', text: 'Clases de fuego, posiciones del cambio automático, multas del tacógrafo y RCP.' },
];

// Entero escrito como sea: «8.000», «8 000 kg», «-1200», «1.200 €».
export const parseInt10 = (raw) => {
  const s = String(raw).trim().replace(/[\s.]/g, '').replace(/(kg|m|h|€|años?)$/i, '');
  return /^-?\d+$/.test(s) ? Number(s) : null;
};

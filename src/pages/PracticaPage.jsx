import { useState } from 'react';
import { BLOQUES, TEMAS } from '../data/temario';
import { TARJETAS } from '../data/tarjetas.js';
import { useProgress } from '../store/progress';
import { href, navigate } from '../hooks/useRoute';
import Flashcards from '../components/repaso/Flashcards';
import TemaTest from '../components/repaso/TemaTest';
import Drill from '../components/drill/Drill';
import { DRILL_GROUPS, kindsOf } from '../engine/drills/index.js';

const TABS = [
  ['tarjetas', 'Tarjetas', 'Cifras, siglas y normas con repaso espaciado'],
  ['ejercicios', 'Ejercicios', 'Cálculos y casos generados al azar'],
  ['tests', 'Test por bloque', 'Rondas de 10 preguntas variadas'],
];
// Aciertos de cada tipo de ejercicio para darlo por dominado.
const NEED = 5;
const TEMAS_TARJETAS = TEMAS.filter((t) => TARJETAS.some((c) => c.tema === t.id)).map((t) => t.id);

// Practica: lo que no es una pregunta suelta del banco. Tres pestañas en la
// URL (#/practica?tab=ejercicios) para poder enlazarlas desde la portada y
// el temario.
export default function PracticaPage({ params }) {
  const tab = TABS.some(([id]) => id === params.get('tab')) ? params.get('tab') : 'tarjetas';
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-100">Practica</h1>
      <p className="mt-1 text-gray-400">
        Memoriza los datos que más caen, aplica las cifras a casos concretos y comprueba cada bloque con tests variados.
      </p>

      <div role="tablist" aria-label="Tipo de práctica" className="mt-5 grid gap-2 sm:grid-cols-3">
        {TABS.map(([id, title, text]) => (
          <a
            key={id}
            role="tab"
            aria-selected={tab === id}
            href={href('practica', { tab: id })}
            className={`rounded-xl border p-3 ${tab === id ? 'border-yellow-400 bg-yellow-900/20' : 'border-gray-700 hover:border-gray-500'}`}
          >
            <span className="font-semibold text-gray-100">{title}</span>
            <span className="mt-0.5 block text-xs text-gray-400">{text}</span>
          </a>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'tarjetas' && <Tarjetas initial={params.get('tema') ?? 'todos'} />}
        {tab === 'ejercicios' && <Ejercicios grupo={params.get('grupo')} />}
        {tab === 'tests' && <Tests bloque={params.get('bloque')} />}
      </div>
    </div>
  );
}

function Tarjetas({ initial }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-400">
        {TARJETAS.length} tarjetas con lo que el temario pide memorizar. Cada una que sabes vuelve más tarde (1, 3, 7, 15 y 30 días); la
        que fallas, vuelve hoy. Así se fijan sin repasarlo todo cada día.
      </p>
      <Flashcards temas={TEMAS_TARJETAS} initial={initial} />
    </div>
  );
}

function Ejercicios({ grupo }) {
  const drills = useProgress((s) => s.drills) ?? {};
  const solveDrill = useProgress((s) => s.solveDrill);
  const current = DRILL_GROUPS.find((g) => g.id === grupo) ?? DRILL_GROUPS[0];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Grupo de ejercicios">
        {DRILL_GROUPS.map((g) => {
          const kinds = kindsOf(g.id);
          const done = kinds.filter((k) => (drills[k] ?? 0) >= NEED).length;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={g.id === current.id}
              onClick={() => navigate('practica', { tab: 'ejercicios', grupo: g.id })}
              className={`rounded-full border px-3 py-1 text-sm ${g.id === current.id ? 'border-yellow-400 text-yellow-300' : 'border-gray-600 text-gray-300 hover:border-gray-400'}`}
            >
              {done === kinds.length ? '✓ ' : ''}
              {g.title} · {done}/{kinds.length}
            </button>
          );
        })}
      </div>
      <p className="text-sm text-gray-400">
        {current.text} Cada ejercicio sale con datos nuevos; acierta {NEED} de cada tipo para dominarlo. Si fallas, se explica cómo se
        hace y no pasa nada.
      </p>
      <Drill key={current.id} tabs={kindsOf(current.id).map((kind) => ({ kind, need: NEED }))} counts={drills} onSolved={solveDrill} />
    </div>
  );
}

function Tests({ bloque }) {
  const lessons = useProgress((s) => s.lessons);
  const completeLesson = useProgress((s) => s.completeLesson);
  const [b, setB] = useState(() => BLOQUES.find((x) => String(x.n) === bloque) ?? BLOQUES[0]);
  const id = `test-B${b.n}`;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bloque">
        {BLOQUES.map((x) => (
          <button
            key={x.n}
            type="button"
            role="tab"
            aria-selected={x.n === b.n}
            onClick={() => setB(x)}
            className={`rounded-full border px-3 py-1 text-sm ${x.n === b.n ? 'border-yellow-400 text-yellow-300' : 'border-gray-600 text-gray-300 hover:border-gray-400'}`}
          >
            {lessons[`test-B${x.n}`]?.done ? '✓ ' : ''}Bloque {x.roman}
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-400">
        <strong className="text-gray-200">Bloque {b.roman} · {b.title}</strong> (temas {b.temas.map((t) => Number(t.id.slice(3))).join(', ')}).
        Cada ronda mezcla preguntas del banco, de los tests de las fichas y de las tarjetas. Saca 8 de 10 para superarlo.
        {lessons[id]?.done && <span className="text-green-300"> ✓ Ya lo tienes superado.</span>}
      </p>
      <TemaTest key={b.n} temas={b.temas.map((t) => t.id)} done={Boolean(lessons[id]?.done)} onPass={() => completeLesson(id)} />
    </div>
  );
}

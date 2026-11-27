import { lazy, Suspense } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useProgress } from '../store/progress';
import { href } from '../hooks/useRoute';
import { SECTIONS } from '../data/secciones';
import { answered, correct } from '../data/niveles.js';
import RESUMEN from '../data/resumen.json';

// La portada solo usa recuentos ya calculados (data/resumen.json, ver
// scripts/resumen.js): el temario y el banco se descargan al entrar en sus
// apartados. El panel de hoy sí necesita el banco para montar la sesión,
// así que se carga aparte, después de pintar lo demás.
const HoyPanel = lazy(() => import('../components/hoy/HoyPanel'));

export default function HomePage() {
  const { lessons, answers, attempts } = useProgress(
    useShallow((s) => ({ lessons: s.lessons, answers: s.answers, attempts: s.attempts })),
  );
  const fichas = RESUMEN.temasOrden.filter((t) => lessons[t.id]?.done).length;
  const seen = Math.min(answered({ answers }), RESUMEN.preguntas);
  const ok = correct({ answers });
  const next = RESUMEN.temasOrden.find((t) => !lessons[t.id]?.done);
  const isNew = fichas === 0 && seen === 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-yellow-400">Oposición BFS · Conductor de autobús</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-100 sm:text-4xl">Prepara el temario practicando, tema a tema</h1>
        <p className="mt-3 text-lg text-gray-400">
          Repasa los {RESUMEN.temas} temas con fichas claras, entrena con {RESUMEN.preguntas} preguntas (las {RESUMEN.test} del test del
          temario y muchas más), memoriza las cifras con tarjetas y ensaya el examen contra el reloj. Todo se guarda en tu navegador.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {next && (
            <a href={href(`temario/${next.id}`)} className="rounded-lg bg-yellow-400 px-5 py-2.5 font-semibold text-gray-950 hover:bg-yellow-300">
              {isNew ? 'Empezar por el tema 1' : `Seguir: ${next.short}`} →
            </a>
          )}
          <a href={href('preguntas')} className="rounded-lg border border-gray-600 px-5 py-2.5 text-gray-200 hover:border-gray-400">
            Ir directo a las preguntas
          </a>
        </div>
      </section>

      {!isNew && (
        <section className="mt-8 grid gap-3 sm:grid-cols-4">
          <Stat value={`${fichas}/${RESUMEN.temas}`} label="fichas del temario superadas" />
          <Stat value={`${seen}/${RESUMEN.preguntas}`} label="preguntas practicadas" />
          <Stat value={seen ? `${Math.round((ok / seen) * 100)} %` : '—'} label="aciertos (último intento)" />
          <Stat value={attempts.length} label="simulacros hechos" />
        </section>
      )}
      <Suspense fallback={<div className="mt-8 min-h-[16rem] rounded-xl border border-gray-800 bg-gray-900/50" aria-hidden="true" />}>
        <HoyPanel />
      </Suspense>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map((s) => (
          <a key={s.path} href={href(s.path)} className="group rounded-xl border border-gray-700 bg-gray-900 p-5 hover:border-yellow-400">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gray-800 text-lg" aria-hidden="true">
              {s.icon}
            </span>
            <h2 className="mt-3 font-semibold text-gray-100 group-hover:text-yellow-300">{s.title}</h2>
            <p className="mt-1 text-sm text-gray-400">{s.text}</p>
          </a>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="mb-3 font-semibold text-gray-100">Los temas</h2>
        <div className="flex flex-wrap gap-2">
          {RESUMEN.temasOrden.map((t, i) => (
            <a
              key={t.id}
              href={href(`temario/${t.id}`)}
              className={`rounded-full border px-3 py-1 text-sm hover:border-yellow-400 ${lessons[t.id]?.done ? 'border-green-700 text-green-200' : 'border-gray-700 text-gray-300'}`}
            >
              <span className="mr-1 font-mono text-yellow-400">{i + 1}</span> {t.short}
              {lessons[t.id]?.done && <span className="ml-1">✓</span>}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
      <p className="text-2xl font-semibold text-gray-100">{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </div>
  );
}

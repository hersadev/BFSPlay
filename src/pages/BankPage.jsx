import { useMemo, useState } from 'react';
import { BANK, TEST_QUESTIONS, ORIGENES } from '../data/preguntas';
import { BLOQUES, TEMAS, temaLabel, findTema } from '../data/temario';
import { useProgress } from '../store/progress';
import { navigate } from '../hooks/useRoute';
import QuestionCard from '../components/quiz/QuestionCard';
import { repasoQueue, repasoStats } from '../engine/repaso/falladas.js';
import { today } from '../utils/dates';
import { useKeys } from '../hooks/useKeys';
import KeyHints from '../components/ui/KeyHints';

// Banco de preguntas: filtras por tema, bloque, origen y estado, y practicas
// una a una con corrección y explicación inmediatas. Los filtros viven en la
// URL (#/preguntas?programa=B1T01) para poder enlazarlos desde el temario.
function shuffle(arr, seed) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// «Como en el temario»: por tema y, dentro de cada uno, primero las del test
// (en su orden) y después las propias.
const ORDEN_TEMARIO = new Map(
  [...BANK]
    .sort((a, b) => a.tema.localeCompare(b.tema) || (a.origen === b.origen ? (a.n ?? 0) - (b.n ?? 0) : a.origen === 'test' ? -1 : 1))
    .map((q, i) => [q.id, i]),
);

export default function BankPage({ params }) {
  const answers = useProgress((s) => s.answers);
  const programa = params.get('programa') ?? '';
  const bloque = params.get('bloque') ?? '';
  const estado = params.get('estado') ?? '';
  const orden = params.get('orden') ?? 'aleatorio';
  const origen = params.get('origen') ?? '';
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 233280));
  const [idx, setIdx] = useState(0);

  const set = (patch) => {
    setIdx(0);
    const next = { programa, bloque, estado, orden, origen, ...patch };
    navigate('preguntas', next);
  };

  const matches = (q) =>
    (!programa || q.tema === programa) && (!bloque || q.tema.startsWith(`B${bloque}`)) && (!origen || q.origen === origen);

  // La lista se fija al cambiar los filtros (no al responder): si no, una
  // pregunta de «falladas» que aciertas desaparecería bajo tus pies.
  const list = useMemo(() => {
    // Repaso: solo las falladas que tocan hoy, las más atrasadas primero.
    if (estado === 'repaso') return repasoQueue(BANK, answers, today()).filter(matches);
    const filtered = BANK.filter(
      (q) =>
        matches(q) &&
        (!estado || (estado === 'nuevas' && !answers[q.id]) || (estado === 'falladas' && answers[q.id]?.last === 'ko')),
    );
    return orden === 'aleatorio' ? shuffle(filtered, seed) : [...filtered].sort((a, b) => ORDEN_TEMARIO.get(a.id) - ORDEN_TEMARIO.get(b.id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [programa, bloque, estado, orden, origen, seed]);

  const q = list[Math.min(idx, list.length - 1)];
  const go = (d) => setIdx((i) => Math.max(0, Math.min(list.length - 1, Math.min(i, list.length - 1) + d)));
  useKeys((key) => {
    if (key === 'arrowleft') go(-1);
    else if (key === 'arrowright') go(1);
    else return false;
    return true;
  }, list.length > 0);
  const repaso = useMemo(() => repasoStats(BANK, answers, today()), [answers]);

  const stats = useMemo(
    () =>
      TEMAS.map((t) => {
        const qs = BANK.filter((x) => x.tema === t.id);
        const seen = qs.filter((x) => answers[x.id]);
        const ok = seen.filter((x) => answers[x.id].last === 'ok').length;
        return { ...t, total: qs.length, seen: seen.length, ok };
      }),
    [answers],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-100">Banco de preguntas</h1>
      <p className="mt-1 text-gray-400">
        {BANK.length} preguntas con la respuesta explicada: las {TEST_QUESTIONS.length} del test del temario (con la respuesta de su
        plantilla) y {BANK.length - TEST_QUESTIONS.length} redactadas por BFSPlay a partir del temario, tema a tema.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="space-y-4">
          <Filter label="Tema" value={programa} onChange={(v) => set({ programa: v, bloque: '' })}>
            <option value="">Todos</option>
            {BLOQUES.map((b) => (
              <optgroup key={b.n} label={`Bloque ${b.roman} · ${b.title}`}>
                {b.temas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {`${Number(t.id.slice(3))}. ${t.short}`}
                  </option>
                ))}
              </optgroup>
            ))}
          </Filter>
          <Filter label="Bloque" value={bloque} onChange={(v) => set({ bloque: v, programa: '' })}>
            <option value="">Todos</option>
            {BLOQUES.map((b) => (
              <option key={b.n} value={String(b.n)}>
                {`Bloque ${b.roman} · ${b.title}`}
              </option>
            ))}
          </Filter>
          <Filter label="Origen" value={origen} onChange={(v) => set({ origen: v })}>
            <option value="">Todas</option>
            <option value="test">Solo el test del temario</option>
            <option value="propia">Solo las de BFSPlay</option>
          </Filter>
          <Filter label="Estado" value={estado} onChange={(v) => set({ estado: v })}>
            <option value="">Todas</option>
            <option value="nuevas">Sin responder nunca</option>
            <option value="falladas">Falladas la última vez</option>
            <option value="repaso">Repaso de hoy ({repaso.pendientes})</option>
          </Filter>
          {estado === 'repaso' && (
            <p className="rounded-lg border border-gray-800 p-3 text-xs text-gray-400">
              Cada pregunta que fallas vuelve el mismo día. Si la aciertas, vuelve a los 3 días y después a los 7; al acertarla esas
              tres veces seguidas sale del repaso. Si la fallas, empieza de nuevo. Llevas {repaso.superadas} superada
              {repaso.superadas === 1 ? '' : 's'}.
            </p>
          )}
          <Filter label="Orden" value={orden} onChange={(v) => set({ orden: v })}>
            <option value="aleatorio">Aleatorio</option>
            <option value="temario">Como en el temario</option>
          </Filter>

          <div className="rounded-xl border border-gray-800 p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Tu dominio por tema</p>
            <ul className="space-y-1.5">
              {stats.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => set({ programa: t.id, bloque: '' })} className="w-full text-left text-xs">
                    <div className="flex justify-between gap-2 text-gray-300">
                      <span className={`truncate ${programa === t.id ? 'text-yellow-300' : ''}`}>
                        {t.n}. {t.short}
                      </span>
                      <span className="shrink-0 text-gray-500">
                        {t.ok}/{t.total}
                      </span>
                    </div>
                    <div className="mt-0.5 h-1 rounded bg-gray-800">
                      <div className="h-1 rounded bg-green-500" style={{ width: `${(t.ok / Math.max(1, t.total)) * 100}%` }} />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="min-w-0 space-y-4">
          {!q ? (
            <div className="rounded-xl border border-dashed border-gray-700 p-8 text-center text-gray-400">
              No hay preguntas con estos filtros.
              {estado === 'falladas' && ' ¡No tienes ninguna fallada pendiente!'}
              {estado === 'repaso' &&
                (repaso.enRepaso
                  ? ` Hoy no te toca repasar ninguna. Tienes ${repaso.enRepaso} en repaso para los próximos días.`
                  : ' No tienes ninguna pregunta en repaso: las que falles entrarán aquí.')}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 text-sm text-gray-400">
                <span className="min-w-0 truncate">
                  {Math.min(idx, list.length - 1) + 1} de {list.length}
                  {programa && ` · ${temaLabel(programa)}: ${findTema(programa)?.short ?? ''}`}
                  {bloque && ` · Bloque ${BLOQUES[Number(bloque) - 1]?.roman ?? bloque}`}
                  {origen && ` · ${ORIGENES[origen]?.label ?? ''}`}
                </span>
                {orden === 'aleatorio' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSeed(Math.floor(Math.random() * 233280));
                      setIdx(0);
                    }}
                    className="shrink-0 text-gray-400 hover:text-gray-200"
                  >
                    ⤨ Barajar
                  </button>
                )}
              </div>
              <QuestionCard key={q.id + seed} question={q} mode="practice" keyboard />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => setIdx(idx - 1)}
                  className="rounded-lg border border-gray-600 px-3 py-2 text-sm text-gray-200 disabled:opacity-40"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  disabled={idx >= list.length - 1}
                  onClick={() => setIdx(idx + 1)}
                  className="ml-auto rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-gray-950 hover:bg-yellow-300 disabled:opacity-40"
                >
                  Siguiente →
                </button>
              </div>
              <KeyHints
                items={[
                  [['1–4', 'A–D'], 'responder'],
                  [['←', '→'], 'anterior y siguiente'],
                ]}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function Filter({ label, value, onChange, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-gray-100 focus:border-yellow-400 focus:outline-none"
      >
        {children}
      </select>
    </label>
  );
}

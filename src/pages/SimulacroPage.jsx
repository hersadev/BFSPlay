import { useState } from 'react';
import { BANK, TEST_QUESTIONS } from '../data/preguntas';
import { useProgress } from '../store/progress';
import { useShallow } from 'zustand/react/shallow';
import { navigate } from '../hooks/useRoute';
import ExamRunner from '../components/exam/ExamRunner';
import { buildMixedExam, TAMANOS } from '../engine/simulacro';
import { EnCursoCard } from '../components/exam/EnCurso';
import { confirmReplace, resumeQuestions } from '../components/exam/retomar';

const MEZCLA = 'mezcla';
const TEST = 'test';

const PENALTIES = [
  [1 / 3, '−1/3 por error (cada 3 fallos restan un acierto)'],
  [1 / 4, '−1/4 por error'],
  [0, 'Sin penalización'],
];

// Simulacro con cronómetro y penalización. Puede ser el test del temario
// tal cual (100 preguntas, en su orden) o uno mezclado (engine/simulacro.js),
// que se monta de nuevo cada vez que se empieza.
export default function SimulacroPage() {
  const { settings, updateSettings, attempts } = useProgress(
    useShallow((s) => ({ settings: s.settings, updateSettings: s.updateSettings, attempts: s.attempts })),
  );
  const [modo, setModo] = useState(MEZCLA);
  const [running, setRunning] = useState(null);
  const [soloNuevas, setSoloNuevas] = useState(true);
  const answers = useProgress((s) => s.answers);
  const nuevas = BANK.filter((q) => !answers[q.id]).length;
  const enCurso = useProgress((s) => s.enCurso);
  const pendiente = enCurso?.kind === 'simulacro' ? enCurso : null;
  const n = settings.simulacroN ?? 50;
  // El test entero dura lo mismo por pregunta que el mezclado.
  const minutos = modo === TEST ? Math.round((settings.simulacroMin / n) * TEST_QUESTIONS.length) : settings.simulacroMin;

  const resume = () => setRunning({ title: pendiente.title, questions: resumeQuestions(pendiente), resume: pendiente, minutos: pendiente.timeLimitMin });

  const start = () => {
    if (!confirmReplace(enCurso)) return;
    if (modo === MEZCLA) {
      const mixed = buildMixedExam(BANK, { n, answers, soloNuevas });
      setRunning({ title: `Simulacro · ${mixed.title}`, questions: mixed.questions, minutos });
      return;
    }
    setRunning({
      title: `Simulacro · Test del temario (${TEST_QUESTIONS.length} preguntas)`,
      questions: TEST_QUESTIONS.map((q) => ({ ...q, seq: q.n })),
      minutos,
    });
  };

  if (running) {
    return (
      <ExamRunner
        title={running.title}
        questions={running.questions}
        timeLimitMin={running.minutos}
        kind="simulacro"
        route={{ path: 'simulacro' }}
        resume={running.resume}
        onExit={() => {
          setRunning(null);
          navigate('simulacro');
        }}
      />
    );
  }

  const history = attempts.filter((a) => a.kind === 'simulacro').slice(0, 5);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-100">Simulacro de examen</h1>
      <p className="mt-1 text-gray-400">
        En condiciones de examen: respondes sin ver las soluciones, contra el reloj, y al entregar se corrige con penalización y se
        desglosa por temas.
      </p>

      <div className="mt-6">{pendiente && <EnCursoCard enCurso={pendiente} onResume={resume} />}</div>

      <div className="space-y-5 rounded-xl border border-gray-700 bg-gray-900 p-5">
        <Choice
          label="Examen"
          value={modo}
          onChange={setModo}
          options={[
            [MEZCLA, 'Mezclado: preguntas al azar de todos los temas'],
            [TEST, `El test del temario completo (${TEST_QUESTIONS.length} preguntas, en su orden)`],
          ]}
        />
        {modo === MEZCLA && (
          <>
            <Choice
              label="Número de preguntas"
              value={String(n)}
              onChange={(v) => updateSettings({ simulacroN: Number(v) })}
              options={TAMANOS.map((t) => [String(t), `${t} preguntas`])}
            />
            <p className="-mt-2 text-xs text-gray-500">
              Repartidas entre los 11 temas según las que tiene cada uno en el banco, y ordenadas por tema. Cada vez sale un examen
              distinto.
            </p>
            <label className="flex items-start gap-2 text-sm text-gray-300">
              <input type="checkbox" checked={soloNuevas} onChange={(e) => setSoloNuevas(e.target.checked)} className="mt-1 accent-yellow-400" />
              <span>
                Priorizar preguntas que nunca has respondido
                <span className="block text-xs text-gray-500">
                  Para medir tu nivel real y no lo que recuerdas. Te quedan {nuevas} sin responder; cuando se acaben, se completa con las
                  demás.
                </span>
              </span>
            </label>
          </>
        )}
        <details className="text-sm">
          <summary className="cursor-pointer text-gray-300">Ajustes</summary>
          <div className="mt-3 space-y-4">
            <Choice
              label="Penalización por error"
              value={String(settings.penalty)}
              onChange={(v) => updateSettings({ penalty: Number(v) })}
              options={PENALTIES.map(([v, l]) => [String(v), l])}
            />
            <NumberField
              label={`Duración del simulacro mezclado de ${n} preguntas (min)`}
              value={settings.simulacroMin}
              onChange={(v) => updateSettings({ simulacroMin: v })}
            />
            <p className="text-xs text-gray-500">
              El temario no dice cómo será el examen: ajústalo a lo que fijen las bases de tu convocatoria. Por defecto, 50 preguntas en
              60 minutos y −1/3 por error. El test entero se cronometra con el mismo tiempo por pregunta.
            </p>
          </div>
        </details>
        <button type="button" onClick={start} className="rounded-lg bg-yellow-400 px-5 py-2 font-semibold text-gray-950 hover:bg-yellow-300">
          Empezar simulacro ({minutos} min)
        </button>
      </div>

      {history.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-2 font-semibold text-gray-100">Tus últimos simulacros</h2>
          <ul className="divide-y divide-gray-800 rounded-xl border border-gray-800 text-sm">
            {history.map((a) => (
              <li key={a.at} className="flex flex-wrap justify-between gap-2 px-4 py-2 text-gray-300">
                <span className="min-w-0 truncate">{a.title.replace('Simulacro · ', '')}</span>
                <span className="text-gray-400">
                  {new Date(a.at).toLocaleDateString('es-ES')} · <span className="text-yellow-300">{a.net.toFixed(2)}</span> netos de {a.total}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Choice({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-gray-100 focus:border-yellow-400 focus:outline-none"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberField({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</span>
      <input
        type="number"
        min={5}
        max={300}
        value={value}
        onChange={(e) => onChange(Math.max(5, Math.min(300, Number(e.target.value) || 5)))}
        className="w-32 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-gray-100 focus:border-yellow-400 focus:outline-none"
      />
    </label>
  );
}

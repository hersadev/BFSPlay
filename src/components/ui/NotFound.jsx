import { href } from '../../hooks/useRoute';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="text-5xl" aria-hidden="true">
        🚏
      </p>
      <h1 className="mt-3 text-2xl font-bold text-gray-100">Esta parada no existe</h1>
      <p className="mt-2 text-gray-400">La dirección no lleva a ningún apartado de BFSPlay.</p>
      <a href={href('')} className="mt-6 inline-block rounded-lg bg-yellow-400 px-5 py-2.5 font-semibold text-gray-950 hover:bg-yellow-300">
        Volver a la portada
      </a>
    </div>
  );
}

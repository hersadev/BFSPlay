// Apartados de la plataforma: los usan las tarjetas de la portada y el panel
// de bienvenida, para que la descripción de cada uno esté en un solo sitio.
export const SECTIONS = [
  {
    path: 'temario',
    title: 'Temario',
    text: 'Los 11 temas, en tres bloques, con una ficha de repaso de lo esencial, sus tablas de datos y un test corto.',
    icon: '📖',
  },
  {
    path: 'preguntas',
    title: 'Banco de preguntas',
    text: 'Las 100 preguntas del test del temario y muchas más por tema, con la respuesta explicada y repaso de las falladas.',
    icon: '❓',
  },
  {
    path: 'practica',
    title: 'Practica',
    text: 'Tarjetas de cifras y siglas con repaso espaciado, ejercicios de cálculo al azar (carga útil, distancias, jornada…) y tests por bloque.',
    icon: '🧮',
  },
  {
    path: 'road',
    title: 'Road',
    text: 'Un camino por todo el temario: tramos de 10 preguntas seguidas. Si fallas una, vuelves al principio del tramo.',
    icon: '🛣️',
  },
  {
    path: 'simulacro',
    title: 'Simulacro',
    text: 'Contra el reloj y con penalización: el test del temario completo o uno mezclado con preguntas de todos los temas.',
    icon: '⏱️',
  },
  {
    path: 'progreso',
    title: 'Progreso',
    text: 'Cómo evoluciona tu nota en los simulacros, tus temas más flojos y cuánto te queda por ver del temario.',
    icon: '📈',
  },
];

export const LOGROS_SECTION = {
  path: 'logros',
  title: 'Logros',
  text: 'Medallas y niveles que ganas al estudiar: rachas de aciertos, días seguidos, bloques superados…',
  icon: '🏆',
};

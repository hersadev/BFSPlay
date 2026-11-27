# BFSPlay

Una plataforma para preparar el temario de la **oposición BFS** de conductor de autobús: los
11 temas de la formación del conductor profesional de viajeros (CAP), agrupados en tres
bloques. Repasas cada tema con su ficha, practicas con preguntas tipo test y ejercicios
generados al azar, y ensayas el examen contra el reloj.

Todo corre en tu navegador y el progreso se guarda solo ahí: no hay cuentas ni servidor.
Sigue la misma arquitectura que TaiPlay.

## Qué tiene

- **Temario**: los 11 temas en tres bloques (I · Conducción racional y segura, temas 1-5;
  II · Aplicación de la reglamentación, temas 6-7; III · Salud, seguridad, servicio y
  logística, temas 8-11). Cada tema tiene una ficha de repaso con lo esencial y las tablas
  de datos que hay que memorizar (sistemas ABS/ESP/TCS…, jornada, sanciones del tacógrafo,
  CAP, transporte escolar, RCP, clases de fuego…), un test corto que marca la ficha como
  superada y el enlace a sus preguntas y tarjetas.
- **Banco de preguntas**: las **100 preguntas del test del temario**, con la respuesta de su
  plantilla, y **173 propias** redactadas a partir del temario, tema a tema (entre 18 y 35
  por tema en total), todas con su explicación y el apartado del temario. Se filtra por
  tema, bloque, origen, «sin responder», «falladas» y repaso de hoy. Las que fallas entran
  en un **repaso espaciado**: vuelven el mismo día, a los 3 y a los 7 días, y salen al
  acertarlas esas tres veces seguidas.
- **Practica**:
  - *Tarjetas*: 118 tarjetas con las cifras, siglas, normas y definiciones que el temario
    pide memorizar, con cajas de Leitner (1, 3, 7, 15 y 30 días).
  - *Ejercicios* generados al azar, con la solución explicada: **cálculos** (carga útil de
    un vehículo y de un conjunto, masa en carga de un autocar, distancia de reacción y de
    detención, energía cinética y velocidad), **normativa con números** (pausas, jornada
    semanal de 48/60 h, antigüedad del autocar escolar a 1 de septiembre, CAP y formación
    continua) y **reconocer** (clases de fuego, posiciones del cambio automático, multas
    del tacógrafo, ciclos de RCP).
  - *Test por bloque*: rondas de 10 preguntas que mezclan el banco, los tests de las fichas
    y las tarjetas; con 8 de 10 se supera el bloque.
- **Road**: un camino de 16 tramos por todo el temario, bloque a bloque, con un «jefe» al
  final de cada bloque y una recta final. Cada tramo son 10 preguntas seguidas: si fallas
  una, vuelves al principio del tramo. Hay un camino **seguro** (cada tramo pregunta por
  sus temas) y uno **alocado** (preguntas de todo el temario).
- **Simulacro**: el test del temario completo o uno **mezclado** de 25, 50 o 100 preguntas
  repartidas entre los 11 temas, con cronómetro, penalización configurable y corrección
  por temas. Puede priorizar las preguntas que nunca has respondido y avisa de cuántas ya
  habías visto. Si recargas o te vas a medias, se retoma donde lo dejaste.
- **Sesión del día y plan**: en la portada, una sesión con las falladas que tocan, tarjetas
  y preguntas nuevas de tu tema más flojo. Con la fecha del examen, cuenta atrás y ritmo
  diario para llegar con todo visto.
- **Logros y niveles**, **progreso** (evolución en los simulacros, temas más flojos,
  cobertura por bloque) y **copia de seguridad** del progreso en JSON.
- **Atajos de teclado**: `1–4` o `A–D` para responder, `←`/`→` para moverse y `M` para
  marcar en los simulacros.
- **Sin conexión**: es una PWA instalable en el móvil o el ordenador.

El temario no dice cómo será el examen real: por defecto el simulacro mezclado es de 50
preguntas en 60 minutos con −1/3 por error, y se puede cambiar en sus ajustes.

## Cómo ejecutarlo

Con Node 20 o superior:

```bash
npm install
npm run dev
```

y abre http://localhost:5173.

Con Docker:

```bash
docker compose up --build
```

y abre http://localhost:8080.

## Si quieres tocar el contenido

Es React 18 con Vite, Tailwind y Zustand, sin backend.

- [src/data/temario/](src/data/temario/): las fichas de los 11 temas, un fichero por bloque
  (texto con `## subtítulos`, listas, tablas y **negritas**, y el test de cada ficha).
- [src/data/preguntas/test.js](src/data/preguntas/test.js): las 100 preguntas del test con
  la respuesta de su plantilla. Un test comprueba que coinciden con ella.
- [src/data/preguntas/propias.js](src/data/preguntas/propias.js): las preguntas propias,
  por tema. Las nuevas, al final de su tema (el id depende del orden). Se escribe la
  respuesta según el orden de las opciones; la app las baraja sola para repartir las letras.
- [src/data/tarjetas.js](src/data/tarjetas.js): las tarjetas, con tres opciones falsas
  escritas a mano para usarlas también como preguntas.
- [src/engine/drills/calculos.js](src/engine/drills/calculos.js): los generadores de
  ejercicios.
- [src/engine/](src/engine/): Road, simulacro, sesión del día, plan, repaso espaciado y
  progreso; [src/data/logros.js](src/data/logros.js): logros y niveles.

Pruebas (`npm test`) y lint (`npm run lint`). La portada no importa el temario ni el banco:
pinta los recuentos de [src/data/resumen.json](src/data/resumen.json), que se regenera solo
antes de `npm run dev` y `npm run build` (o con `npm run resumen`).

## Fuentes

El contenido se ha elaborado a partir del temario de la oposición BFS (el PDF de la carpeta,
que no se publica). Las preguntas propias y las explicaciones son de BFSPlay: si algo no te
cuadra, mandan el temario y la norma.

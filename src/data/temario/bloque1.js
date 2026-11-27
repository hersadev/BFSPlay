// Bloque I · Formación avanzada sobre conducción racional basada en las
// normas de seguridad (temas 1 a 5).
// Fichas de repaso: lo esencial de cada tema del temario y lo que hay que
// memorizar. body se pinta con <RichText> (## subtítulo, - lista, tablas
// «| a | b |», **negrita**). quiz: test corto de la ficha (answer = índice).

export const bloque1 = [
  {
    id: 'B1T01',
    short: 'Frenos, ralentizador y fallos',
    title:
      'Conocimiento de las características técnicas y el funcionamiento de los dispositivos de seguridad para dominar el vehículo, minimizar su desgaste y prevenir las anomalías de funcionamiento.',
    body: `## 1.1. Frenos y ralentizador
- **Freno de servicio**: reduce la velocidad y detiene el vehículo. Actúa normalmente sobre las **cuatro ruedas**.
- **Freno de estacionamiento**: mantiene inmovilizado el vehículo parado.
- **Freno motor**: aprovecha la **resistencia del motor** para reducir la velocidad.
- **Ralentizador**: reduce la velocidad **sin usar continuamente** los frenos de servicio, y así disminuye el desgaste de pastillas, discos y demás elementos. En vehículos pesados evita el sobrecalentamiento de los frenos.
- El ralentizador **no sustituye** al freno de servicio: para detener del todo el vehículo hay que usar el de servicio.

| Sistema de ralentización | Cómo actúa |
|---|---|
| Freno motor | Resistencia del propio motor |
| Freno de escape | Aumenta la **contrapresión de los gases de escape** |
| Retardador hidráulico | Un **fluido** genera resistencia al movimiento de la transmisión |
| Retardador electromagnético | **Campos electromagnéticos** generan resistencia al giro |

**Uso combinado**: en descensos prolongados, preferentemente freno motor o ralentizador; el de servicio, como **complemento**. No mantener el pedal pisado continuamente: el uso excesivo calienta los frenos y reduce su eficacia (**fading**).

## 1.2. Velocidad y relación de transmisión
- La caja de cambios adapta la fuerza y la velocidad del motor a la circulación.
- **Marchas cortas**: más **fuerza de tracción** (arrancar, subir pendientes, baja velocidad).
- **Marchas largas**: más velocidad con **menos revoluciones**, cuando se puede mantener una velocidad constante.
- Las revoluciones se miden en **RPM** y se controlan con el **cuentarrevoluciones**. Cada motor tiene un **régimen óptimo**: demasiadas revoluciones aumentan consumo y desgaste; muy pocas con mucha carga fuerzan el motor.
- Antes de una subida, elegir la marcha adecuada; en pendientes pronunciadas, marchas más cortas. En descensos, una marcha que permita aprovechar el **freno motor**.
- **Nunca** bajar una pendiente en **punto muerto** ni con el **embrague pisado**.

## 1.3. La inercia del vehículo
- La **inercia** es la tendencia de un cuerpo a **mantener su estado de movimiento**. A más masa, más inercia: un vehículo cargado necesita más distancia y energía para cambiar su movimiento.
- Para aprovecharla: **anticipar**, levantar el pie del acelerador con antelación (semáforos, cruces, retenciones) y dejar rodar **con una marcha engranada**: el motor retiene y, en muchos motores de inyección modernos, se corta la alimentación de combustible durante la retención.
- En **punto muerto** se pierde la retención del motor y el control. Nunca se aprovecha la inercia bajando en punto muerto.
- La conducción anticipada reduce el desgaste de frenos, embrague y transmisión.

## 1.4. Ralentización y frenado en las bajadas
- Antes de la bajada: **adaptar la velocidad** y **seleccionar la marcha**. Cuanto más corta la marcha, más retiene el motor (sin llegar a un régimen excesivo).
- Durante la bajada: principalmente **freno motor y ralentizador**; el de servicio solo complementa. No apagar el motor, no ir en punto muerto, no llevar el freno pisado todo el descenso.
- **Fading**: pérdida de eficacia de los frenos por **sobrecalentamiento**. Aumenta la distancia de detención y no se arregla pisando más fuerte. El ralentizador ayuda a prevenirlo.

**Regla para memorizar**: bajada prolongada = **marcha adecuada + freno motor + ralentizador**; el freno de servicio, de complemento; nunca en punto muerto.

## 1.5. Qué hacer en caso de fallo
**Fallo de frenos**
1. Mantener la calma y evitar maniobras bruscas.
2. Avisar con las **luces de emergencia**.
3. **No apagar el motor** (se perdería la asistencia de la dirección y otros sistemas) y levantar el pie del acelerador.
4. **Reducir marchas progresivamente** para aprovechar el freno motor y usar el ralentizador si sigue funcionando.
5. Si hay freno de estacionamiento mecánico, usarlo **progresivamente**: accionarlo de golpe puede hacer perder la estabilidad.
6. Detenerse en una zona segura, **señalizar** la avería y pedir asistencia. No seguir circulando.

**Fallo del sistema neumático (frenos de aire)**: los pesados frenan habitualmente con **aire comprimido**. Si se enciende el **aviso de baja presión**, detener el vehículo de forma segura y no seguir si no se alcanza la presión de trabajo. Las fugas hacen perder presión; antes de salir hay que comprobar que el sistema llega a la presión que indica el fabricante.

**Fallo del ralentizador**: reducir la velocidad con antelación, usar el freno de servicio de forma controlada, elegir una marcha que retenga y no empezar descensos largos sin frenos en condiciones.

## Sistemas de ayuda a la conducción
| Sistema | Función |
|---|---|
| **ABS** | Evita el **bloqueo** de las ruedas al frenar |
| **ESP** | Ayuda a mantener la **estabilidad** |
| **TCS** | Controla la **tracción**: evita que patinen las ruedas motrices |
| **AEBS** | Frenado **avanzado de emergencia** |
| **IVMS** | Vigilancia y supervisión del vehículo |`,
    quiz: [
      {
        q: '¿Qué es el fading?',
        options: [
          'El bloqueo de las ruedas por exceso de frenada',
          'La pérdida de eficacia de los frenos por sobrecalentamiento',
          'La activación automática del ralentizador',
          'La pérdida de presión del circuito neumático',
        ],
        answer: 1,
        why: 'El fading es la pérdida de eficacia de frenado por exceso de temperatura, típica de abusar del freno de servicio en bajadas largas.',
      },
      {
        q: '¿Qué retardador utiliza un fluido para generar resistencia?',
        options: ['El electromagnético', 'El freno de escape', 'El hidráulico', 'El freno de estacionamiento'],
        answer: 2,
        why: 'El retardador hidráulico usa un fluido; el electromagnético, campos electromagnéticos; el freno de escape, la contrapresión de los gases.',
      },
      {
        q: 'Ante un fallo de frenos, ¿qué NO se debe hacer?',
        options: [
          'Reducir marchas progresivamente',
          'Encender las luces de emergencia',
          'Apagar el motor',
          'Usar el ralentizador si funciona',
        ],
        answer: 2,
        why: 'No se apaga el motor: se perdería la asistencia de la dirección y de otros sistemas.',
      },
      {
        q: '¿Qué sistema evita que patinen las ruedas motrices al acelerar?',
        options: ['ABS', 'TCS', 'AEBS', 'IVMS'],
        answer: 1,
        why: 'TCS (control de tracción). ABS = bloqueo al frenar; ESP = estabilidad; AEBS = frenado de emergencia.',
      },
    ],
  },
  {
    id: 'B1T02',
    short: 'Consumo de carburante',
    title: 'Optimización del consumo de carburante.',
    body: `## 2.1. Conducción eficiente
Reduce el **consumo** y las **emisiones contaminantes**. Claves:
- Evitar acelerones y frenazos; **anticipar** la circulación; mantener una **velocidad uniforme**.
- Usar la marcha adecuada al régimen del motor y no llevarlo a un régimen excesivo.
- Aprovechar la **inercia** y usar freno motor y ralentizador (menos desgaste de frenos).
- Apagar el motor en **paradas prolongadas** cuando se pueda.
- El **aire acondicionado** innecesario y las **ventanillas abiertas a alta velocidad** (más resistencia aerodinámica) aumentan el consumo.
- La **carga excesiva** o mal distribuida aumenta el consumo y afecta a la estabilidad. El **mantenimiento periódico** ayuda a consumir menos.

## Resistencias al movimiento
- **Aerodinámica**: el aire se opone al avance y **aumenta mucho con la velocidad**.
- **Rodadura**: contacto de los neumáticos con la calzada; una **presión incorrecta** la aumenta.
- **Pendientes ascendentes** y **más carga**: más esfuerzo del motor y más consumo.

## Sistemas del vehículo
- La **inyección** regula el combustible que llega al motor.
- El **filtro de aire** impide la entrada de partículas; obstruido, perjudica el rendimiento.
- Neumáticos a la presión del fabricante y ruedas bien **alineadas** (si no, más rodadura y desgaste).

## 2.2. Anticipación, distancia y uso del impulso
- **Anticipar** es observar con antelación y lo más lejos posible (semáforos, cruces, retenciones, pendientes, obstáculos) para levantar el pie antes de tener que frenar.
- **Distancia de seguridad**: espacio con el vehículo de delante para reaccionar. A más velocidad, más distancia; los pesados necesitan especial atención; lluvia, nieve, hielo y niebla obligan a aumentarla. **Nunca** se circula pegado para aprovechar el **rebufo**.
- **Impulso**: aprovechar la energía del vehículo en movimiento, sin perder el control; en descensos, la gravedad, pero siempre con **marcha engranada** y sistemas de retención. Nunca en punto muerto.

## 2.3. Velocidad constante, conducción fluida y neumáticos
- La velocidad **uniforme** reduce el consumo; a mayor velocidad, mayor consumo (resistencia aerodinámica).
- El **control de crucero** mantiene una velocidad programada; no se usa si las condiciones no son favorables.
- **Conducción fluida**: sin aceleraciones ni frenadas bruscas, acelerando progresivamente. Reduce consumo y desgaste y mejora la comodidad de los pasajeros.
- **Presión de los neumáticos**: se mide en **bares** y se comprueba **en frío** (sin circular o tras muy poca distancia a baja velocidad), periódicamente y antes de viajes largos, con la presión de carga que indique el fabricante.

| Presión | Efecto |
|---|---|
| **Baja** | Más **resistencia a la rodadura**, más **consumo**, más calentamiento y desgaste |
| **Excesiva** | Menos superficie de contacto: peor **adherencia** |
| **Correcta** | Más seguridad, estabilidad y duración |

## 2.4. Sistemas inteligentes de transporte (SIT / ITS)
Tecnologías de la información aplicadas al transporte para mejorar **seguridad, eficiencia y sostenibilidad**: información del tráfico, planificación de rutas, gestión de flotas, menos consumo.
- **GPS**: posición del vehículo por satélite. **Navegador**: calcula rutas; con **tráfico en tiempo real**, permite cambiarlas.
- **Gestión de flotas**: controlar varios vehículos desde una plataforma. **Telemetría**: datos de funcionamiento y comportamiento del vehículo.
- **Ordenador de a bordo**: consumo, velocidad, autonomía… **Diagnóstico a bordo**: detecta o registra anomalías.
- **Control de crucero**: mantiene una velocidad. **ACC** (adaptativo): adapta la velocidad para mantener la distancia con el de delante.

**Planificar la ruta**: tráfico, obras, accidentes, cortes, meteorología, una ruta adecuada a las **dimensiones del vehículo**, pendientes y **paradas**. Menos kilómetros = menos consumo. El navegador, sin distraerse.`,
    quiz: [
      {
        q: '¿Cuándo se debe comprobar la presión de los neumáticos?',
        options: ['En caliente, después de un viaje largo', 'En frío', 'Solo en la ITV', 'Con el vehículo en marcha'],
        answer: 1,
        why: 'Preferentemente en frío: sin haber circulado o tras muy poca distancia a baja velocidad.',
      },
      {
        q: 'Una presión de neumáticos inferior a la recomendada…',
        options: [
          'reduce la resistencia a la rodadura',
          'aumenta la resistencia a la rodadura y el consumo',
          'mejora siempre la adherencia',
          'no influye en el consumo',
        ],
        answer: 1,
        why: 'Presión baja: más rodadura, más consumo, más calentamiento y desgaste. La excesiva es la que perjudica la adherencia.',
      },
      {
        q: '¿Qué hace el control de crucero adaptativo (ACC)?',
        options: [
          'Mantiene siempre la misma velocidad',
          'Adapta la velocidad para mantener la distancia con el vehículo precedente',
          'Frena de emergencia ante un obstáculo',
          'Calcula la ruta más corta',
        ],
        answer: 1,
        why: 'El ACC adapta la velocidad a la distancia con el de delante; el control de crucero normal solo mantiene la velocidad programada.',
      },
    ],
  },
  {
    id: 'B1T03',
    short: 'Riesgos del tráfico y meteorología',
    title: 'Anticipación y evaluación de los riesgos del tráfico y su adaptación.',
    body: `## 3.1. Tipos de vía y meteorología
- **Autopistas y autovías**: calzadas separadas por sentido, accesos limitados, sin cruces al mismo nivel.
- **Convencionales**: una o dos calzadas y cruces al mismo nivel; más riesgo por curvas, intersecciones y accesos.
- **Urbanas**: peatones, ciclistas y vehículos estacionados; atención a pasos de peatones, colegios y zonas de movilidad reducida. En **interurbanas**, velocidad, distancia de seguridad y animales.
- La velocidad se adapta siempre a la vía, la visibilidad, el tráfico y el estado de la calzada. Con mal tiempo: **menos velocidad y más distancia**.

| Fenómeno | Efecto | Qué hacer |
|---|---|---|
| **Lluvia** | Menos adherencia, más distancia de frenado | Reducir velocidad, más distancia, suavidad, limpiaparabrisas y neumáticos en buen estado, ojo a las balsas |
| **Nieve** | Reduce mucho la adherencia | Reducir mucho la velocidad, suavidad, mucha más distancia, cadenas cuando sea obligatorio o necesario, evitar detenerse en pendientes |
| **Hielo** | Pérdida importante de adherencia, derrapes | Aparece en puentes, zonas sombrías y húmedas; no frenar bruscamente |
| **Niebla** | Menos visibilidad, cuesta calcular distancias | Menos velocidad, más distancia, **luces de cruce**; no usar las largas |
| **Viento lateral** | Desplaza el vehículo (más si es alto o pesado) | Sujetar fuerte el volante, reducir velocidad, cuidado al salir de túneles y al adelantar a vehículos grandes |
| **Calor** | Sobrecalentamiento de motor y neumáticos | Vigilar temperaturas |

- **Aquaplaning**: los neumáticos **pierden contacto con el asfalto** por el agua acumulada; se pierde dirección y frenado. Lo favorecen la **velocidad alta** y los **neumáticos desgastados**. Qué hacer: **levantar suavemente el acelerador**, sin frenazos ni volantazos, sujetando firme el volante hasta recuperar la adherencia.
- **Hielo negro**: capa de hielo **transparente**, difícil de distinguir sobre el asfalto.
- **Niebla**: la antiniebla delantera, cuando se necesite; la **trasera**, solo con niebla **espesa** o condiciones muy desfavorables. Las **largas** se reflejan en la niebla y empeoran la visión. No seguir de cerca las luces del de delante.

## 3.2. Preparar el viaje
- **Antes de salir**: recorrido, tráfico, previsión meteorológica, obras y cortes; neumáticos, frenos, alumbrado y señalización, aceite y refrigerante, limpiaparabrisas, equipamiento obligatorio, carga bien distribuida y sujeta, y que el conductor esté en buenas condiciones físicas y psicológicas.
- **Con meteorología adversa**: consultar los **avisos oficiales**, valorar retrasar o cambiar el viaje, rutas alternativas, evitar vías inundadas, con nieve o desprendimientos, prever más tiempo, llevar equipo adecuado e informar de las incidencias.
- **Anticipar**: mirar lejos, detectar peligros antes de llegar, prever lo que harán los demás y no improvisar maniobras.

## 3.3. Equipos de seguridad
**Seguridad activa** (ayuda a **evitar** el accidente)
| Sigla | Función |
|---|---|
| ABS | Evita el bloqueo de las ruedas al frenar |
| ESP | Mantiene la estabilidad |
| ASR / TCS | Evita que patinen las ruedas motrices |
| EBD | Reparte electrónicamente la frenada entre las ruedas |
| BAS | Asistencia a la frenada de emergencia |
| ACC | Adapta la velocidad para mantener la distancia |
| AEBS | Frenado avanzado de emergencia |
| LDW | Aviso de salida involuntaria del carril |

**Seguridad pasiva** (reduce las **consecuencias**): cinturón (retiene y evita salir despedido), airbag (amortigua el golpe), reposacabezas (lesiones cervicales), carrocería y **zonas de deformación programada** (absorben energía).

**Equipamiento**: chaleco reflectante, triángulos cuando corresponda, botiquín, extintor. La **baliza V-16 conectada** sustituye a los triángulos en España **desde el 1 de enero de 2026**.

## 3.4. Factores de riesgo y comportamientos peligrosos
- Velocidad inadecuada, **alcohol** (reflejos, coordinación, decisión), **drogas**, algunos **medicamentos** (somnolencia), **fatiga** y **sueño**, **distracciones**, mal tiempo, neumáticos y mantenimiento deficientes.
- Peligroso: exceso de velocidad, no respetar señales ni distancia, adelantamientos peligrosos, cambiar de carril sin señalizar, el móvil, no usar el cinturón, maniobras bruscas, no respetar a peatones y ciclistas.
- **Tiempo de reacción**: desde que se **percibe** el peligro hasta que se **empieza a actuar**. Mientras, el vehículo sigue avanzando. Lo alargan velocidad, fatiga, alcohol y distracciones.
- **Distancia de detención = distancia de reacción + distancia de frenado**. La de frenado depende de velocidad, adherencia, neumáticos y vía.

## 3.5. Distracciones
Cualquier actividad que **desvía la atención** de la conducción. La principal, el **móvil** (escribir o leer mensajes es especialmente peligroso); también comer y beber, el navegador, la radio, fumar, buscar objetos, conversaciones intensas o mirar a los pasajeros.

| Tipo | Qué se aparta |
|---|---|
| **Visual** | La vista de la carretera |
| **Manual** | Las manos del volante |
| **Cognitiva** | La mente de la conducción |

Una misma actividad puede producir varias a la vez. Prevención: programar navegador y ruta **antes de salir**, no tocar el móvil ni comer, y parar en lugar seguro para cualquier tarea.

## 3.6. Situaciones de peligro
- Observar delante, detrás y a los lados; detectar obstáculos, peatones, ciclistas y animales; poder detenerse dentro de la distancia visible; buscar una **vía de escape**; evitar maniobras bruscas.
- **Estrés**: reduce la concentración, provoca irritabilidad, decisiones precipitadas y agresividad. Lo aumentan la fatiga y las prisas. Planificar con tiempo, descansar, no responder a provocaciones.
- **Vehículos grandes**: necesitan más distancia para detenerse; a igual velocidad, más masa = más **energía cinética**, que crece con el **cuadrado de la velocidad**; más sensibles al viento lateral; necesitan más espacio para girar y el **voladizo trasero** puede invadir carriles o aceras. **Ángulos muertos**: zonas que no se ven directamente desde el puesto de conducción.
- **Usuarios vulnerables**: peatones (sin protección), ciclistas, motoristas, niños (movimientos imprevisibles), mayores y personas con discapacidad. Reducir velocidad, respetar la prioridad, distancia lateral al adelantar ciclistas, comprobar antes de girar.
- **Peligro** = circunstancia que puede causar un daño; **riesgo** = posibilidad de que ese peligro produzca un accidente y sus consecuencias.
- **Situación de no retorno**: el accidente **ya no puede evitarse** con una maniobra normal. La anticipación, la distancia de seguridad y la velocidad adecuada evitan llegar a ella.

## 3.7. Margen de seguridad
Es el **espacio y el tiempo** disponibles para reaccionar. Se aumenta reduciendo la velocidad, aumentando la distancia, con buena visibilidad, sin distracciones, con frenos y neumáticos en buen estado, evitando los ángulos muertos de otros, con trayectoria previsible y **señalizando con antelación**.`,
    quiz: [
      {
        q: 'Ante el aquaplaning, lo correcto es…',
        options: [
          'frenar a fondo',
          'girar rápidamente el volante',
          'levantar suavemente el pie del acelerador y sujetar firme el volante',
          'acelerar para recuperar tracción',
        ],
        answer: 2,
        why: 'Sin frenazos ni volantazos: se levanta suavemente el acelerador y se sujeta el volante hasta recuperar la adherencia.',
      },
      {
        q: 'La distancia de detención es…',
        options: [
          'la distancia de reacción más la de frenado',
          'la distancia de seguridad más la lateral',
          'solo la distancia de frenado',
          'la longitud del vehículo más la de frenado',
        ],
        answer: 0,
        why: 'Detención = reacción + frenado.',
      },
      {
        q: 'Retirar las manos del volante es una distracción…',
        options: ['visual', 'manual', 'cognitiva', 'auditiva'],
        answer: 1,
        why: 'Visual: apartar la vista; manual: las manos; cognitiva: la mente.',
      },
      {
        q: '¿Desde cuándo sustituye la baliza V-16 conectada a los triángulos en España?',
        options: ['1 de enero de 2024', '1 de julio de 2025', '1 de enero de 2026', '1 de enero de 2027'],
        answer: 2,
        why: 'Desde el 1 de enero de 2026.',
      },
    ],
  },
  {
    id: 'B1T04',
    short: 'Seguridad y comodidad de los pasajeros',
    title: 'Garantías de las condiciones de seguridad y comodidad de los pasajeros.',
    body: `## 4.1. Movimientos longitudinales y laterales
| Movimiento | Hacia dónde | Lo provoca |
|---|---|---|
| **Longitudinal** | Delante y atrás | **Aceleraciones** (pasajeros hacia atrás) y **frenadas** (hacia delante) |
| **Lateral** | A los lados | **Curvas y cambios de dirección** |

- Acelerar y frenar de forma **progresiva**, anticipar para evitar frenazos, y no arrancar hasta que los pasajeros estén sentados o sujetos.
- Reducir la velocidad **antes** de la curva, sin volantazos, cambios de carril progresivos. Atención especial a los que viajan **de pie**.

## 4.2. Uso compartido de la carretera
La carretera es un espacio compartido: respeto a todos, atención especial a peatones, ciclistas (necesitan **espacio lateral**) y motoristas (menos visibles). Respetar la prioridad, distancia lateral al adelantar, cuidado en paradas y zonas de subida y bajada, no bloquear pasos de peatones, intersecciones ni carriles reservados, y precaución extrema en zonas escolares y residenciales.

## 4.3. Colocación en la calzada
Situar bien el vehículo **dentro de su carril**: posición adecuada, sin ir pegado a los bordillos, distancia lateral, comprobar **retrovisores** y **ángulos muertos** y **señalizar** antes de cambiar de carril. Los vehículos largos necesitan más espacio para girar; no invadir el carril contrario.

## 4.4. Suavidad de frenado
Reducir la velocidad de forma **progresiva y controlada**: anticipar, levantar el pie con antelación, frenar progresivamente. Las frenadas bruscas pueden causar **caídas y lesiones**. En pesados, ojo a la mayor masa y distancia de frenado; en bajadas largas, freno motor y ralentizador. El **ABS** ayuda a no bloquear las ruedas en una frenada intensa.

## 4.5. El voladizo
- **Voladizo**: parte de la carrocería que **sobresale de los ejes**. El **delantero**, por delante del eje delantero; el **trasero**, por **detrás del eje trasero**. Los autobuses tienen voladizos grandes.
- Al girar, la parte trasera puede desplazarse **hacia el exterior** (en sentido contrario al giro): puede invadir aceras, carriles contiguos u otros espacios. Cuanto mayor el voladizo, mayor el desplazamiento.
- Tenerlo en cuenta en los giros, sobre todo en los **cerrados**: dejar espacio, mirar los retrovisores durante la maniobra y no iniciar el giro sin comprobar que hay sitio.

## 4.6. Infraestructuras específicas
- **Paradas** (subida y bajada), **estaciones** (acceso y salida organizados), **terminales** (conexión entre servicios) y **carriles bus** (respetando su señalización).
- No estacionar en las paradas de transporte público; aproximarse de forma segura dejando espacio para subir y bajar; atención a las personas con **movilidad reducida**.
- En espacios públicos: reducir la velocidad donde hay muchos peatones, precaución en estaciones, colegios y centros sanitarios, respetar las zonas peatonales y **no bloquear accesos de emergencia**.

## 4.7. Conducir y atender otras funciones
- La función principal es la **seguridad** de la circulación y de los pasajeros: la conducción **nunca** se compromete por otras tareas.
- Nada de manipular documentación, el móvil ni atender consultas mientras se conduce: las incidencias, **con el vehículo detenido en un lugar seguro**.
- Ante un conflicto con un pasajero, calma; si afecta a la seguridad, detenerse en un lugar adecuado. Informar de las incidencias.
- **La seguridad tiene prioridad sobre la puntualidad.**

## 4.8. Interacción con los pasajeros
- Trato **correcto, respetuoso y profesional**; información clara; paciencia; evitar discusiones; respetar la intimidad y la dignidad.
- Facilitar la subida y bajada, **comprobar que las puertas están cerradas** antes de arrancar y no arrancar mientras suben o bajan.
- Comunicación clara y sencilla, **escuchar antes de responder**, sin expresiones ofensivas, calma ante reclamaciones y quejas por el **procedimiento de la empresa**.

## 4.9. Grupos con necesidades especiales
**Personas con discapacidad**
- Pueden necesitar ayuda para acceder. Los autobuses adaptados tienen **rampas** (salvan el desnivel entre acera y vehículo) o **plataformas elevadoras** (sillas de ruedas).
- La silla de ruedas, en su **espacio habilitado** y **sujeta con los anclajes** previstos, con el ocupante usando su sistema de retención y siguiendo las instrucciones del fabricante.
- **Preguntar antes de ayudar** y no manipular una silla sin consentimiento; respetar autonomía y dignidad; información accesible (también para discapacidad visual o auditiva).

**Niños**
- Menor capacidad para valorar riesgos: sentados y sujetos (sistemas de retención cuando sean obligatorios y cinturón si el autobús lo tiene), nunca de pie si deben ir sentados ni en zonas de paso.
- Atención en la subida y bajada, puertas cerradas en marcha, no arrancar hasta que estén colocados, precaución cerca de colegios y **comprobar que ningún niño se queda olvidado** al terminar el servicio.`,
    quiz: [
      {
        q: 'Las frenadas bruscas desplazan a los pasajeros…',
        options: ['hacia atrás', 'hacia delante', 'hacia los lados', 'hacia arriba'],
        answer: 1,
        why: 'Movimiento longitudinal: al frenar, hacia delante; al acelerar, hacia atrás.',
      },
      {
        q: 'El voladizo trasero es la parte del vehículo…',
        options: ['entre los dos ejes', 'por delante del eje delantero', 'por detrás del eje trasero', 'por encima del techo'],
        answer: 2,
        why: 'El voladizo es lo que sobresale de los ejes; el trasero, por detrás del eje trasero.',
      },
      {
        q: 'Al girar, el voladizo trasero tiende a desplazarse…',
        options: ['hacia el interior del giro', 'hacia el exterior', 'hacia arriba', 'no se desplaza'],
        answer: 1,
        why: 'La trasera se desplaza hacia el exterior y puede invadir aceras o carriles contiguos.',
      },
      {
        q: 'Ante una persona en silla de ruedas, lo correcto es…',
        options: [
          'empujar la silla sin preguntar para ir más rápido',
          'preguntar antes de ayudar y sujetar la silla con los anclajes previstos',
          'colocar la silla en el pasillo',
          'dejar que se sujete solo con las manos',
        ],
        answer: 1,
        why: 'Se pregunta antes de ayudar, no se manipula la silla sin consentimiento y se ancla en su espacio habilitado.',
      },
    ],
  },
  {
    id: 'B1T05',
    short: 'Carga, fuerzas y estabilidad',
    title: 'Realización de una operación de carga respetando las consignas de seguridad y la buena utilización del vehículo.',
    body: `## 5.1. Fuerzas sobre el vehículo en movimiento
- **Inercia**: tendencia a mantener el reposo o el movimiento. A más masa, más inercia.
- **Fuerza centrífuga**: tendencia **aparente** a irse hacia el **exterior** de la curva. **Aumenta con la velocidad** y al **disminuir el radio** de la curva. Una carga alta aumenta el riesgo de vuelco: reducir la velocidad **antes** de la curva.
- **Fuerza centrípeta**: dirigida **hacia el centro** de la curva; permite seguir la trayectoria. La da sobre todo el **rozamiento** neumático-calzada.
- **Gravedad**: vertical hacia abajo; en pendiente, parte del peso actúa a favor o en contra del movimiento.
- **Rozamiento**: se opone al deslizamiento. Neumático-carretera: permite frenar y tomar curvas. Carga-superficie: ayuda a que no se desplace; las **cinchas** lo complementan.
- **Resistencias**: aerodinámica (el aire), rodadura (deformación de neumáticos y superficie) y pendiente.

| Situación | La carga tiende a… |
|---|---|
| **Frenada** | ir **hacia delante** |
| **Aceleración** | ir **hacia atrás** |
| **Curva** | ir **hacia el exterior** |
| Más velocidad en curva | más riesgo de **vuelco** |
| Carga más alta | **menos estabilidad** |

## 5.2. La caja de cambios según carga y perfil
- **Marchas cortas**: más fuerza de tracción y menos velocidad (la **primera**: mucha fuerza, poca velocidad). **Marchas largas**: más velocidad con menos revoluciones (la última, para velocidades altas y bajo régimen).
- Con mucha carga: el motor se esfuerza más; para arrancar puede hacer falta una marcha corta; una marcha demasiado larga da falta de fuerza y **vibraciones**.
- **Subidas**: reducir **antes** de que el motor pierda demasiadas revoluciones. **Bajadas**: seleccionar la marcha **antes** del descenso para aprovechar el **freno motor**; nunca en punto muerto ni con el embrague pisado; abusar del freno de servicio provoca **fading**.
- El freno motor es especialmente útil en descensos largos; en pesados se complementa con **retardadores**.

## 5.3. Transmisión automática
Selecciona las marchas **sin accionar el embrague**, adaptándose a velocidad, carga y potencia demandada. Facilita el tráfico urbano con paradas frecuentes y reduce errores de selección.

| Posición | Significado |
|---|---|
| **P** | *Parking*: estacionamiento, **bloquea la transmisión** |
| **R** | *Reverse*: **marcha atrás** |
| **N** | *Neutral*: **punto muerto** |
| **D** | *Drive*: marcha **hacia delante** |
| S / L / manual | S: modo deportivo o de más respuesta; L: relaciones **cortas** para más retención o fuerza; manual: elegir o limitar marchas |

**Precauciones**: R o P solo con el vehículo **completamente detenido**; pisar el freno para cambiar de posición si lo indica el fabricante; **no usar N para bajar pendientes**; el modo adecuado con mucha carga o en pendientes. **Ventajas**: comodidad, menos esfuerzo físico, cambios más continuos, más fácil en atascos.

## 5.4. Cálculo de la carga útil (puede caer con números)
| Concepto | Definición |
|---|---|
| **MMA** | Masa **máxima autorizada** para circular |
| **Tara** | Masa del vehículo **vacío**, con su dotación y equipo |
| **Carga útil** | Masa máxima disponible para carga y ocupantes |
| **Masa en carga** | Masa **real** en un momento dado, con ocupantes y carga |
| **Masa máxima técnicamente admisible** | Límite que fija el **fabricante** |

**Carga útil = MMA − Tara**. Ejemplo: MMA 18.000 kg y tara 10.000 kg → **8.000 kg**.

**Conjunto** (tractor + remolque o semirremolque): **Carga útil = MMA del conjunto − tara total** (suma de las taras). Ejemplo: 40.000 − 15.000 = **25.000 kg**.

No confundir carga útil con MMA; nunca se supera la MMA y también hay que respetar las **masas máximas por eje**. La carga útil calculada es un límite **teórico**: otros límites técnicos o legales pueden reducirla.

## 5.5. Reparto y sujeción de la carga
- **Equilibrada**, sin concentrar el peso en una zona; lo más pesado, **abajo**; respetando los límites de cada eje; **centro de gravedad lo más bajo posible**. Que no se desplace, no quite visibilidad ni interfiera con dirección o frenos; puertas y cierres asegurados.
- **Cinchas**: sujetan e inmovilizan. **Barras de bloqueo**: impiden desplazamientos **longitudinales**. **Redes**, **separadores** (evitan movimientos entre bultos) y **puntos de amarre** resistentes y en buen estado.
- La sujeción impide los desplazamientos **longitudinales** (delante/atrás), **laterales** y **verticales**.

## 5.6. Sobrecarga por eje
- Se supera la masa máxima autorizada **de un eje**. **Puede existir aunque el total no supere la MMA**, por mal reparto.
- Consecuencias: más esfuerzo y calentamiento de neumáticos (riesgo de **reventón** y desgaste irregular), de la suspensión, ejes y rodamientos; dirección alterada; menos eficacia de frenado y más distancia; pérdida de estabilidad; daños estructurales; **sanciones**.
- **Eje delantero** sobrecargado: afecta sobre todo a la **dirección** y dificulta las maniobras. **Eje trasero**: afecta a la **estabilidad** en curvas y frenadas.

## 5.7. Centro de gravedad y estabilidad
- **Centro de gravedad**: punto donde se considera **concentrada la masa** total. Más **bajo** = más **estable**; más **alto** = más riesgo de **vuelco**. La carga arriba lo eleva; mal repartida lo desplaza a un lado o a un extremo.
- La estabilidad depende de velocidad, carga, reparto del peso y estado de la carretera.
- **Reducen la estabilidad**: centro de gravedad alto, carga mal repartida o que se desplaza, sobrecarga por eje, velocidad excesiva en curvas, giros y frenadas bruscos, neumáticos en mal estado, calzada irregular.
- **Mejoran la estabilidad**: centro de gravedad bajo, reparto equilibrado, respetar las MMA, sujetar la carga, reducir antes de las curvas y adaptar la conducción al peso.`,
    quiz: [
      {
        q: 'Un vehículo tiene MMA de 19.000 kg y tara de 11.500 kg. ¿Cuál es su carga útil?',
        options: ['30.500 kg', '7.500 kg', '8.500 kg', '11.500 kg'],
        answer: 1,
        why: 'Carga útil = MMA − tara = 19.000 − 11.500 = 7.500 kg.',
      },
      {
        q: 'En una frenada, la carga tiende a desplazarse…',
        options: ['hacia atrás', 'hacia delante', 'hacia el exterior', 'no se mueve'],
        answer: 1,
        why: 'Frenada → delante; aceleración → atrás; curva → exterior.',
      },
      {
        q: '¿Puede haber sobrecarga en un eje sin superar la MMA total?',
        options: ['No, nunca', 'Sí, por una mala distribución de la carga', 'Solo en vehículos articulados', 'Solo si se supera la tara'],
        answer: 1,
        why: 'Hay que respetar el total y además el límite de cada eje: un mal reparto puede sobrecargar uno.',
      },
      {
        q: 'En una transmisión automática, ¿qué posición bloquea la transmisión?',
        options: ['N', 'D', 'R', 'P'],
        answer: 3,
        why: 'P (Parking) bloquea la transmisión; N es punto muerto; R, marcha atrás; D, avance.',
      },
    ],
  },
];

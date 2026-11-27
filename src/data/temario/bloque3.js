// Bloque III · Salud, seguridad vial y medioambiental, servicio y logística
// (temas 8 a 11).

export const bloque3 = [
  {
    id: 'B3T08',
    short: 'Riesgos de la carretera y accidentes de trabajo',
    title: 'Identificación de los riesgos de la carretera y los accidentes de trabajo.',
    body: `## 8.1. Accidentes de trabajo en el transporte
**Accidente de trabajo**: toda **lesión corporal** que sufre un trabajador **con ocasión o por consecuencia del trabajo** que realiza por cuenta ajena. Puede ocurrir durante la jornada o en el desplazamiento entre domicilio y trabajo, conduciendo, cargando, descargando o en el mantenimiento.

| Accidente de circulación | Qué es |
|---|---|
| **Colisión** | Choque entre dos o más vehículos |
| **Alcance** | Un vehículo golpea **por detrás** a otro |
| **Choque frontal** | Entre las partes delanteras |
| **Choque lateral** | Entre los laterales |
| **Salida de vía** | El vehículo **abandona la calzada** |
| **Vuelco** | Gira sobre sí mismo y pierde su posición normal |
| **Atropello** | Un vehículo golpea a un **peatón** |
| **Contra objeto fijo** | Árboles, muros, señales… |

**Durante las tareas**: caídas al subir o bajar, resbalones y tropiezos, golpes con puertas y compartimentos, **atrapamientos** (puertas, plataformas), **sobreesfuerzos** con los equipajes, lesiones por movimientos repetitivos o posturas mantenidas, cortes en el mantenimiento, quemaduras en averías o incendios.

| Accidente laboral de tráfico | Cuándo ocurre |
|---|---|
| **In itinere** | Al **ir o volver** del trabajo |
| **En misión** | En un **desplazamiento por motivos laborales** |
| **En jornada** | Mientras se realizan las tareas profesionales |

**Factores de riesgo del conductor profesional**: fatiga y somnolencia, exceso de velocidad, distracciones, alcohol o drogas, **estrés**, meteorología adversa, mala conservación del vehículo, jornadas largas y poco descanso, posturas incorrectas y **sedentarismo**, y la **presión por cumplir horarios**.

## 8.2. Estadísticas
Permiten conocer la **frecuencia, gravedad y evolución** de los accidentes, identificar los colectivos y actividades de más riesgo, diseñar la prevención y comprobar si funciona.
- **Siniestralidad vial**: conjunto de siniestros de tráfico.
- **Accidente con víctimas**: al menos una persona herida o fallecida.
- **Fallecido**: muere por el accidente dentro del periodo estadístico establecido.
- **Herido hospitalizado**: necesita **ingreso** hospitalario; **no hospitalizado**, no lo necesita.
- **Índice de incidencia**: relaciona los accidentes con la **población trabajadora expuesta**. **Frecuencia**: número de accidentes en un periodo.
- No todos los accidentes de trabajo son de circulación.

## 8.3. Los autocares
Un accidente de autocar puede afectar a **muchas personas** por su **capacidad de pasajeros**. Influyen su tamaño y masa, la mayor distancia de frenado, un **centro de gravedad relativamente elevado**, **ángulos muertos amplios**, la dificultad para maniobrar en poco espacio y el control de la estabilidad.
- Accidentes típicos: colisiones, alcances, frontales, salidas de vía, vuelcos, atropellos y los de **maniobras de estacionamiento y aproximación a paradas**.
- Para reducirlos: velocidad y distancia, sin frenadas ni giros bruscos, revisar neumáticos, frenos y dirección, controlar los ángulos muertos, atención a peatones y ciclistas, adaptarse a la meteorología, **descansar** y comprobar que los pasajeros viajan bien.

## 8.4. Consecuencias de los accidentes
- **Humanas**: fallecimientos, lesiones leves, graves o muy graves, **incapacidad temporal o permanente**, secuelas, daños psicológicos y **estrés postraumático**, pérdida de autonomía y efecto en familias y compañeros.
- **Materiales**: daños en el vehículo, equipajes, calzada e infraestructuras y otros vehículos, y la interrupción del servicio.
- **Económicas**: gastos médicos, reparaciones, **indemnizaciones**, jornadas perdidas, seguros, rescate, pérdida de ingresos, sanciones, más costes de explotación y daño a la imagen.
- **Para la empresa**: pérdida de productividad, interrupción de la actividad, peor imagen, **primas de seguro más caras**, responsabilidades administrativas, civiles o penales y sustituir al trabajador o al vehículo.
- La **prevención** reduce lesiones, daños y costes y mejora la seguridad, la calidad y la imagen.`,
    quiz: [
      {
        q: 'Un accidente al ir o volver del trabajo es un accidente…',
        options: ['en misión', 'in itinere', 'en jornada', 'de alcance'],
        answer: 1,
        why: 'In itinere: al ir o volver; en misión: en un desplazamiento laboral; en jornada: haciendo las tareas.',
      },
      {
        q: '¿Qué es un alcance?',
        options: ['Un choque frontal', 'Un vehículo golpea por detrás a otro', 'Un vuelco', 'Un atropello'],
        answer: 1,
        why: 'Alcance = choque por detrás.',
      },
      {
        q: 'El índice de incidencia relaciona los accidentes con…',
        options: ['los kilómetros recorridos', 'la población trabajadora expuesta', 'el número de vehículos', 'las horas de conducción'],
        answer: 1,
        why: 'Índice de incidencia: accidentes frente a la población trabajadora expuesta. La frecuencia es el número de accidentes en un periodo.',
      },
    ],
  },
  {
    id: 'B3T09',
    short: 'Ergonomía, cargas y EPI',
    title: 'Aplicación de las medidas de prevención de los riesgos físicos.',
    body: `## 9.1. Principios ergonómicos
La **ergonomía** adapta el trabajo a las **características físicas y necesidades de la persona** para mejorar la seguridad, la comodidad y la eficiencia: evita posturas forzadas y movimientos repetitivos, reduce la fatiga física y mental y previene lesiones musculares y articulares.

**En el puesto de conducción**: asiento regulado para llegar bien a los pedales, espalda apoyada en el respaldo, volante con los **brazos ligeramente flexionados**, espejos regulados **antes de arrancar**, distancia adecuada al volante, sin ir inclinado o girado, y **pausas** para no mantener la postura demasiado tiempo.

## 9.1.1. Movimientos y posturas de riesgo
- **Posturas forzadas**: alejan las articulaciones de su posición natural (espalda doblada → sobrecarga lumbar; tronco girado; cuello inclinado → dolor cervical; brazos elevados; muchas horas sentado → rigidez y problemas circulatorios).
- **Movimientos repetitivos**: los mismos músculos y articulaciones de forma continuada (manos, muñecas, brazos, hombros) → **tendinitis** y lesiones musculoesqueléticas, peor sin pausas.

| Lesión | Zona |
|---|---|
| **Lumbalgia** | Zona lumbar |
| **Cervicalgia** | Cuello, zona cervical |
| **Tendinitis** | Tendones |
| **Contracturas** | Músculos |
| **Síndrome del túnel carpiano** | **Nervio mediano** de la muñeca |
| **Hernia discal** | Discos intervertebrales |

**Factores de riesgo**: posturas incorrectas, movimientos repetitivos, manipular cargas, esfuerzos excesivos, **vibraciones** del vehículo, muchas horas sentado, falta de descanso y asientos mal regulados.

**Prevención**: regular el puesto, evitar posturas forzadas y giros bruscos del tronco, alternar tareas, pausas y ejercicios de movilidad, técnica correcta de manipulación y elementos de trabajo a la altura adecuada.

## 9.1.2. Condición física
Capacidad del organismo para realizar esfuerzos: reduce la fatiga, da resistencia durante la jornada, mejora movilidad y coordinación, previene lesiones y ayuda a recuperarse.

| Capacidad | Qué es |
|---|---|
| **Fuerza** | Vencer o soportar una resistencia |
| **Resistencia** | Mantener un esfuerzo prolongado |
| **Flexibilidad** | Movimientos con amplitud articular |
| **Velocidad** | Moverse en el menor tiempo posible |
| **Coordinación** | Movimientos ordenados y precisos |
| **Equilibrio** | Mantener la estabilidad corporal |

Para el conductor: evitar el **sedentarismo**, actividad física regular, alimentación equilibrada, dormir bien, **hidratarse**, sin alcohol ni drogas, movilidad en las pausas y no conducir con fatiga o sueño. Una mala condición física trae más fatiga, menos resistencia, dolores, más lesiones y peor recuperación.

## 9.1.3. Manipulación de cargas y EPI
**Manipulación manual de cargas**: transportar o sujetar una carga entre uno o varios trabajadores (**levantar, colocar, empujar, tirar o desplazar**). Puede causar **lesiones dorsolumbares**; el riesgo sube con cargas pesadas, voluminosas o difíciles de agarrar, y con el tronco girado o la carga alejada del cuerpo.

**Técnica correcta para levantar**
1. Comprobar el peso y las características de la carga.
2. Colocarse **cerca** de la carga.
3. **Separar los pies** para tener equilibrio.
4. **Flexionar las rodillas**.
5. **Espalda recta**, sin redondearla.
6. Sujetar firmemente la carga.
7. Levantar con la fuerza de las **piernas**.
8. Mantener la carga **cerca del cuerpo**.
9. **No girar el tronco** con el peso.
10. Para girar, **mover los pies**.

**Evitar**: espalda doblada, girar el tronco levantando peso, cargas demasiado pesadas, movimientos bruscos, objetos alejados del cuerpo, cargas que tapan la vista o inestables. **Ayudas**: carros, plataformas elevadoras, **transpaletas**, rampas, elevación mecánica y **otro trabajador** cuando haga falta.

**EPI (equipos de protección individual)**: protegen al trabajador frente a riesgos para su seguridad o salud. Se usan cuando el riesgo **no puede evitarse o limitarse suficientemente** con protección colectiva u otras medidas. Adecuados al riesgo, bien ajustados, limpios y en buen estado.

| EPI | Protege |
|---|---|
| Guantes | Manos: cortes, golpes, suciedad |
| Calzado de seguridad | Pies: golpes y aplastamientos |
| Chaleco reflectante | **Visibilidad** del trabajador |
| Gafas | Ojos: partículas y salpicaduras |
| Protección auditiva | Oídos: ruido |
| Ropa de protección | Riesgos ambientales o laborales |

- Los EPI **no eliminan el riesgo**: reducen la exposición o sus consecuencias. **Prioridad preventiva**: evitar el riesgo y aplicar medidas **colectivas** antes de recurrir al EPI.
- El **empresario** proporciona los EPI y garantiza su mantenimiento; el **trabajador** los usa bien y comunica los defectos. Los guantes no sustituyen a una buena técnica.`,
    quiz: [
      {
        q: 'El síndrome del túnel carpiano es la compresión del…',
        options: ['nervio ciático', 'nervio mediano de la muñeca', 'tendón de Aquiles', 'disco lumbar'],
        answer: 1,
        why: 'Túnel carpiano: compresión del nervio mediano en la muñeca.',
      },
      {
        q: 'Para girar con una carga en las manos hay que…',
        options: ['girar el tronco rápido', 'mover los pies', 'separar la carga del cuerpo', 'doblar la espalda'],
        answer: 1,
        why: 'Se gira moviendo los pies, nunca retorciendo el tronco con el peso.',
      },
      {
        q: '¿Cuándo se recurre a los EPI?',
        options: [
          'Siempre en primer lugar',
          'Cuando el riesgo no puede evitarse o limitarse suficientemente con medidas colectivas u otras',
          'Solo si lo pide el trabajador',
          'Nunca en el transporte',
        ],
        answer: 1,
        why: 'Primero se evita el riesgo y se aplican medidas colectivas; el EPI, cuando no basta.',
      },
    ],
  },
  {
    id: 'B3T10',
    short: 'Emergencias y primeros auxilios',
    title: 'Actuación en situaciones de emergencia.',
    body: `## 10.1. Fases de actuación: PAS
| Letra | Acción |
|---|---|
| **P** | **Proteger**: asegurar la zona y evitar nuevos accidentes |
| **A** | **Avisar**: llamar a los servicios de emergencia |
| **S** | **Socorrer**: ayudar a los heridos dentro de las propias capacidades |

El orden es **proteger, avisar y socorrer**. Nunca se pone en peligro la propia vida para ayudar.

**Evaluar la situación**: calma; qué ha pasado y cuántos vehículos; peligros (tráfico, fuego, humo, combustible, cables eléctricos); número aproximado de víctimas, atrapados, conscientes o inconscientes; no acercarse a un peligro incontrolable; usar los equipos de protección; estacionar en lugar seguro y encender las luces de emergencia.

**Evitar que se agrave**: proteger y señalizar la zona; que los pasajeros no estén en zonas de circulación; apagar el motor de los accidentados si es seguro; no fumar ni encender llamas cerca del combustible.
- **No mover a los heridos** salvo peligro inmediato. **No quitar el casco** a un motorista. **No dar comida, bebida ni medicamentos**. **No retirar objetos clavados**.
- Mantener a las víctimas tranquilas y **abrigadas** y evitar aglomeraciones.
- Desde el **1 de enero de 2026**, la **baliza V-16 conectada** es el medio legal de preseñalización para los obligados a usarla. No se recomienda salir a poner triángulos en una vía rápida si eso pone en peligro al conductor.

**Aviso: 112**, gratuito, desde fijo o móvil. Dar la ubicación exacta, vehículos implicados, heridos aproximados, atrapados o inconscientes, incendios, humo, derrames o mercancías peligrosas y un teléfono de contacto. **No colgar hasta que lo diga el operador** y seguir sus instrucciones.
1. Dónde ha ocurrido.
2. Qué ha ocurrido.
3. Cuántas personas están afectadas.
4. Qué peligros hay.
5. Qué ayuda se necesita.

## 10.2. Primeros auxilios
- Socorrer solo con la zona segura, con **guantes** si los hay; comprobar consciencia y respiración; avisar al 112; no mover, no medicar, no dar alimentos ni bebidas; evitar que pierdan calor; no abandonar al herido si es seguro quedarse.
- **Inconsciente**: comprobar si responde (hablarle y estimular suavemente los hombros), abrir la vía aérea con la maniobra **frente-mentón** si no hay contraindicación y comprobar la respiración **10 segundos como máximo**.
  - **Respira normalmente** → **posición lateral de seguridad** (cuando sea adecuado) y vigilar la respiración. Si se sospecha traumatismo, evitar movimientos y seguir al 112.
  - **No respira normalmente** → avisar al 112 e iniciar **RCP**.

| RCP en adulto | Dato |
|---|---|
| Manos | En el **centro del pecho** |
| Relación | **30 compresiones : 2 ventilaciones** (ventilar si se sabe y se está dispuesto) |
| Frecuencia | **100 – 120** compresiones por minuto |
| Profundidad | **5 – 6 cm** |
| Entre compresiones | Dejar que el pecho **vuelva** a su posición |
| DEA | Usar el **desfibrilador externo automatizado** en cuanto esté disponible |
| Sin ventilaciones | Compresiones torácicas **continuas** |

- **Hemorragias** (externas o internas; las externas, arteriales, venosas o capilares): **presión directa** con gasa o paño limpio hasta que llegue ayuda; si el apósito se empapa, **poner otro encima sin quitar el primero**; no retirar objetos clavados.
- **Quemaduras**: alejar del calor si es seguro, **enfriar con agua corriente fresca unos 20 minutos**, **sin hielo**, sin cremas ni remedios caseros, **sin romper las ampollas**, cubrir con un apósito limpio que no se pegue.
- **Fracturas y traumatismos**: no recolocar huesos, no mover la zona ni a quien pueda tener lesión de **columna**, no quitar el casco, controlar hemorragias sin tocar la lesión y esperar a los sanitarios.
- **Convulsiones**: retirar objetos peligrosos, **proteger la cabeza**, **no sujetarla**, **no meter nada en la boca**, no frenar los movimientos; al terminar, comprobar la respiración. Avisar al 112, sobre todo si es la primera crisis, dura **más de 5 minutos** o se repite.

## 10.3. Incendio
**Actuación**: calma; detener el vehículo en lugar seguro; luces de emergencia; **detener el motor**; **freno de estacionamiento**; avisar al 112; **evacuar** si hay peligro y alejar a todos del vehículo y del humo. No arriesgar la vida para apagarlo.

**Extintor**: solo si el fuego es **pequeño** y se puede actuar con seguridad; que sea adecuado al tipo de fuego; con una **vía de escape a la espalda**; apuntando a la **base de las llamas**; sin acercarse demasiado; abandonar si crece. **No abrir del todo el capó** con fuego en el motor: entra oxígeno y aviva las llamas.

| Clase | Combustible |
|---|---|
| **A** | **Sólidos**: madera, papel, tejidos |
| **B** | **Líquidos** inflamables |
| **C** | **Gases** inflamables |
| **D** | **Metales** combustibles |
| **F** | **Aceites y grasas de cocina** |

Los fuegos **eléctricos no son una clase propia** en la clasificación europea habitual: se usa un extintor adecuado al combustible y al riesgo eléctrico. **No usar agua** sobre líquidos inflamables ni sobre equipos eléctricos con tensión; no respirar el humo; no volver a por objetos.

## 10.4. Evacuación
**Cuándo**: riesgo de incendio, humo dentro, riesgo de explosión, vehículo en posición peligrosa, riesgo de caída o inmersión, o si lo indican los servicios de emergencia.

**Procedimiento**
1. Detener el vehículo en lugar seguro, si es posible.
2. Luces de emergencia.
3. Freno de estacionamiento.
4. Apagar el motor.
5. Pedir calma a los pasajeros.
6. Indicar las salidas.
7. Abrir puertas de servicio y salidas de emergencia necesarias.
8. Ayudar a las personas con movilidad reducida.
9. Evitar empujones y aglomeraciones.
10. Alejar a los pasajeros del vehículo y del tráfico.
11. Comprobar que no queda nadie dentro, si es seguro.
12. Reunir a los pasajeros en un lugar seguro.

- Salidas: las **puertas principales** son las habituales; **ventanas de emergencia** y **trampillas de techo** cuando no se pueden usar; **martillos** para romper las lunas señalizadas. Siempre libres de obstáculos.
- Prioridad a **niños, mayores y personas con discapacidad**; no usar plataformas o ascensores si es peligroso; que nadie vuelva al vehículo.

## 10.5. La seguridad de todos los pasajeros
- **Antes**: calma, informar, instrucciones **claras y sencillas**, sin gritos, identificar a quien necesite ayuda, salida ordenada.
- **Durante**: que nadie corra ni empuje, **que no recojan equipajes**, que no crucen zonas de tráfico, las salidas más seguras, ayudar a niños y personas con movilidad reducida, que no se separen del grupo.
- **Después**: zona alejada del tráfico y del vehículo, **recuento de ocupantes**, comprobar si falta alguien, identificar heridos, informar a emergencias y que nadie vuelva sin autorización.
- **Las personas tienen prioridad sobre el equipaje.** Rapidez, pero con orden.

## 10.6. Agresiones
- **Prevenir**: actitud profesional, evitar discusiones y provocaciones, no responder a insultos, mantener distancia, observar comportamientos violentos.
- **Verbal**: calma, tono tranquilo, escuchar sin interrumpir, frases claras y respetuosas, reducir la tensión y pedir ayuda si empeora.
- **Física**: priorizar la propia seguridad y la de los pasajeros; **no reducir al agresor** salvo que sea imprescindible para evitar un daño inmediato y grave; distancia; buscar salida o lugar protegido; detenerse en lugar seguro; avisar al 112 o a las fuerzas de seguridad; no seguir el servicio sin seguridad; atender a los heridos cuando esté controlado.
- **Conduciendo**: no discutir, sin maniobras bruscas, parar en lugar seguro, activar los procedimientos de la empresa y pedir ayuda policial si hay peligro.
- **Después**: heridos y asistencia sanitaria, informar a la empresa y a las autoridades, registrar lo sucedido, conservar pruebas y datos de testigos.

## 10.7. Declaración amistosa de accidente
Documento para recoger los datos y circunstancias de un accidente de circulación y **facilitar la tramitación entre las aseguradoras** (sobre todo de los daños materiales).
- **Datos**: fecha y hora, lugar, vehículos y matrículas, conductores, pólizas y aseguradoras, daños visibles, circunstancias, **croquis**, observaciones y **firmas**.
- **Cómo**: datos generales, cada vehículo, las circunstancias de cada conductor, un croquis sencillo, daños, observaciones, revisar, **firmar ambos si están de acuerdo** y que cada uno entregue su copia a su aseguradora.
- **Precauciones**: letra clara sin tachaduras; que las casillas coincidan con el croquis; **no firmar** con datos incorrectos o si no se está de acuerdo; no reconocer responsabilidades que no estén claras; hacer fotos si es seguro.
- **No sustituye** a la atención de emergencia: si hay heridos, 112. Si no hay acuerdo, cada conductor lo comunica por separado a su aseguradora.
- **Comunicación al seguro**: como máximo **7 días**, salvo plazo mayor en la póliza.`,
    quiz: [
      {
        q: '¿Qué significa PAS?',
        options: ['Parar, Avisar y Salir', 'Proteger, Avisar y Socorrer', 'Prevenir, Actuar y Socorrer', 'Proteger, Atender y Señalizar'],
        answer: 1,
        why: 'Proteger, Avisar y Socorrer, en ese orden.',
      },
      {
        q: '¿Qué relación compresiones-ventilaciones se usa en la RCP de un adulto?',
        options: ['15:2', '30:2', '30:1', '50:5'],
        answer: 1,
        why: '30 compresiones y 2 ventilaciones, a 100-120 por minuto y 5-6 cm de profundidad.',
      },
      {
        q: 'Ante una quemadura térmica…',
        options: [
          'se aplica hielo directamente',
          'se enfría con agua corriente fresca unos 20 minutos',
          'se rompen las ampollas',
          'se pone una crema casera',
        ],
        answer: 1,
        why: 'Agua corriente fresca unos 20 minutos; sin hielo, sin cremas y sin romper ampollas.',
      },
      {
        q: 'Los fuegos de clase B son los de…',
        options: ['sólidos', 'líquidos inflamables', 'gases inflamables', 'metales'],
        answer: 1,
        why: 'A sólidos, B líquidos, C gases, D metales, F aceites y grasas de cocina.',
      },
    ],
  },
  {
    id: 'B3T11',
    short: 'Imagen de marca y calidad del servicio',
    title: 'Diferenciación de los elementos que contribuyen a valorar la imagen de marca de una empresa.',
    body: `## 11.1. Actitudes del conductor e imagen de marca
**Imagen de marca**: la **percepción que tienen los clientes y usuarios** de una empresa. Se construye con la calidad del servicio, la atención y la profesionalidad. El conductor **representa directamente a la empresa**: su comportamiento influye en la confianza y la satisfacción; una mala atención la perjudica.

| Actitud | En qué consiste |
|---|---|
| Puntualidad | Cumplir los horarios |
| Responsabilidad | Hacer bien el trabajo |
| Educación | Tratar con respeto |
| Amabilidad | Actitud cordial |
| Paciencia | Atender bien las situaciones difíciles |
| Profesionalidad | Seriedad y eficacia |
| Discreción | Respetar la intimidad |
| Empatía | Comprender las necesidades de otros |
| Autocontrol | Calma ante los conflictos |
| Imagen personal | Apariencia limpia y adecuada |

**Calidad del servicio**: horarios, conducción **segura y confortable** (sin frenadas ni acelerones), vehículo **limpio** y en buen estado, facilitar la subida y bajada, informar bien, atender necesidades, resolver incidencias con educación, respetar las normas y un **trato igualitario** sin discriminaciones. Trae satisfacción, **fidelización**, reputación, confianza, diferenciación y competitividad.

## 11.2. Los papeles del conductor
- **Profesional de la conducción**: normas, velocidad adaptada, conducción segura y eficiente, prevenir riesgos, garantizar la seguridad de los pasajeros.
- **Representante de la empresa**: imagen profesional, normas internas, **uniformidad** cuando sea obligatoria, trato correcto, proteger la reputación.
- **Responsable del vehículo**: comprobar su estado y los elementos de seguridad, detectar y **comunicar anomalías**, mantenerlo limpio, llevar la documentación.
- **Responsable de los pasajeros**: acceso, que viajen seguros, informar de las normas de seguridad, ayudar dentro de sus funciones, actuar en emergencias, orden en el trayecto.
- **Gestor de incidencias**: detectar problemas, comunicar retrasos, averías y accidentes, resolver dentro de sus competencias, pedir ayuda y **registrar** según el procedimiento.

## 11.3. Interlocutores del conductor
| Internos (de la propia empresa) | Externos (ajenos a la empresa) |
|---|---|
| Responsable de tráfico (organiza y controla los servicios) | **Pasajeros** (usuarios del servicio) |
| Jefe de explotación (coordina la actividad) | **Clientes** (contratan el servicio) |
| Personal de mantenimiento | Fuerzas y cuerpos de seguridad, agentes de tráfico |
| Personal administrativo | Talleres externos |
| Dirección | Personal de estaciones y terminales |
| Otros conductores | Servicios de emergencia y autoridades de transporte |

**Comunicación profesional**: lenguaje claro y respetuoso, escuchar antes de responder, información correcta, sin discusiones innecesarias, comunicar rápido las incidencias, respetar los **canales** de la empresa, **no divulgar información confidencial** y colaborar. La comunicación interna coordina el trabajo; la externa atiende a usuarios y organismos; una comunicación deficiente provoca errores, retrasos y conflictos.

## 11.4. Mantenimiento del vehículo
| Mantenimiento | Qué es |
|---|---|
| **Preventivo** | Revisiones periódicas para **evitar averías antes de que aparezcan**: menos accidentes, reparaciones más baratas, más vida útil y fiabilidad |
| **Correctivo** | **Repara** una avería o defecto que ya existe; puede inmovilizar el vehículo y lo hace personal competente |

- **Antes del servicio**: neumáticos (presión, dibujo, daños), frenos, luces, dirección, retrovisores, limpiaparabrisas, niveles (aceite, refrigerante…), puertas, cinturones, equipos de emergencia y **documentación** (permisos, autorizaciones).
- **Periódico**: aceite y filtros, frenos, neumáticos, suspensión y dirección, refrigeración, baterías, sistema eléctrico e **inspecciones técnicas obligatorias**.
- **Limpieza**: habitáculo, asientos, ventanas y pasillos, residuos y **objetos olvidados**, accesos, bodegas y exterior, con productos adecuados. **Forma parte de la calidad del servicio.**
- **Ante una anomalía**: no ignorar los avisos del cuadro, detenerse si hay riesgo, comunicarla a la empresa, **no hacer reparaciones sin formación**, seguir las instrucciones de mantenimiento y no seguir el servicio si el vehículo no es seguro.

## 11.5. Organización del trabajo
- **Planificar**: recorrido, horarios, restricciones, meteorología, paradas y puntos de recogida, posibles incidencias, rutas adecuadas y **tiempos de conducción y descanso**.
- **Antes**: documentación, estado del vehículo, combustible o energía, asiento y retrovisores, equipos de seguridad, instrucciones, itinerario y horarios.
- **Durante**: normas, tiempos de conducción y descanso, comunicación con la empresa, informar de retrasos e incidencias, trato correcto, sin distracciones.
- **Después**: estacionar bien, comunicar averías e incidencias, entregar la documentación, **comprobar que no quedan pasajeros ni objetos olvidados**, limpiar y dejar el vehículo listo para el siguiente servicio.
- **Tiempo**: la puntualidad es calidad, pero **no se aumenta la velocidad para recuperar un retraso**: la **seguridad siempre va por delante de la puntualidad**.`,
    quiz: [
      {
        q: '¿Cuál es un interlocutor externo del conductor?',
        options: ['El jefe de explotación', 'El personal de mantenimiento de la empresa', 'Un pasajero', 'Otro conductor de la empresa'],
        answer: 2,
        why: 'Externos son los ajenos a la empresa: pasajeros, clientes, autoridades, talleres externos…',
      },
      {
        q: 'El mantenimiento preventivo…',
        options: [
          'repara las averías que ya existen',
          'se hace para evitar averías antes de que aparezcan',
          'solo se hace en la ITV',
          'consiste en cambiar todas las piezas en cada servicio',
        ],
        answer: 1,
        why: 'Preventivo: evitar averías; correctivo: reparar las que ya hay.',
      },
      {
        q: 'Si el servicio va con retraso, el conductor debe…',
        options: [
          'aumentar la velocidad para recuperarlo',
          'saltarse alguna parada',
          'mantener la seguridad e informar del retraso',
          'reducir los descansos',
        ],
        answer: 2,
        why: 'No se acelera para recuperar un retraso: la seguridad va por delante de la puntualidad y se informa de la incidencia.',
      },
    ],
  },
];

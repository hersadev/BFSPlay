// Bloque II · Aplicación de la reglamentación (temas 6 y 7).

export const bloque2 = [
  {
    id: 'B2T06',
    short: 'Jornada, tacógrafo y CAP',
    title: 'Caracterización del entorno sociolaboral del transporte por carretera y su reglamentación.',
    body: `## 6.1. Jornada laboral en el transporte
Norma principal: **Real Decreto 1561/1995**, sobre jornadas especiales de trabajo, junto con el **Estatuto de los Trabajadores**.

- **Tiempo de trabajo efectivo**: el conductor realiza su actividad o está obligado a permanecer en el lugar de trabajo a disposición de la empresa haciendo tareas.
- **Tiempo de presencia**: está **disponible** para la empresa, pero **sin trabajo efectivo**. No cuenta igual que el trabajo efectivo a efectos de jornada.
- Las **pausas y descansos** no son tiempo de trabajo efectivo.

| Límite | Cifra |
|---|---|
| Trabajo efectivo semanal | **48 h de promedio** en un periodo de referencia de **4 meses** (ampliable a **6** por convenio colectivo sectorial estatal) |
| Máximo en una semana | **60 h**, en ningún caso más |
| Jornada diaria total | **12 h**, incluidas las horas extraordinarias |
| Tiempo de presencia | **20 h semanales de promedio** en **1 mes** (ampliable a **2 meses** por convenio sectorial estatal) |
| Jornada continuada de más de **6 h** | Pausa mínima de **30 min** |
| Trabajo diario de más de **9 h** | Pausa mínima de **45 min** |
| Trabajo nocturno | Jornada de **10 h** como máximo por cada periodo de **24 h** |

**Es tiempo de trabajo**: conducción, carga y descarga, limpieza y mantenimiento del vehículo, operaciones con los pasajeros, tareas administrativas del transporte y las esperas de carga y descarga cuya duración no se conoce de antemano (en los supuestos legales).

**Puede ser tiempo de presencia**: esperas conocidas de antemano, esperas en fronteras o por prohibiciones de circulación previstas, acompañar al vehículo en tren o transbordador (si se cumplen las condiciones) y ciertos periodos de conducción en equipo en litera.

**No confundir jornada con tiempo de conducción**: la jornada incluye conducir y otros trabajos; el tiempo de conducción es solo conducir. Una espera de carga puede ser trabajo sin conducir, y una pausa no se convierte en trabajo por estar dentro de la jornada. (Esto evita confundir las preguntas de jornada con las de tacógrafo.)

## 6.2. El tacógrafo y sus sanciones
- Aparato de control que **registra la actividad del conductor y del vehículo**: tiempos de **conducción, pausas y descansos**, otros trabajos y disponibilidad, **velocidad** y **distancia**. Puede ser **analógico** o **digital**; el **inteligente** añade funciones de control y **localización**.
- **Obligaciones del conductor**: usarlo bien; insertar **su propia tarjeta** cuando sea obligatorio (nunca la de otro); seleccionar bien las actividades; registrar a mano lo que no quede registrado cuando sea obligatorio; llevar los registros del periodo legal; comunicar averías; no manipularlo ni dejar que se alteren los registros.

La **Ley 16/1987, de Ordenación de los Transportes Terrestres (LOTT)** clasifica las infracciones en **leves, graves y muy graves**.

| Conducta | Calificación | Multa |
|---|---|---|
| **Manipular** el tacógrafo para alterar sus mediciones | Muy grave | **4.001 – 6.000 €** |
| No llevar instalado o **no utilizar** el tacógrafo obligatorio | Muy grave | **2.001 – 4.000 €** |
| No insertar la tarjeta cuando es obligatorio, usar la de **otro conductor** o hacerlo incorrectamente (supuestos tipificados) | Muy grave | **2.001 – 4.000 €** |

- Instalar dispositivos para alterar su funcionamiento también es muy grave. Puede responder el transportista y quien haya colaborado.
- Las sanciones se gradúan por **gravedad, intencionalidad, perjuicios y reincidencia**; la Administración puede **inmovilizar** el vehículo en los supuestos legales.
- Manipular **no es lo mismo** que un error de uso: cada conducta tiene su calificación.

## 6.3. Cualificación inicial y formación continua: el CAP
Norma: **Real Decreto 284/2021**.
- **CAP = Certificado de Aptitud Profesional**: acredita la cualificación profesional. Es **independiente del permiso**: el permiso autoriza a conducir una categoría; el CAP acredita la formación para ciertos transportes. Hace falta la **tarjeta de cualificación** en vigor cuando sea exigible.
- Tener el permiso C o D **no** da automáticamente el CAP. La empresa que use conductores sin CAP o sin tarjeta en vigor puede cometer una **infracción muy grave**.

| Cualificación | Duración |
|---|---|
| Inicial **ordinaria** | **280 h** |
| Inicial **acelerada** | **140 h** |
| **Formación continua** | **35 h cada 5 años** |

- Cualificación inicial: formación (clases y prácticas) en **centros autorizados** (empresas CAP) más **examen**. Se obtiene una sola vez, salvo supuestos legales.
- Formación continua: obligatoria para actualizar conocimientos. El primer curso, **antes de que pasen 5 años** desde el primer CAP; luego, al menos cada 5 años. Puede hacerse en periodos **discontinuos** de **7 h como mínimo**, en la **misma empresa CAP** y dentro del **mismo año natural**.
- Materias: seguridad vial, conducción racional y eficiente, prevención de accidentes, salud y seguridad laboral, impacto medioambiental, normativa y atención a los pasajeros.
- **Derechos**: recibir la formación en centros autorizados, obtener certificado y tarjeta, que se reconozca la formación y hacer la continua en los periodos permitidos.
- **Obligaciones**: obtener la cualificación inicial y aprobar el examen, la continua cada 5 años, mantener la tarjeta en vigor, no hacer transportes sujetos a CAP sin ella y, si se ha dejado la profesión sin tarjeta en vigor, hacer la formación continua antes de volver.

## Normativa del tema
| Norma | Materia |
|---|---|
| RD 1561/1995 | Jornadas especiales de trabajo |
| Ley 16/1987 (LOTT) | Ordenación de los Transportes Terrestres (infracciones y sanciones) |
| RD 284/2021 | CAP: cualificación inicial y formación continua |`,
    quiz: [
      {
        q: '¿Cuál es el máximo absoluto de trabajo efectivo en una semana concreta?',
        options: ['48 horas', '56 horas', '60 horas', '72 horas'],
        answer: 2,
        why: '48 h es el promedio (en 4 meses); 60 h, el máximo de cualquier semana.',
      },
      {
        q: 'Si el trabajo diario supera las 9 horas, la pausa mínima es de…',
        options: ['15 minutos', '30 minutos', '45 minutos', '1 hora'],
        answer: 2,
        why: 'Más de 6 h continuadas: 30 min; más de 9 h diarias: 45 min.',
      },
      {
        q: 'Manipular el tacógrafo para alterar sus mediciones se sanciona con…',
        options: ['401 – 1.000 €', '2.001 – 4.000 €', '4.001 – 6.000 €', '6.001 – 10.000 €'],
        answer: 2,
        why: 'Es muy grave, con multa de 4.001 a 6.000 €. No usarlo o usar la tarjeta de otro: 2.001 a 4.000 €.',
      },
      {
        q: '¿Qué duración mínima tiene cada periodo si la formación continua del CAP se divide?',
        options: ['3,5 horas', '5 horas', '7 horas', '14 horas'],
        answer: 2,
        why: '35 h cada 5 años, divisibles en periodos de al menos 7 h, en la misma empresa CAP y el mismo año natural.',
      },
    ],
  },
  {
    id: 'B2T07',
    short: 'Transporte de viajeros: escolar, equipos y cinturones',
    title: 'Conocimiento de la reglamentación en materia de transporte de viajeros.',
    body: `## 7.1. Transporte de grupos específicos
**Transporte escolar y de menores** (**Real Decreto 443/2001**)
- Se aplica según la proporción de viajeros **menores de 16 años**.
- Señal **V-10** de transporte de menores, **delante y detrás**, visible desde fuera.
- Cada menor, **su propia plaza** y **sentado**. Subida y bajada ordenadas y seguras; paradas en lugares seguros.

**Acompañante obligatorio**
- En ciertos transportes escolares regulares de uso especial, cuando lo diga la autorización.
- **Siempre** en los transportes **discrecionales** de menores del reglamento, y en ciertos privados complementarios.
- Cuando al menos el **50 %** de los viajeros sean **menores de 12 años**.
- Debe ser **mayor de edad** y **distinto del conductor**, conocer los mecanismos de seguridad del vehículo y, con alumnado de educación especial, tener la cualificación necesaria. Vigila a los menores en el viaje y en la subida y bajada.

**Antigüedad de los autocares escolares**
| Regla | Años |
|---|---|
| General (transporte escolar regular de uso especial) | **10 años** como máximo |
| Con excepciones y requisitos legales | hasta **16 años** |
| Ningún vehículo de este régimen puede superar | **16 años** al empezar el curso |
| Fecha de referencia para calcularla | **1 de septiembre** |

**Personas con movilidad reducida o discapacidad**: elementos de accesibilidad de su categoría (plataforma elevadora o rampa), sillas en el espacio habilitado con anclajes y retención, subida y bajada seguras, sin maniobras bruscas.

**Personas mayores**: facilitar acceso y descenso, sin arrancadas ni frenadas bruscas, dejar tiempo para sentarse y sujetarse, atención a quien tenga problemas de equilibrio.

## 7.2. Equipos de seguridad del autocar
- **Extintor**: para pequeños incendios. Los autobuses deben llevar un equipo **homologado**, en condiciones, accesible y sujeto; el conductor conoce su ubicación y uso.
- **Martillos de emergencia**: rompen las **lunas señalizadas** como salida de emergencia cuando no se puede salir por las puertas, golpeando los puntos indicados.
- **Salidas de emergencia**: en ventanas, techo o puertas; señalizadas y **nunca bloqueadas**.
- **Botiquín**: material para la asistencia inicial. Se **exige en el transporte escolar** del RD 443/2001 (no confundirlo con el equipamiento general de todos los autocares).
- Otros: puertas con apertura de emergencia, **mando central de seguridad**, señalización, comunicación, iluminación de emergencia e información de evacuación.

**Información al viajero** (**Orden FOM/1230/2013**): las empresas deben informar de puertas y salidas de emergencia, extintores, uso obligatorio del cinturón (si lo hay), botiquín, colocación de equipajes y bultos de mano, recomendaciones en emergencia y condiciones de accesibilidad.

## 7.3. Cinturones de seguridad
- Conductor y pasajeros deben usar los cinturones **homologados cuando el vehículo los tenga instalados**, bien abrochados, en vías **urbanas e interurbanas**, durante todo el trayecto. No es obligatorio usar uno que no esté instalado (la instalación depende de la normativa del vehículo al matricularse).
- En autocares de **más de 9 plazas**, el **conductor, guía o responsable del grupo** informa de la obligación: de palabra, por **medios audiovisuales** o con **carteles o pictogramas** en cada asiento.
- **Menores**: con estatura igual o inferior a **135 cm**, sistemas de retención infantil homologados adaptados a su talla y peso. En vehículos de más de 9 plazas, los de **3 años o más**, retención adecuada o, si no la hay, el cinturón si es adecuado a su talla y peso.
- En transporte escolar, los **asientos enfrentados al pasillo** solo pueden ocuparlos **menores de 16 años** si tienen **cinturón**.
- **Exenciones**: razones médicas graves o discapacidad, con certificado. La obligación de **usarlo** no es la de **instalarlo**.

## 7.4. Carga del vehículo
- **Nunca más personas que plazas autorizadas** (indicadas en el vehículo) ni superar la MMA, contando viajeros y equipaje.
- **Equipaje**: en sus espacios, sujeto, sin obstaculizar pasillos ni puertas, **sin bloquear salidas de emergencia** ni la evacuación, sin invadir el espacio de los pasajeros; lo pesado, que no se mueva.
- **Bodega**: reparto equilibrado (no todo a un lado), respetando las masas del vehículo y de los ejes, con tapas y puertas bien cerradas.
- Objetos peligrosos: según su normativa; nada que pueda herir en una frenada o accidente.
- **El conductor** comprueba la colocación del equipaje, evita la sobrecarga, que no haya objetos sueltos y que las bodegas estén cerradas. No inicia el viaje si la carga compromete la seguridad.`,
    quiz: [
      {
        q: '¿Qué señal identifica el transporte escolar y de menores?',
        options: ['V-2', 'V-10', 'V-16', 'V-20'],
        answer: 1,
        why: 'La V-10, delante y detrás. La V-16 es la baliza de preseñalización de averías.',
      },
      {
        q: 'El acompañante es obligatorio cuando…',
        options: [
          'viaja algún menor de 16 años',
          'al menos el 50 % de los viajeros son menores de 12 años',
          'el viaje dura más de una hora',
          'el autocar tiene más de 10 años',
        ],
        answer: 1,
        why: 'Entre otros supuestos, cuando al menos la mitad son menores de 12 años (y siempre en el discrecional de menores).',
      },
      {
        q: '¿Qué fecha se toma de referencia para la antigüedad de los autocares escolares?',
        options: ['1 de enero', '1 de julio', '1 de septiembre', 'La fecha de la ITV'],
        answer: 2,
        why: 'El 1 de septiembre, al empezar el curso escolar.',
      },
      {
        q: 'Los menores de estatura igual o inferior a … deben usar sistemas de retención infantil adaptados.',
        options: ['120 cm', '135 cm', '150 cm', '160 cm'],
        answer: 1,
        why: '135 cm o menos: sistema de retención infantil homologado adaptado a su talla y peso.',
      },
    ],
  },
];

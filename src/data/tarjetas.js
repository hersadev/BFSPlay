// Tarjetas de memorización: las cifras, siglas, normas y definiciones que el
// temario pide «memorizar» en sus repasos rápidos. Se repasan con cajas de
// Leitner (engine/repaso/srs.js) y también se convierten en preguntas tipo
// test (engine/repaso/pool.js) con sus tres opciones falsas (`wrong`).
// Cada fila: [id, tema, pregunta, respuesta, [falsa, falsa, falsa], apartado].
// Los ids no se cambian: con ellos se guarda el repaso de cada tarjeta.

const FILAS = [
  // Tema 1
  ['t1-abs', 'B1T01', '¿Qué hace el ABS?', 'Evita el bloqueo de las ruedas al frenar', ['Mantiene la estabilidad del vehículo', 'Evita que patinen las ruedas motrices', 'Frena solo ante un obstáculo'], '1 · Sistemas'],
  ['t1-esp', 'B1T01', '¿Qué hace el ESP?', 'Ayuda a mantener la estabilidad del vehículo', ['Evita el bloqueo de las ruedas al frenar', 'Controla la tracción al acelerar', 'Avisa de la salida del carril'], '1 · Sistemas'],
  ['t1-tcs', 'B1T01', '¿Qué hace el TCS?', 'Controla la tracción: evita que patinen las ruedas motrices', ['Evita el bloqueo de las ruedas al frenar', 'Mantiene la distancia con el de delante', 'Reparte la frenada entre las ruedas'], '1 · Sistemas'],
  ['t1-aebs', 'B1T01', '¿Qué es el AEBS?', 'Sistema avanzado de frenado de emergencia', ['Sistema de vigilancia del vehículo', 'Control de crucero adaptativo', 'Aviso de salida de carril'], '1 · Sistemas'],
  ['t1-ivms', 'B1T01', '¿Qué es el IVMS?', 'Sistema de vigilancia y supervisión del vehículo', ['Sistema avanzado de frenado de emergencia', 'Control de tracción', 'Navegador con tráfico en tiempo real'], '1 · Sistemas'],
  ['t1-fading', 'B1T01', '¿Qué es el fading?', 'La pérdida de eficacia de los frenos por sobrecalentamiento', ['El bloqueo de las ruedas', 'La pérdida de presión del aire', 'El desgaste normal de las pastillas'], '1.4'],
  ['t1-escape', 'B1T01', '¿Cómo actúa el freno de escape?', 'Aumenta la contrapresión de los gases de escape', ['Con un fluido que frena la transmisión', 'Con campos electromagnéticos', 'Bloqueando la transmisión'], '1.1'],
  ['t1-hidraulico', 'B1T01', '¿Cómo genera resistencia el retardador hidráulico?', 'Con un fluido', ['Con campos electromagnéticos', 'Con la contrapresión de los gases', 'Con el rozamiento de las pastillas'], '1.1'],
  ['t1-bajada', 'B1T01', 'Fórmula para una bajada prolongada', 'Marcha adecuada + freno motor + ralentizador', ['Punto muerto + freno de servicio', 'Marcha larga + embrague pisado', 'Freno de servicio continuo'], '1.4'],
  ['t1-neumatico', 'B1T01', 'Si se enciende el aviso de baja presión de aire de los frenos…', 'Detener el vehículo de forma segura', ['Seguir hasta el destino', 'Acelerar para recargar', 'Bajar marchas y continuar'], '1.5'],

  // Tema 2
  ['t2-rodadura', 'B1T02', '¿Qué produce la resistencia a la rodadura?', 'El contacto de los neumáticos con la calzada', ['El aire que se opone al avance', 'La pendiente', 'El rozamiento de los frenos'], '2.1'],
  ['t2-aero', 'B1T02', '¿Con qué aumenta mucho la resistencia aerodinámica?', 'Con la velocidad', ['Con la presión de los neumáticos', 'Con la temperatura exterior', 'Con las marchas cortas'], '2.1'],
  ['t2-bar', 'B1T02', '¿En qué unidad se mide la presión de los neumáticos?', 'Bares', ['Newtons', 'Kilogramos', 'RPM'], '2.3'],
  ['t2-frio', 'B1T02', '¿Cuándo se comprueba la presión de los neumáticos?', 'En frío', ['En caliente, tras un viaje largo', 'Solo en la ITV', 'Con el vehículo en marcha'], '2.3'],
  ['t2-baja', 'B1T02', 'Efecto de una presión de neumáticos baja', 'Más resistencia a la rodadura y más consumo', ['Peor adherencia por menos contacto', 'Menos consumo', 'Ningún efecto'], '2.3'],
  ['t2-alta', 'B1T02', 'Efecto de una presión de neumáticos excesiva', 'Menos superficie de contacto y peor adherencia', ['Más resistencia a la rodadura', 'Más consumo', 'Más superficie de contacto'], '2.3'],
  ['t2-acc', 'B1T02', '¿Qué hace el ACC?', 'Adapta la velocidad para mantener la distancia con el de delante', ['Mantiene siempre la misma velocidad', 'Frena de emergencia', 'Calcula la ruta'], '2.4'],
  ['t2-telemetria', 'B1T02', '¿Qué da la telemetría?', 'Información del funcionamiento y comportamiento del vehículo', ['La posición por satélite', 'Una velocidad constante', 'La ruta más corta'], '2.4'],
  ['t2-gps', 'B1T02', '¿Qué permite el GPS?', 'Conocer la posición del vehículo mediante satélites', ['Registrar los tiempos de conducción', 'Mantener la distancia de seguridad', 'Diagnosticar averías'], '2.4'],

  // Tema 3
  ['t3-detencion', 'B1T03', 'Distancia de detención =', 'Distancia de reacción + distancia de frenado', ['Distancia de seguridad + lateral', 'Solo la distancia de frenado', 'Reacción + longitud del vehículo'], '3.4'],
  ['t3-reaccion', 'B1T03', '¿Qué es el tiempo de reacción?', 'Desde que se percibe el peligro hasta que se empieza a actuar', ['Lo que tarda el vehículo en pararse', 'Lo que tarda el ABS en actuar', 'Lo que se tarda en cambiar de marcha'], '3.4'],
  ['t3-aquaplaning', 'B1T03', 'Ante el aquaplaning…', 'Levantar suavemente el acelerador y sujetar firme el volante', ['Frenar a fondo', 'Girar rápido el volante', 'Acelerar'], '3.1'],
  ['t3-hielonegro', 'B1T03', '¿Qué es el hielo negro?', 'Una capa de hielo transparente difícil de distinguir', ['Hielo mezclado con barro', 'Nieve compactada', 'Hielo que solo aparece de noche'], '3.1'],
  ['t3-niebla', 'B1T03', 'Con niebla, ¿qué luces no se usan?', 'Las largas: se reflejan en la niebla', ['Las de cruce', 'Las antiniebla delanteras', 'Las de posición'], '3.1'],
  ['t3-v16', 'B1T03', '¿Desde cuándo sustituye la baliza V-16 conectada a los triángulos?', '1 de enero de 2026', ['1 de enero de 2024', '1 de julio de 2025', '1 de enero de 2027'], '3.3 y 10.1.2'],
  ['t3-activa', 'B1T03', 'La seguridad activa…', 'Ayuda a evitar los accidentes', ['Reduce las consecuencias del accidente', 'Solo incluye el cinturón', 'Es la del extintor'], '3.3'],
  ['t3-pasiva', 'B1T03', 'La seguridad pasiva…', 'Reduce las consecuencias de un accidente', ['Ayuda a evitar los accidentes', 'Incluye el ABS y el ESP', 'Es la conducción defensiva'], '3.3'],
  ['t3-ebd', 'B1T03', '¿Qué hace el EBD?', 'Reparte electrónicamente la frenada entre las ruedas', ['Asiste la frenada de emergencia', 'Avisa de la salida del carril', 'Evita el patinamiento'], '3.3'],
  ['t3-bas', 'B1T03', '¿Qué hace el BAS?', 'Asistencia a la frenada de emergencia', ['Reparto de la frenada', 'Aviso de salida de carril', 'Control de crucero'], '3.3'],
  ['t3-ldw', 'B1T03', '¿Qué hace el LDW?', 'Avisa de la salida involuntaria del carril', ['Frena de emergencia', 'Controla la tracción', 'Mantiene la distancia'], '3.3'],
  ['t3-distracciones', 'B1T03', 'Tipos de distracción', 'Visual, manual y cognitiva', ['Visual, auditiva y táctil', 'Activa y pasiva', 'Leve, grave y muy grave'], '3.5'],
  ['t3-energia', 'B1T03', 'La energía cinética crece con…', 'El cuadrado de la velocidad', ['La raíz de la velocidad', 'La altura del vehículo', 'La presión de los neumáticos'], '3.6.2'],
  ['t3-noretorno', 'B1T03', '¿Qué es la situación de no retorno?', 'Cuando el accidente ya no puede evitarse con una maniobra normal', ['La velocidad máxima del vehículo', 'Un cambio de sentido prohibido', 'El punto más alejado de la ruta'], '3.6.3'],
  ['t3-margen', 'B1T03', '¿Qué es el margen de seguridad?', 'El espacio y el tiempo disponibles para reaccionar', ['La distancia entre ejes', 'La diferencia entre velocidad máxima y mínima', 'El arcén'], '3.7'],

  // Tema 4
  ['t4-longitudinal', 'B1T04', 'Movimientos longitudinales de los pasajeros', 'Delante y atrás, por frenadas y aceleraciones', ['A los lados, por las curvas', 'Arriba y abajo, por los baches', 'Solo al abrir las puertas'], '4.1'],
  ['t4-lateral', 'B1T04', 'Movimientos laterales de los pasajeros', 'Por curvas y cambios de dirección', ['Por frenadas y aceleraciones', 'Por la presión de los neumáticos', 'Por la altura del vehículo'], '4.1'],
  ['t4-voladizo', 'B1T04', '¿Qué es el voladizo?', 'La parte de la carrocería que sobresale de los ejes', ['La distancia entre ejes', 'La altura máxima del vehículo', 'El espacio de la bodega'], '4.5'],
  ['t4-voladizo-giro', 'B1T04', 'Al girar, el voladizo trasero se desplaza…', 'Hacia el exterior', ['Hacia el interior', 'Hacia arriba', 'No se desplaza'], '4.5'],
  ['t4-prioridad', 'B1T04', '¿Qué tiene prioridad: la seguridad o la puntualidad?', 'La seguridad', ['La puntualidad', 'Depende del pasajero', 'Las dos por igual'], '4.7 y 11.5'],
  ['t4-rampa', 'B1T04', '¿Para qué sirve la rampa del autobús adaptado?', 'Para salvar el desnivel entre la acera y el vehículo', ['Para cargar la bodega', 'Para evacuar por el techo', 'Para limpiar el vehículo'], '4.9'],

  // Tema 5
  ['t5-cargautil', 'B1T05', 'Carga útil =', 'MMA − tara', ['MMA + tara', 'Tara − MMA', 'MMA × tara'], '5.4'],
  ['t5-conjunto', 'B1T05', 'Carga útil de un conjunto =', 'MMA del conjunto − suma de las taras', ['Suma de las MMA − tara del tractor', 'MMA del tractor − tara del remolque', 'MMA del conjunto + taras'], '5.4'],
  ['t5-mma', 'B1T05', '¿Qué es la MMA?', 'La masa máxima autorizada para circular', ['La masa del vehículo vacío', 'La masa real en un momento dado', 'El límite técnico del fabricante'], '5.4'],
  ['t5-tara', 'B1T05', '¿Qué es la tara?', 'La masa del vehículo vacío, con su dotación y equipo', ['La masa máxima autorizada', 'La masa de la carga', 'La masa por eje'], '5.4'],
  ['t5-masacarga', 'B1T05', '¿Qué es la masa en carga?', 'La masa real en un momento dado, con ocupantes y carga', ['La masa del vehículo vacío', 'La masa máxima autorizada', 'La masa que fija el fabricante'], '5.4'],
  ['t5-frenada', 'B1T05', 'En una frenada, la carga tiende a ir…', 'Hacia delante', ['Hacia atrás', 'Hacia el exterior', 'Hacia arriba'], '5.1'],
  ['t5-acelera', 'B1T05', 'En una aceleración, la carga tiende a ir…', 'Hacia atrás', ['Hacia delante', 'Hacia el exterior', 'Hacia abajo'], '5.1'],
  ['t5-curva', 'B1T05', 'En una curva, la carga tiende a ir…', 'Hacia el exterior', ['Hacia el interior', 'Hacia delante', 'Hacia atrás'], '5.1'],
  ['t5-centripeta', 'B1T05', '¿Hacia dónde se dirige la fuerza centrípeta?', 'Hacia el centro de la curva', ['Hacia el exterior de la curva', 'Hacia delante', 'Verticalmente hacia abajo'], '5.1'],
  ['t5-cdg', 'B1T05', 'Centro de gravedad alto →', 'Más riesgo de vuelco', ['Más estabilidad', 'Menos balanceo', 'Menos consumo'], '5.7'],
  ['t5-eje', 'B1T05', '¿Puede haber sobrecarga por eje sin superar la MMA?', 'Sí, por un mal reparto de la carga', ['No, nunca', 'Solo en articulados', 'Solo con remolque'], '5.6'],
  ['t5-p', 'B1T05', 'Posición P del cambio automático', 'Estacionamiento: bloquea la transmisión', ['Punto muerto', 'Marcha atrás', 'Marcha de avance'], '5.3'],
  ['t5-n', 'B1T05', 'Posición N del cambio automático', 'Punto muerto', ['Estacionamiento', 'Marcha atrás', 'Modo deportivo'], '5.3'],
  ['t5-r', 'B1T05', 'Posición R del cambio automático', 'Marcha atrás', ['Punto muerto', 'Estacionamiento', 'Relaciones cortas'], '5.3'],
  ['t5-barras', 'B1T05', '¿Qué desplazamientos impiden las barras de bloqueo?', 'Los longitudinales', ['Los laterales', 'Los verticales', 'Los de los neumáticos'], '5.5'],

  // Tema 6
  ['t6-48', 'B2T06', 'Trabajo efectivo semanal de promedio', '48 horas', ['40 horas', '45 horas', '60 horas'], '6.1'],
  ['t6-60', 'B2T06', 'Máximo de trabajo efectivo en una semana concreta', '60 horas', ['48 horas', '56 horas', '72 horas'], '6.1'],
  ['t6-ref', 'B2T06', 'Periodo de referencia del promedio de 48 h', '4 meses', ['1 mes', '6 meses', '12 meses'], '6.1'],
  ['t6-ref6', 'B2T06', 'Hasta cuánto puede ampliarse por convenio sectorial estatal el periodo de referencia del trabajo efectivo', '6 meses', ['5 meses', '8 meses', '12 meses'], '6.1'],
  ['t6-12', 'B2T06', 'Jornada diaria total máxima (con horas extra)', '12 horas', ['9 horas', '10 horas', '14 horas'], '6.1'],
  ['t6-presencia', 'B2T06', 'Límite del tiempo de presencia', '20 h semanales de promedio en 1 mes', ['10 h semanales en 1 mes', '20 h semanales en 4 meses', '30 h semanales en 1 mes'], '6.1'],
  ['t6-pausa6', 'B2T06', 'Pausa si la jornada continuada supera 6 h', '30 minutos', ['15 minutos', '45 minutos', '1 hora'], '6.1'],
  ['t6-pausa9', 'B2T06', 'Pausa si el trabajo diario supera 9 h', '45 minutos', ['30 minutos', '15 minutos', '1 hora'], '6.1'],
  ['t6-nocturno', 'B2T06', 'Jornada máxima con trabajo nocturno', '10 h por cada periodo de 24 h', ['8 h por cada 24 h', '12 h por cada 24 h', '9 h por cada 24 h'], '6.1'],
  ['t6-rd1561', 'B2T06', 'RD 1561/1995', 'Jornadas especiales de trabajo', ['CAP: cualificación inicial y formación continua', 'Transporte escolar y de menores', 'Información al viajero'], '6.1'],
  ['t6-lott', 'B2T06', 'Ley 16/1987', 'Ordenación de los Transportes Terrestres (LOTT)', ['Jornadas especiales de trabajo', 'Transporte escolar', 'Prevención de riesgos laborales'], '6.2'],
  ['t6-rd284', 'B2T06', 'RD 284/2021', 'CAP: cualificación inicial y formación continua', ['Jornadas especiales de trabajo', 'Transporte escolar y de menores', 'Información al viajero'], '6.3'],
  ['t6-manipular', 'B2T06', 'Multa por manipular el tacógrafo', '4.001 – 6.000 €', ['2.001 – 4.000 €', '401 – 1.000 €', '6.001 – 10.000 €'], '6.2'],
  ['t6-noutilizar', 'B2T06', 'Multa por no utilizar el tacógrafo obligatorio', '2.001 – 4.000 €', ['4.001 – 6.000 €', '401 – 1.000 €', '1.001 – 2.000 €'], '6.2'],
  ['t6-tarjeta', 'B2T06', 'Multa por usar la tarjeta de otro conductor', '2.001 – 4.000 €', ['4.001 – 6.000 €', '401 – 1.000 €', '1.001 – 2.000 €'], '6.2'],
  ['t6-cap', 'B2T06', '¿Qué significa CAP?', 'Certificado de Aptitud Profesional', ['Carné de Autobús Profesional', 'Curso de Actualización Periódica', 'Certificado de Antigüedad del Permiso'], '6.3'],
  ['t6-ordinaria', 'B2T06', 'CAP: cualificación inicial ordinaria', '280 horas', ['140 horas', '240 horas', '35 horas'], '6.3'],
  ['t6-acelerada', 'B2T06', 'CAP: cualificación inicial acelerada', '140 horas', ['280 horas', '70 horas', '100 horas'], '6.3'],
  ['t6-continua', 'B2T06', 'CAP: formación continua', '35 horas cada 5 años', ['20 horas cada 3 años', '50 horas cada 10 años', '70 horas cada 5 años'], '6.3'],
  ['t6-bloque', 'B2T06', 'Duración mínima de cada periodo discontinuo de formación continua', '7 horas', ['3,5 horas', '5 horas', '14 horas'], '6.3'],

  // Tema 7
  ['t7-rd443', 'B2T07', 'Norma del transporte escolar y de menores', 'RD 443/2001', ['RD 284/2021', 'RD 1561/1995', 'Orden FOM/1230/2013'], '7.1'],
  ['t7-v10', 'B2T07', 'Señal del transporte escolar y de menores', 'V-10, delante y detrás', ['V-16, solo detrás', 'V-2, en el techo', 'V-20, en los laterales'], '7.1'],
  ['t7-50', 'B2T07', 'Umbral de menores que obliga a llevar acompañante', 'Al menos el 50 % menores de 12 años', ['Al menos el 25 % menores de 16 años', 'Más de 10 menores', 'Al menos el 75 % menores de 14 años'], '7.1'],
  ['t7-acompanante', 'B2T07', 'Requisitos del acompañante', 'Mayor de edad y distinto del conductor', ['Mayor de 16 años', 'Puede ser el conductor', 'Con permiso D'], '7.1'],
  ['t7-10', 'B2T07', 'Antigüedad general máxima de un autocar escolar', '10 años', ['5 años', '12 años', '16 años'], '7.1'],
  ['t7-16', 'B2T07', 'Antigüedad máxima excepcional de un autocar escolar', '16 años', ['10 años', '12 años', '20 años'], '7.1'],
  ['t7-sept', 'B2T07', 'Fecha de referencia para la antigüedad del autocar escolar', '1 de septiembre', ['1 de enero', '1 de julio', 'La fecha de matriculación'], '7.1'],
  ['t7-botiquin', 'B2T07', '¿Dónde se exige botiquín según el temario?', 'En el transporte escolar del RD 443/2001', ['En todos los turismos', 'Solo en mercancías', 'En ningún vehículo'], '7.2'],
  ['t7-fom', 'B2T07', 'Orden FOM/1230/2013', 'Información mínima que se da al viajero', ['Jornadas de trabajo', 'Transporte escolar', 'Tacógrafo'], '7.2'],
  ['t7-135', 'B2T07', 'Estatura por debajo de la cual se usa sistema de retención infantil', '135 cm o menos', ['120 cm o menos', '150 cm o menos', '100 cm o menos'], '7.3'],
  ['t7-pasillo', 'B2T07', 'Asientos enfrentados al pasillo en transporte escolar', 'Menores de 16 años solo si tienen cinturón', ['Prohibidos para menores', 'Libres para cualquiera', 'Solo para el acompañante'], '7.3'],
  ['t7-9plazas', 'B2T07', 'En autocares de más de 9 plazas, ¿quién informa del cinturón?', 'El conductor, el guía o el responsable del grupo', ['Solo la empresa', 'Nadie', 'Los propios pasajeros'], '7.3'],

  // Tema 8
  ['t8-itinere', 'B3T08', 'Accidente in itinere', 'Al ir o volver del trabajo', ['En un desplazamiento laboral', 'Durante la jornada, en la empresa', 'Por un choque por detrás'], '8.1'],
  ['t8-mision', 'B3T08', 'Accidente en misión', 'Durante un desplazamiento por motivos laborales', ['Al ir o volver del trabajo', 'En el domicilio', 'En vacaciones'], '8.1'],
  ['t8-alcance', 'B3T08', '¿Qué es un alcance?', 'Un vehículo golpea por detrás a otro', ['Un choque frontal', 'Un choque lateral', 'Un atropello'], '8.1'],
  ['t8-incidencia', 'B3T08', '¿Con qué relaciona los accidentes el índice de incidencia?', 'Con la población trabajadora expuesta', ['Con los kilómetros recorridos', 'Con el número de vehículos', 'Con las horas de conducción'], '8.2'],
  ['t8-hospitalizado', 'B3T08', 'Herido hospitalizado', 'El que necesita ingreso hospitalario', ['El que fallece en 30 días', 'El que no necesita ingreso', 'El que solo tiene daños materiales'], '8.2'],

  // Tema 9
  ['t9-ergonomia', 'B3T09', '¿Qué es la ergonomía?', 'Adaptar el trabajo a la persona', ['Adaptar la persona al trabajo', 'Aumentar la carga física', 'Eliminar los descansos'], '9.1'],
  ['t9-carpiano', 'B3T09', 'Síndrome del túnel carpiano', 'Compresión del nervio mediano de la muñeca', ['Dolor en la zona lumbar', 'Inflamación de un tendón', 'Lesión de los discos intervertebrales'], '9.1.1'],
  ['t9-lumbalgia', 'B3T09', 'Lumbalgia', 'Dolor en la zona lumbar', ['Dolor en el cuello', 'Inflamación de un tendón', 'Lesión de la muñeca'], '9.1.1'],
  ['t9-cervicalgia', 'B3T09', 'Cervicalgia', 'Dolor en el cuello y la zona cervical', ['Dolor en la zona lumbar', 'Compresión del nervio mediano', 'Contractura del brazo'], '9.1.1'],
  ['t9-girar', 'B3T09', 'Para girar con una carga…', 'Mover los pies, sin retorcer el tronco', ['Girar el tronco rápido', 'Separar la carga del cuerpo', 'Doblar la espalda'], '9.1.3'],
  ['t9-levantar', 'B3T09', 'Levantamiento correcto', 'Rodillas flexionadas, espalda recta y carga cerca del cuerpo', ['Piernas rectas y espalda doblada', 'Carga lejos del cuerpo', 'Girando el tronco'], '9.1.3'],
  ['t9-epi', 'B3T09', 'Prioridad preventiva frente a los EPI', 'Evitar el riesgo y aplicar medidas colectivas antes que el EPI', ['El EPI siempre primero', 'Solo el EPI', 'Ninguna, da igual el orden'], '9.1.3'],

  // Tema 10
  ['t10-pas', 'B3T10', 'Protocolo PAS', 'Proteger, Avisar y Socorrer', ['Parar, Avisar y Salir', 'Prevenir, Actuar y Socorrer', 'Proteger, Atender y Señalizar'], '10.1'],
  ['t10-112', 'B3T10', 'Teléfono de emergencias', '112', ['061', '091', '062'], '10.1.3'],
  ['t10-10s', 'B3T10', 'Tiempo máximo para comprobar la respiración', '10 segundos', ['30 segundos', '1 minuto', '5 segundos'], '10.2'],
  ['t10-rcp', 'B3T10', 'Relación de la RCP en adultos', '30 compresiones : 2 ventilaciones', ['15 : 2', '30 : 1', '50 : 5'], '10.2'],
  ['t10-frecuencia', 'B3T10', 'Frecuencia de las compresiones en la RCP', '100 – 120 por minuto', ['60 – 80 por minuto', '40 – 60 por minuto', '140 – 160 por minuto'], '10.2'],
  ['t10-profundidad', 'B3T10', 'Profundidad de las compresiones en un adulto', '5 – 6 cm', ['1 – 2 cm', '3 – 4 cm', '8 – 10 cm'], '10.2'],
  ['t10-dea', 'B3T10', '¿Qué es el DEA?', 'Desfibrilador externo automatizado', ['Dispositivo de evacuación automática', 'Detector de emergencias del autocar', 'Desfibrilador de uso exclusivo hospitalario'], '10.2'],
  ['t10-quemadura', 'B3T10', 'Quemadura: ¿cuánto tiempo se enfría con agua?', 'Unos 20 minutos', ['Unos 2 minutos', 'Una hora', 'No se enfría'], '10.2'],
  ['t10-claseA', 'B3T10', 'Fuego de clase A', 'Sólidos: madera, papel, tejidos', ['Líquidos inflamables', 'Gases inflamables', 'Metales'], '10.3'],
  ['t10-claseB', 'B3T10', 'Fuego de clase B', 'Líquidos inflamables', ['Sólidos', 'Gases inflamables', 'Aceites de cocina'], '10.3'],
  ['t10-claseC', 'B3T10', 'Fuego de clase C', 'Gases inflamables', ['Líquidos inflamables', 'Metales', 'Sólidos'], '10.3'],
  ['t10-claseD', 'B3T10', 'Fuego de clase D', 'Metales combustibles', ['Gases inflamables', 'Aceites de cocina', 'Líquidos'], '10.3'],
  ['t10-claseF', 'B3T10', 'Fuego de clase F', 'Aceites y grasas de cocina', ['Metales combustibles', 'Sólidos', 'Gases'], '10.3'],
  ['t10-seguro', 'B3T10', 'Plazo para comunicar el accidente al seguro', 'Máximo 7 días, salvo plazo mayor en la póliza', ['24 horas', '3 días', '30 días'], '10.7'],

  // Tema 11
  ['t11-imagen', 'B3T11', '¿Qué es la imagen de marca?', 'La percepción que tienen los clientes de la empresa', ['El logotipo', 'El precio del billete', 'El color de la flota'], '11.1'],
  ['t11-preventivo', 'B3T11', 'Mantenimiento preventivo', 'Evita averías antes de que aparezcan', ['Repara averías existentes', 'Solo se hace en la ITV', 'Lo hace el pasajero'], '11.4'],
  ['t11-correctivo', 'B3T11', 'Mantenimiento correctivo', 'Repara averías que ya existen', ['Evita averías antes de que aparezcan', 'Es la limpieza diaria', 'Es la revisión previa'], '11.4'],
  ['t11-internos', 'B3T11', 'Interlocutores internos', 'El personal de la propia empresa', ['Pasajeros y clientes', 'Autoridades de transporte', 'Talleres externos'], '11.3'],
  ['t11-externos', 'B3T11', 'Interlocutores externos', 'Pasajeros, clientes, autoridades y organismos ajenos', ['El jefe de explotación', 'El personal de mantenimiento propio', 'Otros conductores de la empresa'], '11.3'],
];

export const TARJETAS = FILAS.map(([id, tema, q, a, wrong, src]) => ({ id, tema, q, a, wrong, src: `Tema ${Number(tema.slice(3))} · ${src}` }));

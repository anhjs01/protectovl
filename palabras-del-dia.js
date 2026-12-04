/* 400 palabras del día para el calendario de Valentina.
 * Días 1–365: trasladadas del campo palabraNueva de Aleja Matachos.
 * Días 366–400: vocabulario original añadido para completar esta edición.
 * Este archivo contiene solo palabras y definiciones; no mezcla otros contenidos.
 */
const PALABRAS_DIA = [
  {
    "palabra": "Complicidad",
    "significado": "Esa forma de entenderse con una mirada, una broma o un silencio cómodo."
  },
  {
    "palabra": "Revancha",
    "significado": "Una segunda oportunidad para cambiar el resultado… o para reírse del primero."
  },
  {
    "palabra": "Contraste",
    "significado": "La gracia de combinar sabores distintos que se hacen mejores juntos."
  },
  {
    "palabra": "Matiz",
    "significado": "Una diferencia pequeña que cambia la experiencia completa."
  },
  {
    "palabra": "Sazón",
    "significado": "El equilibrio de sabores que hace que una preparación tenga identidad."
  },
  {
    "palabra": "Flow",
    "significado": "La manera propia de llevar el ritmo, la actitud y la expresión."
  },
  {
    "palabra": "Deriva",
    "significado": "Dejar que el recorrido tenga espacio para una sorpresa, sin perder el rumbo."
  },
  {
    "palabra": "Pausa",
    "significado": "Un instante breve en el que dejamos de correr y prestamos atención a lo que sentimos."
  },
  {
    "palabra": "Género",
    "significado": "Una categoría que reúne historias con tonos o elementos parecidos, como comedia, misterio, romance o terror."
  },
  {
    "palabra": "Curiosidad",
    "significado": "El deseo de conocer algo, explorar una idea o mirar una situación desde otro punto de vista."
  },
  {
    "palabra": "Ironía",
    "significado": "Una forma de humor que expresa algo de manera distinta o inesperada, a veces diciendo lo contrario de lo que se quiere señalar."
  },
  {
    "palabra": "Ritmo",
    "significado": "La organización de sonidos y silencios que da movimiento y carácter a la música."
  },
  {
    "palabra": "Brevedad",
    "significado": "La capacidad de expresar una idea con pocas palabras sin quitarle su sentido."
  },
  {
    "palabra": "Subtexto",
    "significado": "Aquello que una escena comunica sin decirlo directamente, mediante gestos, silencios o miradas."
  },
  {
    "palabra": "Deducción",
    "significado": "Llegar a una conclusión reuniendo pistas y descartando posibilidades."
  },
  {
    "palabra": "Sencillez",
    "significado": "La cualidad de lo que se puede disfrutar sin complicaciones innecesarias."
  },
  {
    "palabra": "Escapada",
    "significado": "Una salida breve para cambiar de ambiente y volver con la cabeza más ligera."
  },
  {
    "palabra": "Nostalgia",
    "significado": "Cariño o emoción al recordar una época, una persona o una experiencia."
  },
  {
    "palabra": "Dilema",
    "significado": "Una elección entre dos posibilidades que obliga a pensar qué prefieres."
  },
  {
    "palabra": "tonalidad",
    "significado": "Un pequeño detalle que diferencia un sabor, una sensación o una idea de otra."
  },
  {
    "palabra": "Reciprocidad",
    "significado": "Una relación equilibrada en la que el interés y el cuidado pueden darse y recibirse."
  },
  {
    "palabra": "Sensorial",
    "significado": "Relacionado con lo que percibimos mediante los sentidos."
  },
  {
    "palabra": "Arquetipo",
    "significado": "Un modelo reconocible de personaje que aparece en distintas historias."
  },
  {
    "palabra": "Atmósfera",
    "significado": "El ambiente que se crea con la luz, los sonidos y los pequeños detalles de un lugar."
  },
  {
    "palabra": "Retentiva",
    "significado": "Capacidad de conservar y recuperar información."
  },
  {
    "palabra": "Maridaje",
    "significado": "Combinación de alimentos y bebidas que se prueban juntos."
  },
  {
    "palabra": "Perspectiva",
    "significado": "La manera particular de interpretar una situación."
  },
  {
    "palabra": "Presencia",
    "significado": "Atender conscientemente al momento que estás viviendo."
  },
  {
    "palabra": "Espontaneidad",
    "significado": "La capacidad de responder con naturalidad y dejar espacio a lo inesperado."
  },
  {
    "palabra": "Sinergia",
    "significado": "Cuando dos habilidades se complementan para conseguir algo en equipo."
  },
  {
    "palabra": "gradación",
    "significado": "Un detalle sutil que enriquece el sentido de una frase o una emoción."
  },
  {
    "palabra": "Curaduría",
    "significado": "Selección intencional de canciones para crear un ambiente o contar una historia."
  },
  {
    "palabra": "Trazo",
    "significado": "La línea o marca que deja una herramienta al dibujar o escribir."
  },
  {
    "palabra": "Infusión",
    "significado": "Preparación que obtiene aromas y sabores al dejar ingredientes en agua."
  },
  {
    "palabra": "Prospectiva",
    "significado": "La reflexión sobre futuros posibles y las cosas que nos gustaría explorar."
  },
  {
    "palabra": "Improvisación",
    "significado": "Crear o interpretar algo en el momento, sin tenerlo completamente preparado."
  },
  {
    "palabra": "dualidad",
    "significado": "Diferencia entre sabores o texturas que puede hacerlos destacar."
  },
  {
    "palabra": "rumbo",
    "significado": "Un recorrido flexible en el que el entorno sugiere dónde detenerse."
  },
  {
    "palabra": "Paisaje sonoro",
    "significado": "Conjunto de sonidos que caracteriza un lugar o un momento."
  },
  {
    "palabra": "Enigma",
    "significado": "Una pregunta o situación que invita a resolver algo conectando pistas."
  },
  {
    "palabra": "enfoque",
    "significado": "Punto de vista desde el que interpretamos una situación."
  },
  {
    "palabra": "Anticipación",
    "significado": "La ilusión o expectativa que sentimos antes de algo que podría suceder."
  },
  {
    "palabra": "Evocación",
    "significado": "Acción de traer algo a la memoria mediante una imagen, palabra o sensación."
  },
  {
    "palabra": "Persuasión",
    "significado": "Forma de presentar una idea para que resulte atractiva o convincente."
  },
  {
    "palabra": "Encuadre",
    "significado": "La porción de una escena que decidimos incluir en una fotografía o imagen."
  },
  {
    "palabra": "Cadencia",
    "significado": "Ritmo o sucesión acompasada de sonidos, palabras o movimientos."
  },
  {
    "palabra": "Cremosidad",
    "significado": "Textura suave y untuosa que hace que un alimento resulte agradable al paladar."
  },
  {
    "palabra": "Crossover",
    "significado": "Encuentro ficticio entre personajes o universos de historias diferentes."
  },
  {
    "palabra": "Ritual",
    "significado": "Acción sencilla que adquiere significado al repetirse con intención."
  },
  {
    "palabra": "rememoración",
    "significado": "Acción de reconstruir mentalmente un episodio pasado, recuperando detalles que el tiempo había dejado al fondo."
  },
  {
    "palabra": "naturalidad",
    "significado": "Capacidad de actuar o responder con naturalidad, sin prepararlo demasiado."
  },
  {
    "palabra": "derrotero",
    "significado": "Desplazamiento sin un rumbo rígido, dejando espacio para descubrir."
  },
  {
    "palabra": "Hito",
    "significado": "Acontecimiento que marca una etapa o un avance."
  },
  {
    "palabra": "Alter ego",
    "significado": "Identidad alternativa o personaje que representa otra faceta de alguien."
  },
  {
    "palabra": "ambiente",
    "significado": "Conjunto de elementos que crea el ambiente o sensación de una experiencia."
  },
  {
    "palabra": "Compendio",
    "significado": "Recopilación breve de elementos o ideas sobre un mismo tema."
  },
  {
    "palabra": "Dramaturgia",
    "significado": "Arte de construir una historia mediante personajes, situaciones y diálogos."
  },
  {
    "palabra": "Papiroflexia",
    "significado": "Arte de crear figuras doblando papel."
  },
  {
    "palabra": "Silueta",
    "significado": "Forma general que produce un conjunto de prendas al observarlo como un todo."
  },
  {
    "palabra": "Hallazgo",
    "significado": "Descubrimiento inesperado que resulta interesante o valioso."
  },
  {
    "palabra": "Consenso",
    "significado": "Acuerdo construido después de escuchar distintas opiniones."
  },
  {
    "palabra": "Percusión",
    "significado": "Sonidos producidos al golpear, sacudir o frotar instrumentos y objetos."
  },
  {
    "palabra": "disyuntiva",
    "significado": "Situación que plantea una elección entre opciones con ventajas y renuncias."
  },
  {
    "palabra": "Prototipo",
    "significado": "Primera versión de una idea que permite explorarla antes de perfeccionarla."
  },
  {
    "palabra": "Aprendizaje",
    "significado": "Proceso de adquirir conocimientos o habilidades mediante la práctica y la observación."
  },
  {
    "palabra": "Germinación",
    "significado": "Inicio del desarrollo de una planta a partir de una semilla."
  },
  {
    "palabra": "Premisa",
    "significado": "Idea central que plantea de qué trata una historia y despierta curiosidad."
  },
  {
    "palabra": "Cartografía",
    "significado": "Representación de espacios y relaciones entre lugares mediante mapas."
  },
  {
    "palabra": "Mantenimiento",
    "significado": "Cuidados y acciones que ayudan a conservar algo en buen estado."
  },
  {
    "palabra": "Anacronía",
    "significado": "Alteración del orden cronológico en que se presenta una historia."
  },
  {
    "palabra": "Ilusión óptica",
    "significado": "Fenómeno visual que hace que interpretemos una imagen de una manera distinta a la esperada."
  },
  {
    "palabra": "Ingenio",
    "significado": "Capacidad para conectar ideas y encontrar soluciones creativas u originales."
  },
  {
    "palabra": "Asombro",
    "significado": "Emoción o admiración ante algo que resulta inesperado, bello o extraordinario."
  },
  {
    "palabra": "Cromático",
    "significado": "Relacionado con los colores y sus combinaciones."
  },
  {
    "palabra": "óptica",
    "significado": "Punto de vista desde el que una persona interpreta una situación."
  },
  {
    "palabra": "ocurrencia",
    "significado": "Creación espontánea que se adapta al momento sin preparación detallada."
  },
  {
    "palabra": "Posibilidad",
    "significado": "Alternativa o circunstancia que podría llegar a suceder."
  },
  {
    "palabra": "Interpretación",
    "significado": "Manera de comprender el sentido de un texto, una imagen o una situación."
  },
  {
    "palabra": "Retrogusto",
    "significado": "Sabor o sensación que permanece después de probar un alimento o una bebida."
  },
  {
    "palabra": "añoranza",
    "significado": "Sentimiento que mezcla cariño y añoranza al recordar algo del pasado."
  },
  {
    "palabra": "Cortometraje",
    "significado": "Obra audiovisual breve que cuenta una historia o desarrolla una idea."
  },
  {
    "palabra": "Itinerario",
    "significado": "Recorrido o plan que organiza las etapas de una salida o un viaje."
  },
  {
    "palabra": "contorno",
    "significado": "Contorno de una figura que se distingue por su forma, generalmente sin detalles interiores."
  },
  {
    "palabra": "Gratitud",
    "significado": "Reconocimiento y aprecio por algo valioso que hemos vivido o recibido."
  },
  {
    "palabra": "maravilla",
    "significado": "Capacidad de sorprenderse ante algo que parecía cotidiano."
  },
  {
    "palabra": "Clave",
    "significado": "Elemento que permite comprender o resolver algo que al principio parece oculto."
  },
  {
    "palabra": "memoria afectiva",
    "significado": "Recuerdo que vuelve acompañado por una emoción, un olor, una canción o una sensación."
  },
  {
    "palabra": "Disparate",
    "significado": "Idea o dicho absurdo, inesperado o fuera de toda lógica."
  },
  {
    "palabra": "Inmensidad",
    "significado": "Cualidad de aquello que parece no tener límite por su extensión o grandeza."
  },
  {
    "palabra": "Giro",
    "significado": "Cambio inesperado en el rumbo de una historia o situación."
  },
  {
    "palabra": "Ternura",
    "significado": "Cualidad de aquello que expresa cariño, delicadeza o sensibilidad."
  },
  {
    "palabra": "inflexión",
    "significado": "Diferencia pequeña que cambia la manera en que percibimos algo."
  },
  {
    "palabra": "periplo",
    "significado": "Recorrido flexible que se deja guiar por la curiosidad."
  },
  {
    "palabra": "Flexibilidad",
    "significado": "Capacidad de adaptarse a una situación o modificar el propio enfoque."
  },
  {
    "palabra": "Resonancia",
    "significado": "Efecto que una emoción, idea o sonido deja en nosotros."
  },
  {
    "palabra": "ángulo",
    "significado": "Punto de vista desde el que observamos o interpretamos algo."
  },
  {
    "palabra": "Frescura",
    "significado": "Sensación ligera y agradable, asociada con lo nuevo o lo recién preparado."
  },
  {
    "palabra": "Horizonte",
    "significado": "Línea aparente donde el cielo parece encontrarse con la tierra; también, una perspectiva de futuro."
  },
  {
    "palabra": "absurdo",
    "significado": "Idea absurda o inesperada que puede provocar risa."
  },
  {
    "palabra": "Recreo",
    "significado": "Tiempo dedicado al descanso, la diversión o una actividad agradable."
  },
  {
    "palabra": "marco",
    "significado": "Selección de lo que aparece dentro de una imagen o fotografía."
  },
  {
    "palabra": "Equilibrio",
    "significado": "Relación armónica entre elementos diferentes."
  },
  {
    "palabra": "Imaginación",
    "significado": "Capacidad de formar imágenes o ideas nuevas en la mente."
  },
  {
    "palabra": "Habilidad",
    "significado": "Capacidad para realizar una actividad con destreza o facilidad."
  },
  {
    "palabra": "Serenidad",
    "significado": "Estado de calma y tranquilidad, incluso cuando el entorno sigue en movimiento."
  },
  {
    "palabra": "mapeo",
    "significado": "Representación de un territorio mediante un mapa."
  },
  {
    "palabra": "Síntesis",
    "significado": "Expresión breve que conserva las ideas esenciales."
  },
  {
    "palabra": "potencial",
    "significado": "Circunstancia o estado que puede llegar a realizarse."
  },
  {
    "palabra": "Percepción",
    "significado": "Proceso por el que interpretamos la información que recibimos mediante los sentidos."
  },
  {
    "palabra": "Idiolecto",
    "significado": "Forma particular en que una persona utiliza el lenguaje."
  },
  {
    "palabra": "oposición",
    "significado": "Diferencia notable entre elementos que permite apreciar sus características."
  },
  {
    "palabra": "Exploración",
    "significado": "Acción de conocer algo nuevo observándolo o recorriéndolo."
  },
  {
    "palabra": "Conversación",
    "significado": "Intercambio de ideas o palabras entre dos o más personas."
  },
  {
    "palabra": "Pictograma",
    "significado": "Signo gráfico que representa una idea mediante un dibujo simplificado."
  },
  {
    "palabra": "Trama",
    "significado": "Disposición de elementos que forma la apariencia de una superficie."
  },
  {
    "palabra": "Interrogante",
    "significado": "Pregunta que plantea una duda o despierta curiosidad."
  },
  {
    "palabra": "Composición",
    "significado": "Organización de elementos visuales o sonoros dentro de un conjunto."
  },
  {
    "palabra": "clima",
    "significado": "Sensación o ambiente que caracteriza un lugar o una experiencia."
  },
  {
    "palabra": "Proyección",
    "significado": "Representación imaginada de una situación futura."
  },
  {
    "palabra": "Disposición",
    "significado": "Actitud o ánimo con que una persona se prepara para hacer algo."
  },
  {
    "palabra": "Picardía",
    "significado": "Ingenio juguetón que suele tener un matiz travieso o coqueto."
  },
  {
    "palabra": "Antropomorfismo",
    "significado": "Atribución de características humanas a animales, objetos o ideas."
  },
  {
    "palabra": "Secuencia",
    "significado": "Conjunto de escenas o imágenes que forman una unidad dentro de una obra."
  },
  {
    "palabra": "Resiliencia",
    "significado": "Capacidad de adaptarse y recuperarse ante situaciones difíciles."
  },
  {
    "palabra": "memoria",
    "significado": "Facultad de conservar experiencias, sensaciones e información y traerlas de vuelta cuando las necesitamos."
  },
  {
    "palabra": "Sosiego",
    "significado": "Calma, tranquilidad o ausencia de agitación."
  },
  {
    "palabra": "melancolía",
    "significado": "Emoción serena que mezcla cariño, pérdida y reflexión al recordar."
  },
  {
    "palabra": "Desparpajo",
    "significado": "Espontaneidad y soltura para actuar o hablar sin demasiada timidez."
  },
  {
    "palabra": "compás",
    "significado": "Patrón que organiza el pulso de una pieza musical o de un movimiento."
  },
  {
    "palabra": "Elocuencia",
    "significado": "Capacidad de expresar ideas o sentimientos de manera clara y convincente."
  },
  {
    "palabra": "Antojo",
    "significado": "Deseo espontáneo de disfrutar algo, especialmente una comida o bebida."
  },
  {
    "palabra": "Mirador",
    "significado": "Lugar elevado o despejado desde el que se contempla un paisaje."
  },
  {
    "palabra": "Parodia",
    "significado": "Imitación humorística que exagera rasgos de una obra, situación o estilo."
  },
  {
    "palabra": "Sutileza",
    "significado": "Cualidad de lo delicado, discreto o expresado sin exageración."
  },
  {
    "palabra": "Anhelo",
    "significado": "Deseo intenso de algo que se espera o se imagina con ilusión."
  },
  {
    "palabra": "Desenlace",
    "significado": "Manera en que termina una historia o se resuelve una situación."
  },
  {
    "palabra": "Autenticidad",
    "significado": "Cualidad de actuar y expresarse de manera coherente con lo que uno es."
  },
  {
    "palabra": "viraje",
    "significado": "Cambio marcado de dirección o enfoque que transforma el curso de una situación."
  },
  {
    "palabra": "apacibilidad",
    "significado": "Carácter tranquilo que evita la agitación y facilita el trato amable."
  },
  {
    "palabra": "Guiño",
    "significado": "Señal breve y cómplice que comunica algo sin decirlo directamente."
  },
  {
    "palabra": "Aprecio",
    "significado": "Reconocimiento del valor o las cualidades de alguien o de algo."
  },
  {
    "palabra": "Descomplicado",
    "significado": "Que se vive o se hace sin exceso de formalidad ni preocupaciones innecesarias."
  },
  {
    "palabra": "Desatino",
    "significado": "Dicho o acción poco acertada que puede resultar graciosa por lo inesperada."
  },
  {
    "palabra": "Terruño",
    "significado": "Lugar o tierra con la que una persona siente un vínculo especial."
  },
  {
    "palabra": "Carisma",
    "significado": "Cualidad de atraer o despertar simpatía por la manera de ser."
  },
  {
    "palabra": "excursión",
    "significado": "Salida breve a otro lugar para descansar o cambiar de ambiente."
  },
  {
    "palabra": "Templanza",
    "significado": "Moderación y equilibrio para afrontar situaciones sin dejarse llevar por los extremos."
  },
  {
    "palabra": "tranquilidad",
    "significado": "Calma profunda, especialmente cuando la mente encuentra un momento de tranquilidad."
  },
  {
    "palabra": "Pálpito",
    "significado": "Presentimiento o impresión intuitiva sobre algo que podría suceder."
  },
  {
    "palabra": "soltura",
    "significado": "Naturalidad y seguridad para expresarse o actuar sin demasiada timidez."
  },
  {
    "palabra": "vuelco",
    "significado": "Cambio inesperado en el desarrollo de una historia o situación."
  },
  {
    "palabra": "apetencia",
    "significado": "Ganas espontáneas de disfrutar algo que despierta el gusto o el interés."
  },
  {
    "palabra": "Ligereza",
    "significado": "Cualidad de aquello que se vive sin peso excesivo ni preocupación innecesaria."
  },
  {
    "palabra": "Resplandor",
    "significado": "Luz intensa o brillo; también puede describir algo que destaca por su belleza."
  },
  {
    "palabra": "Invaluable",
    "significado": "Que tiene un valor tan grande que no puede medirse únicamente con dinero."
  },
  {
    "palabra": "Franqueza",
    "significado": "Manera directa y sincera de expresar lo que se piensa, con respeto."
  },
  {
    "palabra": "Singular",
    "significado": "Que es único o particular, distinto de lo común."
  },
  {
    "palabra": "morriña",
    "significado": "Añoranza intensa por un lugar, una época o una compañía que se siente propia."
  },
  {
    "palabra": "agudeza",
    "significado": "Capacidad para encontrar ideas creativas, ingeniosas o soluciones con rapidez."
  },
  {
    "palabra": "variación",
    "significado": "Diferencia pequeña pero significativa entre tonos, ideas o maneras de sentir."
  },
  {
    "palabra": "recuerdo",
    "significado": "Imagen, sonido o episodio concreto del pasado que vuelve a la mente y conserva algo de su momento."
  },
  {
    "palabra": "Perenne",
    "significado": "Que permanece o continúa a través del tiempo."
  },
  {
    "palabra": "Cotidiano",
    "significado": "Aquello que pertenece a los días comunes y a la vida de todos los días."
  },
  {
    "palabra": "Remate",
    "significado": "Frase o acción final que cierra algo con gracia, fuerza o sorpresa."
  },
  {
    "palabra": "sarcasmo",
    "significado": "Forma de expresión que comunica algo mediante un contraste entre lo que se dice y lo que se quiere dar a entender."
  },
  {
    "palabra": "Valentía",
    "significado": "Capacidad de afrontar algo difícil o incierto, incluso sintiendo temor."
  },
  {
    "palabra": "resistencia",
    "significado": "Capacidad de adaptarse y recuperarse ante situaciones difíciles, sin negar lo que dolió."
  },
  {
    "palabra": "Autonomía",
    "significado": "Capacidad de decidir y actuar con criterio propio."
  },
  {
    "palabra": "Respiro",
    "significado": "Pausa breve que permite recuperar aire, atención o tranquilidad."
  },
  {
    "palabra": "Perspicacia",
    "significado": "Capacidad para comprender algo con rapidez y notar detalles que no son evidentes para todos."
  },
  {
    "palabra": "Prioridad",
    "significado": "Aquello que consideramos más importante y a lo que decidimos dedicar atención primero."
  },
  {
    "palabra": "Empatía",
    "significado": "Capacidad de comprender o acercarse a lo que otra persona puede estar sintiendo."
  },
  {
    "palabra": "Esparcimiento",
    "significado": "Actividad o momento dedicado al descanso, la diversión y el disfrute."
  },
  {
    "palabra": "pulsación",
    "significado": "Ritmo o sucesión armoniosa con que se desarrolla una voz, una frase o una pieza musical."
  },
  {
    "palabra": "Trayectoria",
    "significado": "Camino o recorrido que alguien o algo ha seguido a lo largo del tiempo."
  },
  {
    "palabra": "Alborada",
    "significado": "Momento en que comienza a aparecer la luz del día."
  },
  {
    "palabra": "visión",
    "significado": "Manera amplia de interpretar una situación o imaginar hacia dónde puede dirigirse."
  },
  {
    "palabra": "eco",
    "significado": "Efecto o impresión que algo deja en la memoria o en las emociones."
  },
  {
    "palabra": "argumento",
    "significado": "Conjunto ordenado de hechos y decisiones que sostiene el desarrollo de una historia."
  },
  {
    "palabra": "afinidad",
    "significado": "Conexión de confianza entre personas que comparten humor, entendimiento o una forma especial de mirarse."
  },
  {
    "palabra": "Sobremesa",
    "significado": "Tiempo que se permanece conversando después de comer."
  },
  {
    "palabra": "expresividad",
    "significado": "Facilidad y habilidad para expresarse de manera clara y convincente."
  },
  {
    "palabra": "Efímero",
    "significado": "Que dura poco tiempo, aunque pueda dejar una impresión intensa."
  },
  {
    "palabra": "extravagancia",
    "significado": "Dicho o idea absurda, extravagante o fuera de lo común."
  },
  {
    "palabra": "Deleite",
    "significado": "Placer o satisfacción intensa que produce algo agradable."
  },
  {
    "palabra": "genuinidad",
    "significado": "Cualidad de actuar y expresarse de acuerdo con lo que realmente se es."
  },
  {
    "palabra": "Intriga",
    "significado": "Interés o curiosidad intensa por conocer cómo se resolverá algo."
  },
  {
    "palabra": "reposo",
    "significado": "Estado de tranquilidad, calma y ausencia de agitación."
  },
  {
    "palabra": "travesura",
    "significado": "Ingenio juguetón que suele llevar un toque de malicia amable o coqueteo."
  },
  {
    "palabra": "gracia personal",
    "significado": "Cualidad de una persona que despierta simpatía, interés o admiración."
  },
  {
    "palabra": "Reminiscencia",
    "significado": "Recuerdo impreciso o evocación de algo vivido."
  },
  {
    "palabra": "delicadeza",
    "significado": "Cualidad de expresarse o actuar con delicadeza, ingenio y discreción."
  },
  {
    "palabra": "Capricho",
    "significado": "Deseo o gusto que alguien decide satisfacer por placer."
  },
  {
    "palabra": "Brotar",
    "significado": "Comenzar a desarrollarse o aparecer, como una planta, una idea o un sentimiento."
  },
  {
    "palabra": "Predilección",
    "significado": "Preferencia especial por una persona, cosa o actividad."
  },
  {
    "palabra": "salida",
    "significado": "Salida breve a otro lugar para descansar, distraerse o cambiar de ambiente."
  },
  {
    "palabra": "Amparo",
    "significado": "Protección, ayuda o refugio que alguien encuentra en otra persona o situación."
  },
  {
    "palabra": "Atisbo",
    "significado": "Señal pequeña o percepción inicial de algo que apenas empieza a notarse."
  },
  {
    "palabra": "musicalidad",
    "significado": "Ritmo o sucesión armoniosa de sonidos, movimientos o palabras."
  },
  {
    "palabra": "vivacidad",
    "significado": "Cualidad de lo que produce sensación de frescor o de renovación."
  },
  {
    "palabra": "curso",
    "significado": "Recorrido o desplazamiento sin un rumbo demasiado rígido, guiado por la curiosidad."
  },
  {
    "palabra": "placidez",
    "significado": "Tranquilidad o calma, especialmente después de un momento de agitación."
  },
  {
    "palabra": "Imprevisto",
    "significado": "Algo que sucede sin haber sido previsto o planeado."
  },
  {
    "palabra": "Consideración",
    "significado": "Respeto y atención hacia los sentimientos o circunstancias de otras personas."
  },
  {
    "palabra": "encrucijada",
    "significado": "Situación en la que hay que elegir entre dos posibilidades, a menudo difíciles de comparar."
  },
  {
    "palabra": "mesura",
    "significado": "Cuidado para no excederse al hablar o actuar; equilibrio en la manera de responder."
  },
  {
    "palabra": "mordacidad",
    "significado": "Forma de expresión que comunica algo mediante un contraste con lo que se dice literalmente o se espera."
  },
  {
    "palabra": "Actitud",
    "significado": "Manera de afrontar una situación o disposición con la que una persona actúa."
  },
  {
    "palabra": "indagación",
    "significado": "Búsqueda cuidadosa de información para comprender mejor una pregunta o situación."
  },
  {
    "palabra": "sombreado",
    "significado": "Variación de luz, tono o intensidad que aporta profundidad y diferencia."
  },
  {
    "palabra": "estima",
    "significado": "Valoración positiva y afectuosa que se tiene hacia alguien o algo."
  },
  {
    "palabra": "Ucronía",
    "significado": "Relato o posibilidad imaginaria que plantea qué habría pasado si la historia hubiera sido distinta."
  },
  {
    "palabra": "Untuoso",
    "significado": "De textura suave, cremosa o agradable al paladar."
  },
  {
    "palabra": "conmemoración",
    "significado": "Acto de marcar una fecha o acontecimiento para reconocer su importancia y mantenerlo presente."
  },
  {
    "palabra": "Suspense",
    "significado": "Sensación de incertidumbre o expectativa ante lo que puede suceder."
  },
  {
    "palabra": "saudade",
    "significado": "Sentimiento de cariño o tristeza al recordar algo del pasado."
  },
  {
    "palabra": "desinhibición",
    "significado": "Espontaneidad y seguridad al hablar o actuar, sin demasiada vergüenza."
  },
  {
    "palabra": "tenacidad",
    "significado": "Constancia para continuar intentando algo a pesar de los obstáculos."
  },
  {
    "palabra": "corazonada",
    "significado": "Presentimiento que surge de la intuición antes de poder explicarlo con razones."
  },
  {
    "palabra": "Magnetismo",
    "significado": "Campo de influencia o atracción; aquí, usado como imagen poética de una presencia que llama la atención."
  },
  {
    "palabra": "finura",
    "significado": "Cualidad de lo delicado, fino o expresado sin brusquedad."
  },
  {
    "palabra": "Azar",
    "significado": "Suceso que ocurre de manera imprevisible o sin un plan determinado."
  },
  {
    "palabra": "quietud",
    "significado": "Calma profunda, tranquilidad y ausencia de agitación."
  },
  {
    "palabra": "humor irónico",
    "significado": "Forma de expresión en la que se da a entender algo distinto, a menudo contrario, de lo que se dice literalmente."
  },
  {
    "palabra": "transparencia",
    "significado": "Cualidad de ser genuino, actuar con naturalidad y no fingir lo que uno no es."
  },
  {
    "palabra": "sagacidad",
    "significado": "Capacidad de observar y comprender detalles que pueden pasar inadvertidos."
  },
  {
    "palabra": "Raigambre",
    "significado": "Conjunto de vínculos, costumbres o circunstancias que conectan a alguien con sus orígenes."
  },
  {
    "palabra": "Efervescencia",
    "significado": "Sensación de burbujas que se forman y liberan en un líquido; también, energía y vivacidad."
  },
  {
    "palabra": "Catarsis",
    "significado": "Liberación o alivio emocional que puede surgir al expresar o experimentar sentimientos intensos."
  },
  {
    "palabra": "entendimiento",
    "significado": "Conexión especial entre personas que comparten confianza, entendimiento o códigos propios."
  },
  {
    "palabra": "Temple",
    "significado": "Firmeza y serenidad para afrontar situaciones difíciles."
  },
  {
    "palabra": "autodeterminación",
    "significado": "Capacidad de elegir el propio rumbo y asumir las decisiones que lo acompañan."
  },
  {
    "palabra": "Neologismo",
    "significado": "Palabra o expresión nueva, creada para nombrar una idea, objeto o fenómeno."
  },
  {
    "palabra": "moderación",
    "significado": "Hábito de mantener una medida razonable, evitando los extremos en una elección o conducta."
  },
  {
    "palabra": "lente",
    "significado": "Manera particular de ver, interpretar o comprender una situación."
  },
  {
    "palabra": "Remanso",
    "significado": "Lugar o momento de calma en medio del movimiento o la agitación."
  },
  {
    "palabra": "Anécdota",
    "significado": "Relato breve de un hecho curioso, divertido o interesante."
  },
  {
    "palabra": "Brío",
    "significado": "Energía, decisión y entusiasmo para hacer algo."
  },
  {
    "palabra": "vaivén",
    "significado": "Ritmo o manera armoniosa en que se suceden sonidos, palabras o movimientos."
  },
  {
    "palabra": "relieve",
    "significado": "Diferencia sutil que aporta personalidad, expresión o variedad."
  },
  {
    "palabra": "mirada",
    "significado": "Enfoque personal con el que prestamos atención a una persona, objeto o experiencia."
  },
  {
    "palabra": "arraigo",
    "significado": "Conjunto de vínculos, costumbres o raíces que dan identidad y pertenencia."
  },
  {
    "palabra": "descanso",
    "significado": "Pausa física o mental que permite recuperar energía y atención."
  },
  {
    "palabra": "Collage",
    "significado": "Composición creada al reunir elementos distintos en una sola pieza."
  },
  {
    "palabra": "discreción",
    "significado": "Cualidad de lo delicado, ingenioso o expresado sin exceso."
  },
  {
    "palabra": "coquetería",
    "significado": "Gracia o ingenio con un toque travieso y juguetón."
  },
  {
    "palabra": "repercusión",
    "significado": "Efecto o recuerdo que algo deja y que continúa presente después."
  },
  {
    "palabra": "recapitulación",
    "significado": "Revisión breve que reúne los puntos esenciales de lo que ocurrió o se aprendió."
  },
  {
    "palabra": "camaradería",
    "significado": "Cercanía amistosa que nace de compartir momentos, apoyo y confianza."
  },
  {
    "palabra": "sobriedad",
    "significado": "Moderación y equilibrio al responder ante emociones o circunstancias."
  },
  {
    "palabra": "ruta personal",
    "significado": "Recorrido sin rumbo rígido, abierto a lo que vaya apareciendo."
  },
  {
    "palabra": "Aplomo",
    "significado": "Seguridad y serenidad al actuar, incluso ante situaciones difíciles."
  },
  {
    "palabra": "recuperación",
    "significado": "Proceso de recobrar fuerzas, estabilidad o ánimo después de una etapa de desgaste."
  },
  {
    "palabra": "dislate",
    "significado": "Dicho o hecho fuera de razón, a menudo gracioso por lo inesperado."
  },
  {
    "palabra": "regusto",
    "significado": "Sabor o sensación que permanece en la boca después de probar algo."
  },
  {
    "palabra": "honestidad",
    "significado": "Cualidad de actuar de manera coherente con lo que uno es y siente."
  },
  {
    "palabra": "Cliffhanger",
    "significado": "Final en suspenso que deja una pregunta abierta sobre lo que ocurrirá después."
  },
  {
    "palabra": "memoria añorada",
    "significado": "Emoción dulce y a veces melancólica al recordar algo del pasado."
  },
  {
    "palabra": "Galante",
    "significado": "Atento, cortés y amable, especialmente al expresar admiración."
  },
  {
    "palabra": "casualidad",
    "significado": "Casualidad o acontecimiento que ocurre sin poder preverse."
  },
  {
    "palabra": "Improvisar",
    "significado": "Crear o resolver algo sobre la marcha, sin preparación previa."
  },
  {
    "palabra": "Vibrante",
    "significado": "Que transmite energía, intensidad o viveza."
  },
  {
    "palabra": "Criterio",
    "significado": "Capacidad de formar juicios y tomar decisiones con discernimiento."
  },
  {
    "palabra": "descaro",
    "significado": "Naturalidad y soltura para actuar o expresarse sin timidez excesiva."
  },
  {
    "palabra": "fugaz",
    "significado": "Que aparece y pasa con rapidez, aunque pueda dejar una impresión duradera."
  },
  {
    "palabra": "Distinción",
    "significado": "Cualidad que hace que alguien o algo destaque por su carácter particular."
  },
  {
    "palabra": "paz interior",
    "significado": "Sensación de equilibrio personal que permite estar en calma incluso cuando no todo está resuelto."
  },
  {
    "palabra": "Perspicaz",
    "significado": "Que observa y comprende con agudeza los detalles de una situación."
  },
  {
    "palabra": "navegación",
    "significado": "Recorrido o rumbo que se toma sin un destino completamente fijado."
  },
  {
    "palabra": "Entereza",
    "significado": "Firmeza y fortaleza para afrontar situaciones difíciles sin perder la dignidad."
  },
  {
    "palabra": "Dulzor",
    "significado": "Cualidad de lo dulce; también puede describir un trato amable y agradable."
  },
  {
    "palabra": "doble sentido",
    "significado": "Ingenio juguetón para bromear o insinuar algo con gracia."
  },
  {
    "palabra": "agradecimiento",
    "significado": "Reconocimiento consciente de un gesto, una oportunidad o algo valioso que hemos recibido."
  },
  {
    "palabra": "Transeúnte",
    "significado": "Persona que pasa por un lugar, especialmente por una vía pública."
  },
  {
    "palabra": "contrafactualidad",
    "significado": "Relato que imagina cómo habría sido la historia si un hecho pasado hubiera ocurrido de otra manera."
  },
  {
    "palabra": "seguridad",
    "significado": "Seguridad y serenidad al actuar o expresarse."
  },
  {
    "palabra": "retrospección",
    "significado": "Acción de traer algo a la memoria, especialmente una imagen, sensación o recuerdo."
  },
  {
    "palabra": "Sosegado",
    "significado": "Que está tranquilo, apacible o libre de agitación."
  },
  {
    "palabra": "Química",
    "significado": "Conexión o afinidad especial que surge entre personas."
  },
  {
    "palabra": "porvenir",
    "significado": "Límite visual donde parece juntarse el cielo con la tierra; también representa posibilidades futuras."
  },
  {
    "palabra": "excentricidad",
    "significado": "Dicho o hecho absurdo, fuera de lo común o sin mucho sentido."
  },
  {
    "palabra": "diferenciación",
    "significado": "Diferencia sutil que aporta un tono o significado particular."
  },
  {
    "palabra": "Perseverancia",
    "significado": "Constancia en mantener el esfuerzo para alcanzar algo, pese a las dificultades."
  },
  {
    "palabra": "Bocacalle",
    "significado": "Calle secundaria que desemboca en otra más importante."
  },
  {
    "palabra": "Sintonía",
    "significado": "Coincidencia o armonía entre ideas, emociones o maneras de entenderse."
  },
  {
    "palabra": "liberación",
    "significado": "Liberación o alivio emocional que puede producir una experiencia intensa, como una obra artística."
  },
  {
    "palabra": "Halago",
    "significado": "Expresión de admiración o elogio hacia alguien."
  },
  {
    "palabra": "oasis",
    "significado": "Pequeño espacio de alivio o calma dentro de una jornada exigente."
  },
  {
    "palabra": "preferencia",
    "significado": "Inclinación especial hacia una opción entre varias posibles."
  },
  {
    "palabra": "Asertividad",
    "significado": "Capacidad de expresar opiniones, necesidades y límites con claridad y respeto."
  },
  {
    "palabra": "sonoridad",
    "significado": "Cualidad del sonido que define su timbre, resonancia y presencia."
  },
  {
    "palabra": "vivencia",
    "significado": "Experiencia personal que deja una impresión y se integra a nuestra historia."
  },
  {
    "palabra": "Aforismo",
    "significado": "Frase breve que expresa una idea o reflexión de manera ingeniosa o profunda."
  },
  {
    "palabra": "Candor",
    "significado": "Sinceridad y sencillez espontánea, sin malicia."
  },
  {
    "palabra": "firmeza",
    "significado": "Seguridad para sostener una decisión o un valor sin dejarse arrastrar por la presión."
  },
  {
    "palabra": "Asociación",
    "significado": "Relación que la mente establece entre ideas, objetos o recuerdos."
  },
  {
    "palabra": "Comedia",
    "significado": "Género artístico que busca divertir mediante situaciones, personajes o diálogos humorísticos."
  },
  {
    "palabra": "comprensión",
    "significado": "Capacidad de comprender las emociones y perspectivas de otras personas."
  },
  {
    "palabra": "descubrimiento",
    "significado": "Hallazgo de algo que antes no conocíamos o no habíamos advertido."
  },
  {
    "palabra": "foco",
    "significado": "Manera de observar o interpretar una situación según el punto de vista."
  },
  {
    "palabra": "Desenfado",
    "significado": "Actitud natural y despreocupada, sin rigidez ni exceso de formalidad."
  },
  {
    "palabra": "adaptación",
    "significado": "Capacidad de ajustarse a un cambio o a una situación nueva sin perder el propio equilibrio."
  },
  {
    "palabra": "insinuación",
    "significado": "Ingenio o gracia para actuar con humor y cierta malicia juguetona, sin intención de hacer daño."
  },
  {
    "palabra": "relajación",
    "significado": "Calma profunda, especialmente después de un momento de inquietud o agitación."
  },
  {
    "palabra": "estupor",
    "significado": "Sorpresa o admiración ante algo que parece extraordinario o inesperado."
  },
  {
    "palabra": "autogestión",
    "significado": "Capacidad de decidir y actuar según el propio criterio."
  },
  {
    "palabra": "atracción",
    "significado": "Cualidad de atraer la atención, el interés o la simpatía de otras personas."
  },
  {
    "palabra": "Boceto",
    "significado": "Diseño o idea inicial que sirve como primer intento antes de una versión definitiva."
  },
  {
    "palabra": "Frugalidad",
    "significado": "Cualidad de disfrutar o vivir con sencillez, evitando lo innecesario."
  },
  {
    "palabra": "Desapego",
    "significado": "Capacidad de tomar distancia emocional de aquello que no podemos controlar o que nos hace daño."
  },
  {
    "palabra": "Vitalidad",
    "significado": "Energía y fuerza para vivir, moverse y realizar actividades."
  },
  {
    "palabra": "Intimidad",
    "significado": "Cercanía y confianza que permiten compartir pensamientos, emociones o momentos personales."
  },
  {
    "palabra": "recorrido",
    "significado": "Recorrido sin rumbo fijo, guiado por la curiosidad y lo que aparece en el camino."
  },
  {
    "palabra": "Contemplación",
    "significado": "Observación atenta y tranquila de algo, sin apresurarse a juzgarlo o cambiarlo."
  },
  {
    "palabra": "Apreciación",
    "significado": "Reconocimiento del valor o la importancia de algo o alguien."
  },
  {
    "palabra": "concordia",
    "significado": "Relación de entendimiento y trato armonioso entre personas."
  },
  {
    "palabra": "Renovación",
    "significado": "Acción de recuperar energía, actualizar algo o comenzar una etapa con una mirada distinta."
  },
  {
    "palabra": "distensión",
    "significado": "Estado de calma y tranquilidad, sin agitación ni inquietud."
  },
  {
    "palabra": "Atractivo",
    "significado": "Cualidad que despierta interés, simpatía o deseo de acercamiento."
  },
  {
    "palabra": "atención",
    "significado": "Atención real y disposición de estar con alguien o con uno mismo en el momento."
  },
  {
    "palabra": "Liviano",
    "significado": "Que tiene poco peso; también describe algo que se siente ligero, sencillo o sin demasiada carga."
  },
  {
    "palabra": "Ímpetu",
    "significado": "Fuerza o energía con la que se empieza algo o se actúa con decisión."
  },
  {
    "palabra": "sinceridad",
    "significado": "Franqueza al expresar lo que uno piensa o siente sin fingimiento."
  },
  {
    "palabra": "malicia",
    "significado": "Ingenio juguetón y travieso que se expresa con humor o insinuaciones."
  },
  {
    "palabra": "despreocupación",
    "significado": "Naturalidad y soltura para hablar o actuar sin excesiva timidez."
  },
  {
    "palabra": "fascinación",
    "significado": "Cualidad de atraer o despertar interés de manera natural."
  },
  {
    "palabra": "desembarazo",
    "significado": "Capacidad de actuar de forma natural, sin preparar demasiado cada movimiento."
  },
  {
    "palabra": "armonía",
    "significado": "Coincidencia o armonía entre personas en sus ideas, emociones o maneras de relacionarse."
  },
  {
    "palabra": "Audacia",
    "significado": "Valor para hacer o intentar algo que implica salir de lo conocido."
  },
  {
    "palabra": "informalidad",
    "significado": "Actitud relajada y libre de preocupaciones excesivas o formalidades."
  },
  {
    "palabra": "mutualidad",
    "significado": "Correspondencia mutua entre lo que se ofrece y lo que se recibe en una relación."
  },
  {
    "palabra": "misterio",
    "significado": "Algo o alguien que despierta curiosidad porque no se conoce por completo."
  },
  {
    "palabra": "Electricidad",
    "significado": "En sentido figurado, sensación intensa de emoción o atracción entre personas."
  },
  {
    "palabra": "retrospectiva",
    "significado": "Mirada que recorre una etapa ya vivida para reconocer cambios, decisiones y aprendizajes."
  },
  {
    "palabra": "calma",
    "significado": "Estado de tranquilidad que permite pensar y responder sin precipitación."
  },
  {
    "palabra": "goce",
    "significado": "Placer o satisfacción que se experimenta al disfrutar algo."
  },
  {
    "palabra": "Travesía",
    "significado": "Viaje o recorrido que implica una experiencia, un cambio o un descubrimiento."
  },
  {
    "palabra": "Desenvoltura",
    "significado": "Facilidad y naturalidad para actuar, conversar o relacionarse con otras personas."
  },
  {
    "palabra": "fortaleza",
    "significado": "Capacidad de adaptarse y recuperarse ante dificultades o cambios."
  },
  {
    "palabra": "Comodidad",
    "significado": "Sensación de bienestar, confianza y facilidad en una situación o compañía."
  },
  {
    "palabra": "Arrebato",
    "significado": "Impulso intenso y repentino de emoción, entusiasmo o sentimiento."
  },
  {
    "palabra": "prudencia",
    "significado": "Moderación y equilibrio para actuar sin dejarse llevar por los extremos."
  },
  {
    "palabra": "Estampa",
    "significado": "Aspecto o impresión característica que distingue a una persona, lugar o cosa."
  },
  {
    "palabra": "indicio",
    "significado": "Señal, palabra o detalle que permite reconocer algo o entender un mensaje compartido."
  },
  {
    "palabra": "Convicción",
    "significado": "Seguridad firme en una idea, decisión o principio propio."
  },
  {
    "palabra": "tempo",
    "significado": "Ritmo o sucesión acompasada de sonidos, movimientos o palabras."
  },
  {
    "palabra": "repentismo",
    "significado": "Creación o acción que surge en el momento, sin preparación detallada."
  },
  {
    "palabra": "Correspondencia",
    "significado": "Relación de semejanza o respuesta mutua entre sentimientos, acciones o ideas."
  },
  {
    "palabra": "Descomplicarse",
    "significado": "Dejar de tratar algo con excesiva preocupación y abordarlo de manera más sencilla."
  },
  {
    "palabra": "Memorabilia",
    "significado": "Objeto o recuerdo que se conserva por su vínculo con una experiencia o persona."
  },
  {
    "palabra": "futuro",
    "significado": "Límite aparente de lo que podemos ver; también representa posibilidades futuras."
  },
  {
    "palabra": "gusto súbito",
    "significado": "Un deseo espontáneo, de esos que aparecen sin pedir permiso y merecen un pequeño espacio."
  },
  {
    "palabra": "seducción",
    "significado": "Una forma figurada de nombrar esa atracción que hace que alguien te llame la atención sin esfuerzo."
  },
  {
    "palabra": "recordación",
    "significado": "Acto de traer a la memoria un momento, una persona o una experiencia."
  },
  {
    "palabra": "Refugio",
    "significado": "Un lugar, una persona o un instante en el que podemos bajar la guardia y sentirnos en calma."
  },
  {
    "palabra": "Tensión",
    "significado": "La expectativa que se crea cuando algo está por pasar y ambos lo saben, aunque todavía no ocurra."
  },
  {
    "palabra": "Intención",
    "significado": "La decisión consciente que hay detrás de un gesto; aquello que hace que un detalle tenga significado."
  },
  {
    "palabra": "consonancia",
    "significado": "La conexión que aparece cuando dos personas encuentran un ritmo común, incluso siendo diferentes."
  },
  {
    "palabra": "compañía",
    "significado": "Estar de verdad en un momento, con atención y disposición, en lugar de vivirlo con la cabeza en otra parte."
  },
  {
    "palabra": "familiaridad",
    "significado": "La confianza juguetona de quienes comparten códigos, silencios y una manera particular de entenderse."
  },
  {
    "palabra": "Promesa",
    "significado": "Un compromiso que cobra sentido cuando se acompaña de acciones, cuidado y voluntad."
  },
  {
    "palabra": "oportunidad",
    "significado": "La oportunidad de que algo nuevo ocurra; una puerta que todavía no sabemos a dónde lleva."
  },
  {
    "palabra": "Elección",
    "significado": "La decisión consciente de dar lugar a algo o a alguien, no solo con palabras, también con acciones."
  },
  {
    "palabra": "Permanencia",
    "significado": "La huella que deja aquello que, aunque cambie con el tiempo, sigue teniendo un lugar importante en nosotros."
  },
  {
    "palabra": "Continuidad",
    "significado": "La posibilidad de seguir creando, aprendiendo y compartiendo después de llegar a un final."
  },
  {
    "palabra": "Afectividad",
    "significado": "La capacidad de expresar y recibir cariño de maneras que hacen sentir a alguien acompañado."
  },
  {
    "palabra": "Amabilidad",
    "significado": "La elección de tratar con consideración, incluso en los gestos más pequeños."
  },
  {
    "palabra": "Beneplácito",
    "significado": "La satisfacción serena que sentimos cuando algo nos alegra y nos parece bien."
  },
  {
    "palabra": "Claridad",
    "significado": "La posibilidad de mirar una situación de frente y comprender mejor qué sentimos o necesitamos."
  },
  {
    "palabra": "Desvelo",
    "significado": "La atención que permanece despierta porque algo o alguien nos importa."
  },
  {
    "palabra": "Ilusión",
    "significado": "La emoción de esperar algo con ganas, dejando espacio para que la realidad también sorprenda."
  },
  {
    "palabra": "Lumbre",
    "significado": "Una luz cálida que acompaña y vuelve menos frío el camino."
  },
  {
    "palabra": "Melodía",
    "significado": "Una sucesión de sonidos que encuentra armonía y puede despertar recuerdos."
  },
  {
    "palabra": "Nítido",
    "significado": "Aquello que se distingue con claridad, sin que lo esencial se pierda entre el ruido."
  },
  {
    "palabra": "Ocaso",
    "significado": "El momento en que el día se despide y la luz cambia antes de dar paso a la noche."
  },
  {
    "palabra": "Paciencia",
    "significado": "La disposición de respetar los tiempos propios y ajenos sin dejar de avanzar."
  },
  {
    "palabra": "Acompasamiento",
    "significado": "La manera en que dos ritmos distintos encuentran una cadencia compartida."
  },
  {
    "palabra": "Brújula",
    "significado": "Aquello que nos ayuda a orientarnos cuando todavía no conocemos todo el camino."
  },
  {
    "palabra": "Destello",
    "significado": "Una aparición breve de luz o de alegría que transforma por un instante lo que nos rodea."
  },
  {
    "palabra": "Vastedad",
    "significado": "La amplitud de aquello que todavía tenemos por conocer, sentir o imaginar."
  },
  {
    "palabra": "Intuición",
    "significado": "Esa comprensión silenciosa que aparece antes de poder explicar sus razones."
  },
  {
    "palabra": "Júbilo",
    "significado": "Una alegría viva que se nota en el cuerpo y contagia el ambiente."
  },
  {
    "palabra": "Levedad",
    "significado": "La capacidad de vivir algo con menos peso, sin restarle importancia."
  },
  {
    "palabra": "Memorabilidad",
    "significado": "La cualidad de un momento que merece quedarse en la memoria."
  },
  {
    "palabra": "Orfebrería",
    "significado": "El cuidado paciente de quien trabaja los pequeños detalles hasta darles valor."
  },
  {
    "palabra": "Quimera",
    "significado": "Una ilusión difícil de alcanzar que, aun así, despierta imaginación y deseo."
  },
  {
    "palabra": "Umbral",
    "significado": "El punto en el que termina una etapa y comienza la posibilidad de otra."
  },
  {
    "palabra": "Vínculo",
    "significado": "Una conexión que se construye con presencia, confianza y cuidado mutuo."
  },
  {
    "palabra": "Aventura",
    "significado": "La disposición a salir un poco de lo conocido para descubrir algo nuevo."
  },
  {
    "palabra": "Certeza",
    "significado": "Una convicción que se sostiene en razones y no solamente en deseos."
  },
  {
    "palabra": "Entusiasmo",
    "significado": "La energía que nace cuando algo despierta interés genuino."
  },
  {
    "palabra": "Florecimiento",
    "significado": "El proceso de crecer y desplegar lo propio a su debido ritmo."
  },
  {
    "palabra": "Generosidad",
    "significado": "Compartir tiempo, atención o recursos sin convertirlo en una deuda."
  },
  {
    "palabra": "Hospitalidad",
    "significado": "El gesto de hacer espacio para que otra persona se sienta bienvenida."
  },
  {
    "palabra": "Impronta",
    "significado": "La marca particular que una experiencia o persona deja en nosotros."
  },
  {
    "palabra": "Lucidez",
    "significado": "La claridad para comprender una situación sin perder sensibilidad."
  },
  {
    "palabra": "Mañana",
    "significado": "La posibilidad de empezar de nuevo sin exigir que todo sea perfecto."
  },
  {
    "palabra": "Nobleza",
    "significado": "La coherencia de actuar con respeto incluso cuando nadie está mirando."
  },
  {
    "palabra": "Reencuentro",
    "significado": "Volver a coincidir con alguien, un lugar o una parte de uno mismo desde otra mirada."
  },
  {
    "palabra": "Zénit",
    "significado": "El punto más alto de algo; una cima que también puede marcar el comienzo de otra etapa."
  }
];

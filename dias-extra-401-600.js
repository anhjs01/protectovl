/* Expansión 401–600: recomendaciones culturales, experiencias y nuevas actividades. */
const DIAS_EXTRA_401_600 = [
  {
    "dia": 401,
    "categoria": "La biblioteca de medianoche",
    "icono": "📚",
    "tono": "filosofica",
    "detalle": "Libro: «La biblioteca de la medianoche», de Matt Haig. Una novela sobre decisiones, posibilidades y las vidas que imaginamos. Léelo sin prisa y elige qué capítulo te gustaría comentar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: La biblioteca de medianoche. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama La biblioteca de medianoche."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en La biblioteca de medianoche, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 402,
    "categoria": "Antes de que se enfríe el café",
    "icono": "☕",
    "tono": "amor",
    "detalle": "Libro: «Antes de que se enfríe el café», de Toshikazu Kawaguchi. Una cafetería japonesa permite viajar al pasado bajo reglas muy concretas. Después conversemos: ¿a qué momento volverías, aunque no pudieras cambiarlo?",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Antes de que se enfríe el café. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Antes de que se enfríe el café."
    ],
    "buenasNoches": "Que descanses. Ojalá Antes de que se enfríe el café te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 403,
    "categoria": "Pachinko",
    "icono": "📖",
    "tono": "filosofica",
    "detalle": "Libro: «Pachinko», de Min Jin Lee. Una saga familiar sobre migración, identidad, sacrificios y pertenencia. Es una lectura amplia para conversar sobre cómo las decisiones de una generación alcanzan a la siguiente.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Pachinko. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Pachinko termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Pachinko puede seguir esperándonos mañana."
  },
  {
    "dia": 404,
    "categoria": "La canción de Aquiles",
    "icono": "🏛️",
    "tono": "amor",
    "detalle": "Libro: «La canción de Aquiles», de Madeline Miller. Una reinterpretación íntima del mito de Aquiles y Patroclo. Si lo lees, cuéntame qué te pareció la manera en que transforma una leyenda en una historia humana.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: La canción de Aquiles es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que La canción de Aquiles nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. La canción de Aquiles puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 405,
    "categoria": "Los siete maridos de Evelyn Hugo",
    "icono": "🎬",
    "tono": "filosofica",
    "detalle": "Libro: «Los siete maridos de Evelyn Hugo», de Taylor Jenkins Reid. Fama, secretos, amor y decisiones difíciles. Ideal para hablar de la diferencia entre la imagen pública y la vida que alguien guarda para sí.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Los siete maridos de Evelyn Hugo.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Los siete maridos de Evelyn Hugo nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Los siete maridos de Evelyn Hugo, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 406,
    "categoria": "Circe",
    "icono": "🪄",
    "tono": "filosofica",
    "detalle": "Libro: «Circe», de Madeline Miller. Mitología, magia y una protagonista que construye su propia identidad. Hoy piensa qué personaje de una historia antigua merecería que le contaran su versión.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Circe y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Circe; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Circe puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 407,
    "categoria": "La casa en el mar más azul",
    "icono": "🏡",
    "tono": "amor",
    "detalle": "Libro: «La casa en el mar más azul», de TJ Klune. Una historia cálida sobre comunidad, cuidado y segundas oportunidades. Una lectura para esos días en que hace falta algo amable.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a La casa en el mar más azul. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar La casa en el mar más azul, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. La casa en el mar más azul puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 408,
    "categoria": "La dependienta",
    "icono": "🛍️",
    "tono": "filosofica",
    "detalle": "Libro: «La dependienta», de Sayaka Murata. Una novela breve y particular sobre las expectativas sociales y la libertad de ser diferente. ¿Cuánto de lo que llamamos normalidad es simplemente costumbre?",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo La dependienta.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar La dependienta a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. La dependienta puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 409,
    "categoria": "El cuento de la criada",
    "icono": "🕯️",
    "tono": "filosofica",
    "detalle": "Libro: «El cuento de la criada», de Margaret Atwood. Distopía que invita a pensar en poder, derechos y resistencia. Una lectura intensa para conversar sobre las señales que una sociedad no debería ignorar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para El cuento de la criada.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como El cuento de la criada."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. El cuento de la criada puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 410,
    "categoria": "El nombre del viento",
    "icono": "🌬️",
    "tono": "filosofica",
    "detalle": "Libro: «El nombre del viento», de Patrick Rothfuss. Fantasía, música, memoria y relatos dentro de relatos. Si te atraen los mundos detallados, esta puede ser una puerta enorme.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: El nombre del viento.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si El nombre del viento nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. El nombre del viento puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 411,
    "categoria": "La sombra del viento",
    "icono": "🌫️",
    "tono": "filosofica",
    "detalle": "Libro: «La sombra del viento», de Carlos Ruiz Zafón. Misterio literario en una Barcelona llena de secretos. Guarda el nombre de un libro que te haya dejado una huella parecida.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con La sombra del viento.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser La sombra del viento; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. La sombra del viento puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 412,
    "categoria": "Mujercitas",
    "icono": "🌷",
    "tono": "amor",
    "detalle": "Libro: «Mujercitas», de Louisa May Alcott. Una historia de hermanas, sueños y crecimiento. Elige con cuál de las hermanas compartirías una tarde y por qué.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Mujercitas. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Mujercitas, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Mujercitas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 413,
    "categoria": "El océano al final del camino",
    "icono": "🌊",
    "tono": "filosofica",
    "detalle": "Libro: «El océano al final del camino», de Neil Gaiman. Fantasía oscura, memoria y la mirada de la infancia. Una lectura breve que mezcla ternura con inquietud.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo El océano al final del camino para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que El océano al final del camino nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. El océano al final del camino puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 414,
    "categoria": "Una educación",
    "icono": "🎓",
    "tono": "filosofica",
    "detalle": "Libro: «Una educación», de Tara Westover. Memoria autobiográfica sobre aprendizaje, autonomía y reconstrucción personal. Puede abrir una conversación sobre cómo cambia nuestra mirada cuando aprendemos.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Una educación. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Una educación sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Una educación termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 415,
    "categoria": "La ridícula idea de no volver a verte",
    "icono": "🖋️",
    "tono": "filosofica",
    "detalle": "Libro: «La ridícula idea de no volver a verte», de Rosa Montero. Duelo, memoria y escritura entrelazados con la vida de Marie Curie. Una invitación a pensar cómo seguimos adelante sin borrar lo vivido.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: La ridícula idea de no volver a verte. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que La ridícula idea de no volver a verte nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. La ridícula idea de no volver a verte puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 416,
    "categoria": "El murmullo de las abejas",
    "icono": "🐝",
    "tono": "amor",
    "detalle": "Libro: «El murmullo de las abejas», de Sofía Segovia. Una novela familiar con realismo mágico y un niño rodeado de misterio. Perfecta para quien disfruta las historias que abrazan varias generaciones.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con El murmullo de las abejas. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por El murmullo de las abejas y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. El murmullo de las abejas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 417,
    "categoria": "La elegancia del erizo",
    "icono": "🦔",
    "tono": "filosofica",
    "detalle": "Libro: «La elegancia del erizo», de Muriel Barbery. Dos voces inesperadas observan el mundo desde lugares distintos. Hoy recuerda que una primera impresión rara vez cuenta toda una historia.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto La elegancia del erizo.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a La elegancia del erizo."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. La elegancia del erizo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 418,
    "categoria": "El infinito en un junco",
    "icono": "📜",
    "tono": "filosofica",
    "detalle": "Libro: «El infinito en un junco», de Irene Vallejo. Un viaje por la historia de los libros y las personas que los conservaron. Comparte qué objeto cultural salvarías si solo pudieras elegir uno.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es El infinito en un junco.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso El infinito en un junco está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. El infinito en un junco puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 419,
    "categoria": "La vida invisible de Addie LaRue",
    "icono": "✨",
    "tono": "amor",
    "detalle": "Libro: «La vida invisible de Addie LaRue», de V. E. Schwab. Una mujer es olvidada por todos, salvo por una persona. ¿Qué dejarías como huella si nadie pudiera recordar tu nombre?",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que La vida invisible de Addie LaRue merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con La vida invisible de Addie LaRue; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. La vida invisible de Addie LaRue puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 420,
    "categoria": "Persépolis",
    "icono": "🖤",
    "tono": "filosofica",
    "detalle": "Novela gráfica: «Persépolis», de Marjane Satrapi. Memoria, identidad y crecimiento en medio de cambios políticos y culturales. Una lectura visual y personal para mirar el mundo desde otra experiencia.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Persépolis; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Persépolis nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Persépolis puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 421,
    "categoria": "Twenty-Five Twenty-One",
    "icono": "🌸",
    "tono": "amor",
    "detalle": "K-drama: «Twenty-Five Twenty-One» (Veinticinco, veintiuno). Esta es la serie que ya estábamos viendo; no te la presento como novedad, sino como una historia nuestra para continuar. Si te gusta su mezcla de juventud, amistad, sueños y romance, después podemos probar recomendaciones parecidas.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: Twenty-Five Twenty-One. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama Twenty-Five Twenty-One."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en Twenty-Five Twenty-One, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 422,
    "categoria": "Veinticinco, veintiuno: el eco",
    "icono": "📺",
    "tono": "amor",
    "detalle": "Sigamos con «Twenty-Five Twenty-One»: elige una escena que te haya hecho reír o que te haya dejado pensando. Esta ya la estábamos viendo; hoy la recordamos como nuestra serie compartida, no como un estreno pendiente.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Veinticinco, veintiuno: el eco. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Veinticinco, veintiuno: el eco."
    ],
    "buenasNoches": "Que descanses. Ojalá Veinticinco, veintiuno: el eco te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 423,
    "categoria": "Reply 1988",
    "icono": "🏘️",
    "tono": "amor",
    "detalle": "K-drama: «Reply 1988». Amistad, familias, vecindario y primeros amores en una historia nostálgica. Si te gusta la calidez de «Twenty-Five Twenty-One», esta puede darte esa misma sensación de crecer junto a los personajes.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Reply 1988. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Reply 1988 termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Reply 1988 puede seguir esperándonos mañana."
  },
  {
    "dia": 424,
    "categoria": "Our Beloved Summer",
    "icono": "🍂",
    "tono": "amor",
    "detalle": "K-drama: «Our Beloved Summer». Dos personas que fueron pareja vuelven a encontrarse frente a una cámara y a sus recuerdos. Tiene romance pausado, humor y nostalgia; ideal para comentar cada episodio.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: Our Beloved Summer es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que Our Beloved Summer nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. Our Beloved Summer puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 425,
    "categoria": "Hometown Cha-Cha-Cha",
    "icono": "🌊",
    "tono": "amor",
    "detalle": "K-drama: «Hometown Cha-Cha-Cha». Romance en un pueblo costero, personajes entrañables y una comunidad que termina siendo parte de la historia. Una opción luminosa para descansar de los dramas intensos.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Hometown Cha-Cha-Cha.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Hometown Cha-Cha-Cha nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Hometown Cha-Cha-Cha, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 426,
    "categoria": "Lovely Runner",
    "icono": "⏰",
    "tono": "amor",
    "detalle": "K-drama: «Lovely Runner». Romance, viajes temporales y música alrededor de una conexión que atraviesa distintas etapas. Si te gustan las historias de destino y segundas oportunidades, anótala.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Lovely Runner y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Lovely Runner; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Lovely Runner puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 427,
    "categoria": "Weightlifting Fairy Kim Bok-joo",
    "icono": "🏋️",
    "tono": "amor",
    "detalle": "K-drama: «Weightlifting Fairy Kim Bok-joo». Una historia juvenil sobre deporte, amistad, autoestima y un romance dulce. Tiene esa energía de descubrir quién quieres ser mientras creces.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a Weightlifting Fairy Kim Bok-joo. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar Weightlifting Fairy Kim Bok-joo, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. Weightlifting Fairy Kim Bok-joo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 428,
    "categoria": "When Life Gives You Tangerines",
    "icono": "🍊",
    "tono": "amor",
    "detalle": "K-drama: «When Life Gives You Tangerines». Una historia de amor y familia que recorre distintas etapas de la vida en Jeju. Para verla con calma y dejar que sus emociones respiren.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo When Life Gives You Tangerines.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar When Life Gives You Tangerines a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. When Life Gives You Tangerines puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 429,
    "categoria": "Because This Is My First Life",
    "icono": "🏠",
    "tono": "amor",
    "detalle": "K-drama: «Because This Is My First Life». Dos personas con necesidades distintas comparten techo y empiezan a replantearse el amor, el trabajo y la vida adulta. Romance con conversaciones interesantes.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Because This Is My First Life.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Because This Is My First Life."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Because This Is My First Life puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 430,
    "categoria": "A Time Called You",
    "icono": "⌛",
    "tono": "amor",
    "detalle": "K-drama: «A Time Called You». Misterio, duelo y romance con saltos temporales. Para cuando quieras una historia que te haga unir pistas además de emocionarte.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: A Time Called You.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si A Time Called You nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. A Time Called You puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 431,
    "categoria": "Run On",
    "icono": "🏃",
    "tono": "amor",
    "detalle": "K-drama: «Run On». Un romance tranquilo entre personas con ritmos y mundos diferentes. Destaca por sus diálogos, límites sanos y personajes que aprenden a comunicarse.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con Run On.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser Run On; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. Run On puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 432,
    "categoria": "Tune in for Love",
    "icono": "📻",
    "tono": "amor",
    "detalle": "Película coreana: «Tune in for Love». Dos personas se cruzan varias veces a lo largo de los años mientras la música y el tiempo marcan sus encuentros. Si te gustó la nostalgia de «Twenty-Five Twenty-One», puede conectar contigo.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Tune in for Love. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Tune in for Love, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Tune in for Love puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 433,
    "categoria": "20th Century Girl",
    "icono": "💌",
    "tono": "amor",
    "detalle": "Película coreana: «20th Century Girl». Primer amor, amistad y recuerdos de adolescencia. Es emotiva y tiene esa mezcla de ternura y nostalgia que deja ganas de hablar después.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo 20th Century Girl para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que 20th Century Girl nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. 20th Century Girl puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 434,
    "categoria": "On Your Wedding Day",
    "icono": "💍",
    "tono": "amor",
    "detalle": "Película coreana: «On Your Wedding Day». Una relación que se transforma con los años y las oportunidades que llegan en momentos distintos. Ideal para conversar sobre el tiempo y las decisiones.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: On Your Wedding Day. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá On Your Wedding Day sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si On Your Wedding Day termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 435,
    "categoria": "The Classic",
    "icono": "🌧️",
    "tono": "amor",
    "detalle": "Película coreana: «The Classic». Romance entre generaciones, cartas y recuerdos. Una opción clásica si te gustan las historias sentimentales con un toque nostálgico.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: The Classic. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que The Classic nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. The Classic puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 436,
    "categoria": "Little Forest",
    "icono": "🌿",
    "tono": "amor",
    "detalle": "Película coreana: «Little Forest». Una joven vuelve al campo, cocina y recupera su equilibrio. No es un romance convencional: es una película tranquila sobre volver a uno mismo.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Little Forest. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Little Forest y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Little Forest puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 437,
    "categoria": "Past Lives",
    "icono": "🌆",
    "tono": "amor",
    "detalle": "Película: «Past Lives». Dos personas conectadas desde la infancia se reencuentran años después. Habla de los caminos que tomamos y de las vidas que pudieron ser.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Past Lives.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Past Lives."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Past Lives puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 438,
    "categoria": "Flipped",
    "icono": "🍃",
    "tono": "amor",
    "detalle": "Película: «Flipped». Una historia de primer amor contada desde dos perspectivas. Ligera, tierna y perfecta para recordar cómo cambian nuestras impresiones al conocer de verdad a alguien.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Flipped.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Flipped está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Flipped puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 439,
    "categoria": "The Half of It",
    "icono": "✉️",
    "tono": "amor",
    "detalle": "Película: «The Half of It». Amistad, identidad y sentimientos difíciles de ordenar en una historia juvenil inteligente. Una propuesta distinta para salir del romance típico.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que The Half of It merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con The Half of It; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. The Half of It puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 440,
    "categoria": "Palm Springs",
    "icono": "🔁",
    "tono": "amor",
    "detalle": "Película: «Palm Springs». Comedia romántica con bucle temporal, humor absurdo y preguntas sobre elegir a alguien incluso cuando todo parece repetirse.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Palm Springs; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Palm Springs nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Palm Springs puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 441,
    "categoria": "The Big Sick",
    "icono": "💬",
    "tono": "amor",
    "detalle": "Película: «The Big Sick». Comedia dramática basada en una historia real sobre amor, diferencias culturales y familia. Tiene humor y momentos que invitan a conversar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: The Big Sick. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama The Big Sick."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en The Big Sick, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 442,
    "categoria": "Hereditary",
    "icono": "🕯️",
    "tono": "filosofica",
    "detalle": "Terror: «Hereditary». Una película de horror psicológico y tensión familiar, inquietante por su atmósfera y sus silencios. Recomendación para verla si ambos disfrutan el terror fuerte.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Hereditary. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Hereditary."
    ],
    "buenasNoches": "Que descanses. Ojalá Hereditary te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 443,
    "categoria": "Get Out",
    "icono": "🚪",
    "tono": "filosofica",
    "detalle": "Terror y suspenso: «Get Out». Una historia que combina horror, sátira social y tensión creciente. Después podemos hablar de las pistas que aparecen mucho antes de que todo encaje.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Get Out. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Get Out termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Get Out puede seguir esperándonos mañana."
  },
  {
    "dia": 444,
    "categoria": "The Witch",
    "icono": "🌲",
    "tono": "filosofica",
    "detalle": "Terror: «The Witch». Folclore, aislamiento y una atmósfera opresiva en una comunidad del siglo XVII. Es lenta y visual; ideal si prefieres el miedo que se construye poco a poco.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: The Witch es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que The Witch nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. The Witch puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 445,
    "categoria": "Talk to Me",
    "icono": "🖐️",
    "tono": "filosofica",
    "detalle": "Terror: «Talk to Me». Un grupo de jóvenes descubre una forma peligrosa de contactar con espíritus. Tiene ritmo, sustos y una reflexión sobre el duelo y la presión social.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Talk to Me.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Talk to Me nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Talk to Me, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 446,
    "categoria": "The Babadook",
    "icono": "📕",
    "tono": "filosofica",
    "detalle": "Terror psicológico: «The Babadook». Una presencia inquietante se mezcla con el cansancio y el duelo de una madre. Más que sustos, propone una lectura emocional del miedo.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de The Babadook y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con The Babadook; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. The Babadook puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 447,
    "categoria": "The Others",
    "icono": "🏚️",
    "tono": "filosofica",
    "detalle": "Suspenso sobrenatural: «The Others». Una casa aislada, reglas extrañas y una atmósfera que sostiene el misterio. Mejor verla sin buscar explicaciones antes.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a The Others. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar The Others, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. The Others puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 448,
    "categoria": "Train to Busan",
    "icono": "🚆",
    "tono": "filosofica",
    "detalle": "Terror coreano: «Train to Busan». Un viaje en tren se convierte en una carrera por sobrevivir. Combina tensión, acción y decisiones humanas bajo presión.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo Train to Busan.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar Train to Busan a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. Train to Busan puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 449,
    "categoria": "The Wailing",
    "icono": "🌧️",
    "tono": "filosofica",
    "detalle": "Terror coreano: «The Wailing». Misterio rural, superstición y horror que se vuelve cada vez más desconcertante. Es larga y densa; para una noche de terror con teorías al final.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para The Wailing.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como The Wailing."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. The Wailing puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 450,
    "categoria": "The Invisible Man",
    "icono": "👁️",
    "tono": "filosofica",
    "detalle": "Suspenso: «The Invisible Man» (2020). Una mujer intenta demostrar que alguien la acecha aunque nadie pueda verlo. Tensión sostenida y una conversación posible sobre control y abuso.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: The Invisible Man.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si The Invisible Man nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. The Invisible Man puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 451,
    "categoria": "The Black Phone",
    "icono": "☎️",
    "tono": "filosofica",
    "detalle": "Terror: «The Black Phone». Un niño recibe llamadas misteriosas desde un teléfono desconectado. Tiene suspense, elementos sobrenaturales y una atmósfera oscura.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con The Black Phone.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser The Black Phone; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. The Black Phone puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 452,
    "categoria": "It Follows",
    "icono": "🚶",
    "tono": "filosofica",
    "detalle": "Terror: «It Follows». Una amenaza persistente convierte cualquier paseo en una escena de tensión. Su propuesta visual y su música merecen atención.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: It Follows. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a It Follows, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. It Follows puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 453,
    "categoria": "A Tale of Two Sisters",
    "icono": "🪞",
    "tono": "filosofica",
    "detalle": "Terror coreano: «A Tale of Two Sisters». Drama familiar y horror psicológico con una narración llena de detalles. Conviene verla sin spoilers y conversar sobre lo que cada uno interpretó.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo A Tale of Two Sisters para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que A Tale of Two Sisters nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. A Tale of Two Sisters puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 454,
    "categoria": "Gonjiam: Haunted Asylum",
    "icono": "🏥",
    "tono": "filosofica",
    "detalle": "Terror coreano: «Gonjiam: Haunted Asylum». Un grupo transmite una exploración paranormal en un hospital abandonado. Ideal si te gusta el estilo de metraje encontrado.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Gonjiam: Haunted Asylum. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Gonjiam: Haunted Asylum sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Gonjiam: Haunted Asylum termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 455,
    "categoria": "The Night House",
    "icono": "🌑",
    "tono": "filosofica",
    "detalle": "Terror psicológico: «The Night House». Una viuda empieza a descubrir secretos inquietantes en la casa que compartía con su esposo. Una historia de duelo, arquitectura y misterio.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: The Night House. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que The Night House nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. The Night House puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 456,
    "categoria": "The Farewell",
    "icono": "🍵",
    "tono": "amor",
    "detalle": "Drama: «The Farewell». Una familia se reúne alrededor de una noticia difícil y de una decisión compleja. Una película delicada sobre afecto, cultura y las formas distintas de cuidar.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con The Farewell. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por The Farewell y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. The Farewell puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 457,
    "categoria": "Aftersun",
    "icono": "📹",
    "tono": "filosofica",
    "detalle": "Drama: «Aftersun». Unas vacaciones familiares vistas desde la memoria adulta. Es sutil y emocional; después pueden hablar de lo que una fotografía no alcanza a contar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Aftersun.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Aftersun."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Aftersun puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 458,
    "categoria": "The Father",
    "icono": "🪑",
    "tono": "filosofica",
    "detalle": "Drama: «The Father». Una película que juega con la percepción y acompaña a un hombre y a su hija frente a cambios difíciles. Intensa, brillante y para verla con atención.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es The Father.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso The Father está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. The Father puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 459,
    "categoria": "Room",
    "icono": "🧸",
    "tono": "filosofica",
    "detalle": "Drama: «Room». Una madre y su hijo intentan reconstruir el mundo después de una experiencia traumática. Una historia dura, pero también sobre resiliencia y vínculos.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que Room merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con Room; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. Room puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 460,
    "categoria": "Manchester by the Sea",
    "icono": "🌊",
    "tono": "filosofica",
    "detalle": "Drama: «Manchester by the Sea». Una historia sobre duelo y responsabilidades que no ofrece respuestas fáciles. Para una noche en que apetezca cine profundo.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Manchester by the Sea; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Manchester by the Sea nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Manchester by the Sea puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 461,
    "categoria": "The Whale",
    "icono": "🐋",
    "tono": "filosofica",
    "detalle": "Drama: «The Whale». Un profesor intenta acercarse a su hija mientras enfrenta decisiones y heridas del pasado. Una obra intensa sobre culpa, compasión y reconciliación.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: The Whale. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama The Whale."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en The Whale, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 462,
    "categoria": "Minari",
    "icono": "🌱",
    "tono": "amor",
    "detalle": "Drama: «Minari». Una familia busca construir una vida nueva en el campo. Habla de pertenencia, esfuerzo y de cómo un hogar puede crecer de formas inesperadas.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Minari. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Minari."
    ],
    "buenasNoches": "Que descanses. Ojalá Minari te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 463,
    "categoria": "The Pursuit of Happyness",
    "icono": "🌤️",
    "tono": "amor",
    "detalle": "Drama: «The Pursuit of Happyness». Una historia de perseverancia y vínculo entre padre e hijo. Para recordar que avanzar también puede ser un paso pequeño en un día complicado.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a The Pursuit of Happyness. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá The Pursuit of Happyness termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. The Pursuit of Happyness puede seguir esperándonos mañana."
  },
  {
    "dia": 464,
    "categoria": "The Truman Show",
    "icono": "📡",
    "tono": "filosofica",
    "detalle": "Película: «The Truman Show». Una vida aparentemente perfecta empieza a revelar sus límites. Después conversemos sobre privacidad, libertad y el valor de elegir nuestro propio camino.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: The Truman Show es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que The Truman Show nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. The Truman Show puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 465,
    "categoria": "Arrival",
    "icono": "🛸",
    "tono": "filosofica",
    "detalle": "Ciencia ficción: «Arrival». Una lingüista intenta comunicarse con visitantes extraterrestres. Ciencia, lenguaje y emoción se encuentran en una historia que gana mucho al comentarla.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Arrival.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Arrival nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Arrival, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 466,
    "categoria": "Ex Machina",
    "icono": "🤖",
    "tono": "filosofica",
    "detalle": "Ciencia ficción: «Ex Machina». Un experimento con inteligencia artificial se convierte en un juego de percepción y poder. Una buena excusa para hablar de conciencia y confianza.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Ex Machina y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Ex Machina; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Ex Machina puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 467,
    "categoria": "The Grand Budapest Hotel",
    "icono": "🎨",
    "tono": "amor",
    "detalle": "Comedia: «The Grand Budapest Hotel». Humor visual, colores y personajes excéntricos en una aventura elegante. Fíjate en los detalles del encuadre y el ritmo.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a The Grand Budapest Hotel. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar The Grand Budapest Hotel, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. The Grand Budapest Hotel puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 468,
    "categoria": "The Nice Guys",
    "icono": "🕵️",
    "tono": "filosofica",
    "detalle": "Comedia y misterio: «The Nice Guys». Una pareja improbable investiga un caso en Los Ángeles de los años setenta. Para reírse y seguir pistas a la vez.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo The Nice Guys.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar The Nice Guys a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. The Nice Guys puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 469,
    "categoria": "Jojo Rabbit",
    "icono": "🐇",
    "tono": "filosofica",
    "detalle": "Comedia dramática: «Jojo Rabbit». Una sátira sobre propaganda, amistad y empatía vista desde la infancia. Mezcla humor incómodo con momentos conmovedores.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Jojo Rabbit.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Jojo Rabbit."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Jojo Rabbit puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 470,
    "categoria": "The Holdovers",
    "icono": "❄️",
    "tono": "amor",
    "detalle": "Drama y comedia: «The Holdovers». Un profesor, un estudiante y una cocinera pasan unas fiestas lejos de casa. Una película cálida sobre personas que se encuentran en un momento inesperado.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: The Holdovers.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si The Holdovers nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. The Holdovers puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 471,
    "categoria": "The Secret Life of Walter Mitty",
    "icono": "🏔️",
    "tono": "amor",
    "detalle": "Aventura: «The Secret Life of Walter Mitty». Un hombre sale de su rutina y descubre el mundo al perseguir una fotografía. Hoy elige una aventura pequeña que puedas hacer en tu propia ciudad.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con The Secret Life of Walter Mitty.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser The Secret Life of Walter Mitty; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. The Secret Life of Walter Mitty puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 472,
    "categoria": "Knives Out",
    "icono": "🔎",
    "tono": "filosofica",
    "detalle": "Misterio: «Knives Out». Una reunión familiar, una muerte y un detective que observa lo que otros pasan por alto. Cada uno elige a su sospechoso antes del desenlace.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Knives Out. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Knives Out, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Knives Out puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 473,
    "categoria": "The Queen's Gambit",
    "icono": "♟️",
    "tono": "filosofica",
    "detalle": "Miniserie: «The Queen's Gambit». Ajedrez, talento, disciplina y soledad en una historia visualmente cuidada. Si te interesa, podemos aprender una apertura sencilla y jugar una partida.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo The Queen's Gambit para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que The Queen's Gambit nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. The Queen's Gambit puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 474,
    "categoria": "Severance",
    "icono": "🧩",
    "tono": "filosofica",
    "detalle": "Serie: «Severance». Un trabajo divide los recuerdos personales y laborales de sus empleados. Misterio y ciencia ficción para hablar de identidad, límites y equilibrio.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Severance. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Severance sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Severance termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 475,
    "categoria": "Dark",
    "icono": "🕳️",
    "tono": "filosofica",
    "detalle": "Serie: «Dark». Un misterio alemán sobre familias, secretos y viajes temporales. Recomendada para verla con atención y anotar nombres; después compararemos teorías.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: Dark. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que Dark nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. Dark puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 476,
    "categoria": "Fleabag",
    "icono": "🦊",
    "tono": "filosofica",
    "detalle": "Serie: «Fleabag». Comedia dramática británica con humor afilado y una protagonista compleja. Episodios breves que alternan risa, incomodidad y vulnerabilidad.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Fleabag. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Fleabag y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Fleabag puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 477,
    "categoria": "The Bear",
    "icono": "🍽️",
    "tono": "filosofica",
    "detalle": "Serie: «The Bear». Cocina profesional, duelo, presión y vínculos familiares. Su ritmo es intenso; observa cómo los personajes intentan trabajar juntos sin dejar de ser humanos.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto The Bear.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a The Bear."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. The Bear puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 478,
    "categoria": "Anne with an E",
    "icono": "🌼",
    "tono": "amor",
    "detalle": "Serie: «Anne with an E». Una niña imaginativa encuentra un hogar y una comunidad que la transforma. Una historia luminosa sobre amistad, pertenencia y creatividad.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Anne with an E.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Anne with an E está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Anne with an E puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 479,
    "categoria": "The Good Place",
    "icono": "🌈",
    "tono": "filosofica",
    "detalle": "Serie: «The Good Place». Comedia fantástica que usa preguntas éticas para hablar de amistad y de cómo podemos mejorar. Divertida y sorprendentemente filosófica.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que The Good Place merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con The Good Place; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. The Good Place puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 480,
    "categoria": "Black Mirror",
    "icono": "📱",
    "tono": "filosofica",
    "detalle": "Serie antológica: «Black Mirror». Cada episodio imagina una relación distinta entre tecnología y sociedad. Elijan uno y debatan qué parte parece más cercana a la realidad.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Black Mirror; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Black Mirror nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Black Mirror puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 481,
    "categoria": "Chernobyl",
    "icono": "☢️",
    "tono": "filosofica",
    "detalle": "Miniserie: «Chernobyl». Drama histórico sobre una catástrofe, la responsabilidad y el costo de ocultar la verdad. Es intensa y conviene verla con tiempo para conversar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: Chernobyl. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama Chernobyl."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en Chernobyl, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 482,
    "categoria": "Sherlock",
    "icono": "🔬",
    "tono": "filosofica",
    "detalle": "Serie: «Sherlock». Misterios, observación y deducción en una versión moderna del detective. El reto es intentar descubrir una pista antes de que la expliquen.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Sherlock. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Sherlock."
    ],
    "buenasNoches": "Que descanses. Ojalá Sherlock te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 483,
    "categoria": "The Last of Us",
    "icono": "🍄",
    "tono": "filosofica",
    "detalle": "Serie: «The Last of Us». Supervivencia y vínculos en un mundo devastado. Más allá del peligro, la historia pregunta qué estamos dispuestos a hacer por alguien.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a The Last of Us. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá The Last of Us termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. The Last of Us puede seguir esperándonos mañana."
  },
  {
    "dia": 484,
    "categoria": "Arcane",
    "icono": "⚙️",
    "tono": "filosofica",
    "detalle": "Animación: «Arcane». Dos hermanas, ciudades enfrentadas y decisiones que cambian destinos. Su animación y música merecen una segunda mirada.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: Arcane es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que Arcane nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. Arcane puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 485,
    "categoria": "Blue Eye Samurai",
    "icono": "⚔️",
    "tono": "filosofica",
    "detalle": "Animación: «Blue Eye Samurai». Una historia de venganza, identidad y determinación con una puesta en escena impresionante. Para conversar sobre honor y contradicciones.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Blue Eye Samurai.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Blue Eye Samurai nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Blue Eye Samurai, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 486,
    "categoria": "Violet Evergarden",
    "icono": "✉️",
    "tono": "amor",
    "detalle": "Anime: «Violet Evergarden». Una joven aprende a comprender las emociones escribiendo cartas. Visualmente precioso y muy emotivo; cada episodio puede dejar una pregunta distinta.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Violet Evergarden y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Violet Evergarden; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Violet Evergarden puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 487,
    "categoria": "A Silent Voice",
    "icono": "🫧",
    "tono": "filosofica",
    "detalle": "Anime: «A Silent Voice». Una historia sobre culpa, acoso, reparación y la dificultad de volver a acercarse. Es sensible y merece verse con atención.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a A Silent Voice. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar A Silent Voice, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. A Silent Voice puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 488,
    "categoria": "Wolf Children",
    "icono": "🐺",
    "tono": "amor",
    "detalle": "Película de animación: «Wolf Children». Una madre cría a sus hijos entre dos mundos. Una historia hermosa sobre cuidado, crecimiento y dejar que otros elijan quiénes serán.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo Wolf Children.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar Wolf Children a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. Wolf Children puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 489,
    "categoria": "Frieren: Beyond Journey's End",
    "icono": "🌙",
    "tono": "filosofica",
    "detalle": "Anime: «Frieren: Beyond Journey's End». Una elfa comprende el valor del tiempo y de los vínculos después de una aventura. Una fantasía tranquila que invita a mirar distinto los recuerdos.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Frieren: Beyond Journey's End.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Frieren: Beyond Journey's End."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Frieren: Beyond Journey's End puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 490,
    "categoria": "The Garden of Words",
    "icono": "🌧️",
    "tono": "amor",
    "detalle": "Anime: «The Garden of Words». Una película breve sobre encuentros, lluvia y soledad. Su animación es delicada; ideal para una tarde tranquila.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: The Garden of Words.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si The Garden of Words nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. The Garden of Words puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 491,
    "categoria": "My Octopus Teacher",
    "icono": "🐙",
    "tono": "filosofica",
    "detalle": "Documental: «My Octopus Teacher». Una relación inesperada con un pulpo abre preguntas sobre observación, naturaleza y conexión. Después elijan un animal que les gustaría conocer mejor.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con My Octopus Teacher.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser My Octopus Teacher; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. My Octopus Teacher puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 492,
    "categoria": "13th",
    "icono": "🎥",
    "tono": "filosofica",
    "detalle": "Documental: «13th», de Ava DuVernay. Examina la historia de la encarcelación masiva en Estados Unidos. Una propuesta para aprender, contrastar fuentes y conversar con pensamiento crítico.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: 13th. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a 13th, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. 13th puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 493,
    "categoria": "Free Solo",
    "icono": "🧗",
    "tono": "filosofica",
    "detalle": "Documental: «Free Solo». Sigue a un escalador que se prepara para un desafío extraordinario. Más que la hazaña, observa la preparación, el riesgo y las decisiones personales.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo Free Solo para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que Free Solo nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. Free Solo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 494,
    "categoria": "Jiro Dreams of Sushi",
    "icono": "🍣",
    "tono": "filosofica",
    "detalle": "Documental: «Jiro Dreams of Sushi». Una mirada a la práctica, la paciencia y la búsqueda de excelencia. ¿Qué actividad te gustaría dominar con esa dedicación?",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Jiro Dreams of Sushi. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Jiro Dreams of Sushi sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Jiro Dreams of Sushi termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 495,
    "categoria": "Abstract: The Art of Design",
    "icono": "🖌️",
    "tono": "filosofica",
    "detalle": "Serie documental: «Abstract: The Art of Design». Cada episodio se acerca al proceso creativo de un diseñador. Elijan una disciplina y cuenten qué parte del proceso les sorprendió.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: Abstract: The Art of Design. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que Abstract: The Art of Design nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. Abstract: The Art of Design puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 496,
    "categoria": "Nuestro pequeño club de lectura",
    "icono": "📚",
    "tono": "amor",
    "detalle": "Hoy cada uno elige un libro que ya tenga cerca y lee diez páginas. Después comparte una frase propia sobre lo que le provocó, sin necesidad de resumir el capítulo.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Nuestro pequeño club de lectura. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Nuestro pequeño club de lectura y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Nuestro pequeño club de lectura puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 497,
    "categoria": "Un personaje que nos cae mal",
    "icono": "🎭",
    "tono": "filosofica",
    "detalle": "Elijan un personaje de una película o serie que les desagrade. Intenten explicar qué lo mueve antes de juzgarlo; comprender no significa justificar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Un personaje que nos cae mal.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Un personaje que nos cae mal."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Un personaje que nos cae mal puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 498,
    "categoria": "El final alternativo",
    "icono": "✍️",
    "tono": "amor",
    "detalle": "Inventen un final alternativo para una historia que ambos conozcan. Puede ser más feliz, más extraño o más realista; lo importante es defenderlo con argumentos.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es El final alternativo.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso El final alternativo está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. El final alternativo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 499,
    "categoria": "El soundtrack de una escena",
    "icono": "🎼",
    "tono": "amor",
    "detalle": "Elijan una escena sin música y propongan qué canción le pondrían. Expliquen cómo cambiaría la emoción si el ritmo fuera alegre, oscuro o melancólico.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que El soundtrack de una escena merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con El soundtrack de una escena; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. El soundtrack de una escena puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 500,
    "categoria": "Cine en blanco y negro",
    "icono": "🎞️",
    "tono": "filosofica",
    "detalle": "Busquen una película clásica en blanco y negro que ninguno haya visto. Fíjense en la iluminación, los gestos y cómo cuenta sin depender del color.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Cine en blanco y negro; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Cine en blanco y negro nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Cine en blanco y negro puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 501,
    "categoria": "La fotografía de una película",
    "icono": "📷",
    "tono": "filosofica",
    "detalle": "Elijan tres fotogramas de una película que les guste y describan qué cuentan sin diálogo. Hoy miramos el cine como una colección de imágenes pensadas.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: La fotografía de una película. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama La fotografía de una película."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en La fotografía de una película, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 502,
    "categoria": "El libro que regalaríamos",
    "icono": "🎁",
    "tono": "amor",
    "detalle": "Cada uno recomienda un libro que regalaría al otro y explica por qué cree que podría gustarle. No importa si ya lo leyó: la razón del regalo también cuenta.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: El libro que regalaríamos. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: El libro que regalaríamos."
    ],
    "buenasNoches": "Que descanses. Ojalá El libro que regalaríamos te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 503,
    "categoria": "Una librería para perdernos",
    "icono": "🏬",
    "tono": "amor",
    "detalle": "Si pueden, visiten una librería o exploren un catálogo en línea. Cada uno elige una portada por intuición y luego descubre de qué trata el libro.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Una librería para perdernos. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Una librería para perdernos termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Una librería para perdernos puede seguir esperándonos mañana."
  },
  {
    "dia": 504,
    "categoria": "Poesía de otra época",
    "icono": "🪶",
    "tono": "filosofica",
    "detalle": "Busquen un poema de una autora o autor de otra época y léanlo en voz alta. Después cuenten qué imagen permanece, aunque algunas palabras sean antiguas.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: Poesía de otra época es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que Poesía de otra época nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. Poesía de otra época puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 505,
    "categoria": "Cómic y novela gráfica",
    "icono": "💥",
    "tono": "amor",
    "detalle": "Exploren una novela gráfica distinta a las que conocen. Comparen cómo una viñeta puede expresar algo que necesitaría varios párrafos en una novela.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Cómic y novela gráfica.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Cómic y novela gráfica nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Cómic y novela gráfica, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 506,
    "categoria": "Un cuento de terror",
    "icono": "🕸️",
    "tono": "filosofica",
    "detalle": "Lean un cuento breve de terror con la luz encendida y el sonido apagado. Después inventen qué detalle cotidiano podría convertirse en el elemento más inquietante.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Un cuento de terror y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Un cuento de terror; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Un cuento de terror puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 507,
    "categoria": "La ciencia detrás del miedo",
    "icono": "🧠",
    "tono": "filosofica",
    "detalle": "Busquen una explicación sencilla sobre por qué sentimos miedo y qué hace el cuerpo ante una amenaza. Compartan qué recurso de las películas les asusta más: sonido, espera o sorpresa.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a La ciencia detrás del miedo. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar La ciencia detrás del miedo, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. La ciencia detrás del miedo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 508,
    "categoria": "La casa encantada imaginaria",
    "icono": "🏚️",
    "tono": "amor",
    "detalle": "Diseñen una casa encantada con cinco habitaciones, cada una con una regla extraña. Gana la idea que dé más miedo sin mostrar ningún monstruo.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo La casa encantada imaginaria.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar La casa encantada imaginaria a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. La casa encantada imaginaria puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 509,
    "categoria": "Un thriller sin spoilers",
    "icono": "🧩",
    "tono": "filosofica",
    "detalle": "Elijan un thriller que ninguno conozca y acuerden no buscar reseñas con spoilers. Al terminar, cada uno cuenta qué pista le pareció más justa.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Un thriller sin spoilers.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Un thriller sin spoilers."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Un thriller sin spoilers puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 510,
    "categoria": "El monstruo que no vemos",
    "icono": "👤",
    "tono": "filosofica",
    "detalle": "Piensen en una película donde el miedo nace de lo que no se muestra. ¿Qué resulta más inquietante: conocer al monstruo o imaginarlo?",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: El monstruo que no vemos.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si El monstruo que no vemos nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. El monstruo que no vemos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 511,
    "categoria": "Comedia para un mal día",
    "icono": "😂",
    "tono": "amor",
    "detalle": "Guarden una comedia para una tarde pesada. La idea de hoy es elegir algo que les haga reír sin tener que estar pendientes de entender cada detalle.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con Comedia para un mal día.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser Comedia para un mal día; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. Comedia para un mal día puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 512,
    "categoria": "Un musical inesperado",
    "icono": "🎤",
    "tono": "amor",
    "detalle": "Elijan un musical que normalmente no verían. Escuchen cómo las canciones cuentan lo que los personajes no pueden decir en una conversación normal.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Un musical inesperado. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Un musical inesperado, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Un musical inesperado puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 513,
    "categoria": "Cine de viajes",
    "icono": "🧳",
    "tono": "amor",
    "detalle": "Busquen una película ambientada en un país que les gustaría conocer. Anoten un lugar, una comida y una costumbre que les despertó curiosidad.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo Cine de viajes para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que Cine de viajes nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. Cine de viajes puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 514,
    "categoria": "Una historia basada en hechos reales",
    "icono": "📰",
    "tono": "filosofica",
    "detalle": "Elijan una película basada en hechos reales y después consulten qué partes fueron dramatizadas. Comparen la emoción del cine con la complejidad de la historia.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Una historia basada en hechos reales. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Una historia basada en hechos reales sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Una historia basada en hechos reales termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 515,
    "categoria": "El arte de la animación",
    "icono": "🧸",
    "tono": "amor",
    "detalle": "Observen una escena animada y descubran qué técnica o estilo visual se utilizó. La animación también puede hablar de temas adultos con una libertad especial.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: El arte de la animación. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que El arte de la animación nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. El arte de la animación puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 516,
    "categoria": "Un videojuego narrativo",
    "icono": "🎮",
    "tono": "filosofica",
    "detalle": "Prueben o vean una historia de videojuego centrada en decisiones. Conversen sobre si una elección virtual puede revelar algo de nuestros valores.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Un videojuego narrativo. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Un videojuego narrativo y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Un videojuego narrativo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 517,
    "categoria": "Un juego cooperativo",
    "icono": "🕹️",
    "tono": "amor",
    "detalle": "Elijan un juego cooperativo en el que tengan que resolver algo juntos. No compitan: el objetivo es descubrir cómo se organizan cuando aparece un reto.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Un juego cooperativo.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Un juego cooperativo."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Un juego cooperativo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 518,
    "categoria": "Ajedrez para principiantes",
    "icono": "♟️",
    "tono": "filosofica",
    "detalle": "Aprendan el movimiento de una pieza de ajedrez y jueguen una partida corta. No importa quién gane; intenten explicar qué plan estaban imaginando.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Ajedrez para principiantes.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Ajedrez para principiantes está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Ajedrez para principiantes puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 519,
    "categoria": "Rompecabezas de mil piezas",
    "icono": "🧩",
    "tono": "amor",
    "detalle": "Empiecen un rompecabezas físico o digital. Cada uno busca una zona diferente y luego intercambian; a veces la paciencia también es un plan compartido.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que Rompecabezas de mil piezas merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con Rompecabezas de mil piezas; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. Rompecabezas de mil piezas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 520,
    "categoria": "La exposición virtual",
    "icono": "🖼️",
    "tono": "filosofica",
    "detalle": "Visiten una exposición virtual de un museo y elijan una obra que les gustaría ver en persona. Describan qué detalle observarían primero.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a La exposición virtual; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que La exposición virtual nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. La exposición virtual puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 521,
    "categoria": "Un museo de ciencia",
    "icono": "🔭",
    "tono": "filosofica",
    "detalle": "Exploren una sala virtual o una colección de ciencia. Elijan un invento que cambió la vida cotidiana y expliquen qué problema resolvió.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: Un museo de ciencia. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama Un museo de ciencia."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en Un museo de ciencia, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 522,
    "categoria": "Arquitectura que cuenta historias",
    "icono": "🏛️",
    "tono": "filosofica",
    "detalle": "Busquen un edificio cuya arquitectura les llame la atención. Observen materiales, formas y luz; imaginen qué historia cuenta sin necesidad de palabras.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Arquitectura que cuenta historias. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Arquitectura que cuenta historias."
    ],
    "buenasNoches": "Que descanses. Ojalá Arquitectura que cuenta historias te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 523,
    "categoria": "Fotografía callejera",
    "icono": "🚶",
    "tono": "amor",
    "detalle": "Hagan una caminata fotográfica y capturen tres detalles: una textura, una sombra y un color. Eviten fotografiar a desconocidos de cerca sin su permiso.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Fotografía callejera. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Fotografía callejera termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Fotografía callejera puede seguir esperándonos mañana."
  },
  {
    "dia": 524,
    "categoria": "Dibujo a cuatro manos",
    "icono": "✏️",
    "tono": "amor",
    "detalle": "Empiecen un dibujo y cambien de turno cada minuto. No borren lo que hizo la otra persona; descubran qué puede salir de construir sobre una idea inesperada.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: Dibujo a cuatro manos es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que Dibujo a cuatro manos nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. Dibujo a cuatro manos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 525,
    "categoria": "Acuarela sin boceto",
    "icono": "🎨",
    "tono": "amor",
    "detalle": "Pinten una pequeña acuarela sin dibujar primero. Elijan dos colores y dejen que el agua haga parte del trabajo; no se busca perfección, sino experimentar.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Acuarela sin boceto.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Acuarela sin boceto nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Acuarela sin boceto, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 526,
    "categoria": "Collage de una emoción",
    "icono": "✂️",
    "tono": "filosofica",
    "detalle": "Recorten imágenes o usen fotos digitales para crear un collage que represente una emoción. Después expliquen por qué eligieron cada textura y color.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Collage de una emoción y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Collage de una emoción; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Collage de una emoción puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 527,
    "categoria": "Cerámica imaginaria",
    "icono": "🏺",
    "tono": "amor",
    "detalle": "Diseñen en papel una taza, un plato o una pequeña figura de cerámica. Pónganle nombre y decidan qué historia tendría si fuera una pieza de museo.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a Cerámica imaginaria. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar Cerámica imaginaria, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. Cerámica imaginaria puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 528,
    "categoria": "Origami modular",
    "icono": "🦢",
    "tono": "amor",
    "detalle": "Prueben una figura de origami modular con varias piezas de papel. Si se complica, hagan una versión sencilla y celebren el proceso, no la simetría.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo Origami modular.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar Origami modular a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. Origami modular puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 529,
    "categoria": "Un jardín en miniatura",
    "icono": "🪴",
    "tono": "amor",
    "detalle": "Diseñen un pequeño jardín en una maceta o en un dibujo. Elijan una planta resistente y averigüen qué luz y cuidados necesita antes de sembrarla.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Un jardín en miniatura.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Un jardín en miniatura."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Un jardín en miniatura puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 530,
    "categoria": "Herbario de hojas caídas",
    "icono": "🍁",
    "tono": "filosofica",
    "detalle": "Recojan solo hojas caídas y creen un pequeño herbario con fecha y lugar. No arranquen plantas; observen cómo cambia cada hoja al secarse.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: Herbario de hojas caídas.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si Herbario de hojas caídas nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. Herbario de hojas caídas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 531,
    "categoria": "El cielo de invierno",
    "icono": "🌌",
    "tono": "filosofica",
    "detalle": "Busquen una constelación visible desde su ubicación y aprendan a reconocerla. Si el cielo está nublado, usen un mapa estelar y guarden una curiosidad.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con El cielo de invierno.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser El cielo de invierno; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. El cielo de invierno puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 532,
    "categoria": "Una noche de planetas",
    "icono": "🪐",
    "tono": "filosofica",
    "detalle": "Elijan un planeta y descubran tres datos: composición, temperatura y una misión espacial que lo haya estudiado. Después imaginen cómo sería visitarlo.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Una noche de planetas. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Una noche de planetas, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Una noche de planetas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 533,
    "categoria": "La vida de las abejas",
    "icono": "🐝",
    "tono": "filosofica",
    "detalle": "Aprendan cómo se comunican las abejas y por qué son importantes para los ecosistemas. Elijan una acción cotidiana que ayude a los polinizadores.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo La vida de las abejas para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que La vida de las abejas nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. La vida de las abejas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 534,
    "categoria": "Un océano por descubrir",
    "icono": "🐠",
    "tono": "filosofica",
    "detalle": "Exploren un arrecife o ecosistema marino mediante fotografías o un documental. Anoten una especie que no conocían y una amenaza que enfrenta.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Un océano por descubrir. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Un océano por descubrir sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Un océano por descubrir termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 535,
    "categoria": "El bosque después de la lluvia",
    "icono": "🌳",
    "tono": "amor",
    "detalle": "Si pueden, caminen por un parque después de llover. Observen olores, sonidos y cambios en las hojas; si no, hagan una lista sensorial desde la ventana.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: El bosque después de la lluvia. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que El bosque después de la lluvia nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. El bosque después de la lluvia puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 536,
    "categoria": "Cocina de otro país",
    "icono": "🥢",
    "tono": "amor",
    "detalle": "Elijan una receta sencilla de otro país y lean sobre su origen. Cocínenla o adapten los ingredientes disponibles; la conversación también forma parte del plato.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Cocina de otro país. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Cocina de otro país y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Cocina de otro país puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 537,
    "categoria": "Pan hecho en casa",
    "icono": "🍞",
    "tono": "amor",
    "detalle": "Prueben una receta básica de pan o preparen una versión rápida. Midan, amasen y esperen juntos; la paciencia es uno de los ingredientes.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Pan hecho en casa.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Pan hecho en casa."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Pan hecho en casa puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 538,
    "categoria": "Pasta de domingo",
    "icono": "🍝",
    "tono": "amor",
    "detalle": "Inventen una salsa para pasta con tres ingredientes principales. Pónganle un nombre y anoten la versión para poder repetirla si queda deliciosa.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Pasta de domingo.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Pasta de domingo está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Pasta de domingo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 539,
    "categoria": "Desayuno de otro continente",
    "icono": "🥐",
    "tono": "amor",
    "detalle": "Elijan un desayuno típico de otro lugar y preparen una versión casera. Descubran qué costumbres acompañan esa primera comida del día.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que Desayuno de otro continente merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con Desayuno de otro continente; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. Desayuno de otro continente puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 540,
    "categoria": "Cata de chocolate",
    "icono": "🍫",
    "tono": "amor",
    "detalle": "Prueben pequeños trozos de chocolates con distintos porcentajes de cacao. Describan aroma, textura y sabor sin mirar primero el empaque.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Cata de chocolate; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Cata de chocolate nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Cata de chocolate puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 541,
    "categoria": "Té para cada estado de ánimo",
    "icono": "🍵",
    "tono": "amor",
    "detalle": "Preparen dos infusiones distintas y describan cuál encaja mejor con el día. Revisen ingredientes y preferencias antes de elegir; no hay una mezcla universal.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: Té para cada estado de ánimo. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama Té para cada estado de ánimo."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en Té para cada estado de ánimo, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 542,
    "categoria": "Un menú de película",
    "icono": "🍿",
    "tono": "amor",
    "detalle": "Elijan una película y preparen una merienda inspirada en su mundo. Puede ser algo sencillo: el detalle está en unir sabor e historia.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Un menú de película. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Un menú de película."
    ],
    "buenasNoches": "Que descanses. Ojalá Un menú de película te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 543,
    "categoria": "La receta heredada",
    "icono": "🥣",
    "tono": "amor",
    "detalle": "Pregunten en la familia por una receta que tenga una historia detrás. Anoten quién la preparaba y qué recuerdo acompaña ese plato.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a La receta heredada. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá La receta heredada termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. La receta heredada puede seguir esperándonos mañana."
  },
  {
    "dia": 544,
    "categoria": "Un mercado de colores",
    "icono": "🥭",
    "tono": "amor",
    "detalle": "Visiten un mercado o recorran una sección de frutas. Elijan una fruta que nunca hayan probado y averigüen cómo se prepara.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: Un mercado de colores es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que Un mercado de colores nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. Un mercado de colores puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 545,
    "categoria": "Un picnic bajo techo",
    "icono": "🧺",
    "tono": "amor",
    "detalle": "Extiendan una manta en la sala, preparen algo sencillo y hagan un picnic sin salir. Cada uno lleva un detalle sorpresa que ya tenga en casa.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es Un picnic bajo techo.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy Un picnic bajo techo nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos Un picnic bajo techo, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 546,
    "categoria": "La ciudad en una postal",
    "icono": "🏙️",
    "tono": "amor",
    "detalle": "Elijan un rincón de su ciudad y descríbanlo como si escribieran una postal para alguien que nunca ha estado allí. Incluyan un sonido y un olor.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de La ciudad en una postal y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con La ciudad en una postal; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. La ciudad en una postal puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 547,
    "categoria": "Un barrio desconocido",
    "icono": "🗺️",
    "tono": "amor",
    "detalle": "Exploren un barrio nuevo de día y con una ruta segura. Elijan una fachada, una cafetería o un parque que merezca volver a visitar.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a Un barrio desconocido. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar Un barrio desconocido, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. Un barrio desconocido puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 548,
    "categoria": "Un viaje en tren imaginario",
    "icono": "🚉",
    "tono": "amor",
    "detalle": "Elijan una ruta ferroviaria del mundo y planeen un viaje ficticio: parada favorita, paisaje y comida. No hace falta reservar nada para viajar con la imaginación.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo Un viaje en tren imaginario.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar Un viaje en tren imaginario a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. Un viaje en tren imaginario puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 549,
    "categoria": "Una isla en el mapa",
    "icono": "🏝️",
    "tono": "amor",
    "detalle": "Cada uno elige una isla que le gustaría conocer y explica qué busca allí: naturaleza, historia, comida o descanso. Comparen sus mapas.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Una isla en el mapa.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Una isla en el mapa."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Una isla en el mapa puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 550,
    "categoria": "Una ciudad de noche",
    "icono": "🌃",
    "tono": "filosofica",
    "detalle": "Busquen fotografías nocturnas de una ciudad que no conocen. Observen cómo la luz cambia la arquitectura y qué historias imaginan detrás de las ventanas.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: Una ciudad de noche.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si Una ciudad de noche nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. Una ciudad de noche puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 551,
    "categoria": "Un idioma nuevo",
    "icono": "🗣️",
    "tono": "amor",
    "detalle": "Aprendan cinco expresiones útiles de un idioma que les intrigue. Practiquen pronunciación y elijan cuál suena más bonita.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con Un idioma nuevo.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser Un idioma nuevo; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. Un idioma nuevo puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 552,
    "categoria": "Palabras intraducibles",
    "icono": "📚",
    "tono": "filosofica",
    "detalle": "Descubran tres palabras de otros idiomas que expresen emociones difíciles de traducir. Inventen una palabra propia para algo que ambos hayan sentido.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Palabras intraducibles. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Palabras intraducibles, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Palabras intraducibles puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 553,
    "categoria": "La historia de un invento",
    "icono": "💡",
    "tono": "filosofica",
    "detalle": "Elijan un objeto cotidiano y averigüen quién lo inventó o cómo evolucionó. Algo que parece simple suele esconder muchos intentos.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo La historia de un invento para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que La historia de un invento nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. La historia de un invento puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 554,
    "categoria": "Mujeres que cambiaron la ciencia",
    "icono": "🔬",
    "tono": "filosofica",
    "detalle": "Conozcan la historia de una científica cuyo trabajo no recibiera suficiente reconocimiento en su época. Compartan qué les sorprendió de su trayectoria.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: Mujeres que cambiaron la ciencia. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá Mujeres que cambiaron la ciencia sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si Mujeres que cambiaron la ciencia termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 555,
    "categoria": "Un experimento seguro",
    "icono": "🧪",
    "tono": "amor",
    "detalle": "Hagan un experimento casero sencillo y seguro, como observar cómo se disuelve azúcar en agua a distintas temperaturas. Registren lo que cambia y lo que permanece.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: Un experimento seguro. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que Un experimento seguro nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. Un experimento seguro puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 556,
    "categoria": "La memoria y los recuerdos",
    "icono": "🧠",
    "tono": "filosofica",
    "detalle": "Lean una explicación breve sobre cómo funciona la memoria. Después compartan un recuerdo que ambos vivieron, pero que cada uno cuenta de manera diferente.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con La memoria y los recuerdos. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por La memoria y los recuerdos y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. La memoria y los recuerdos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 557,
    "categoria": "La música de una década",
    "icono": "📼",
    "tono": "amor",
    "detalle": "Elijan una década musical que no conozcan bien y escuchen tres canciones representativas. Comparen instrumentos, producción y letras sin copiar fragmentos.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto La música de una década.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a La música de una década."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. La música de una década puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 558,
    "categoria": "Jazz para escuchar con calma",
    "icono": "🎷",
    "tono": "amor",
    "detalle": "Pongan una pieza de jazz instrumental y sigan un instrumento distinto cada vez que la escuchen. Noten cómo cambia la música al prestar atención a otra voz.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Jazz para escuchar con calma.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Jazz para escuchar con calma está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Jazz para escuchar con calma puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 559,
    "categoria": "Un concierto desde casa",
    "icono": "🎻",
    "tono": "amor",
    "detalle": "Busquen una presentación en vivo de una orquesta o artista que les interese. Apaguen otras pantallas y elijan el momento que más les emocionó.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que Un concierto desde casa merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con Un concierto desde casa; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. Un concierto desde casa puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 560,
    "categoria": "Percusión con objetos cotidianos",
    "icono": "🥁",
    "tono": "amor",
    "detalle": "Inventen un ritmo con vasos, una mesa o palmas, sin usar objetos frágiles. Una persona crea el patrón y la otra responde con una variación.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a Percusión con objetos cotidianos; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que Percusión con objetos cotidianos nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. Percusión con objetos cotidianos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 561,
    "categoria": "Una canción en otro idioma",
    "icono": "🎧",
    "tono": "amor",
    "detalle": "Elijan una canción en un idioma que no dominen y busquen después una traducción fiable de su sentido. Comparen lo que imaginaron con lo que realmente cuenta.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: Una canción en otro idioma. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama Una canción en otro idioma."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en Una canción en otro idioma, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 562,
    "categoria": "La voz de un personaje",
    "icono": "🎙️",
    "tono": "amor",
    "detalle": "Graben una nota de voz leyendo una frase inventada como si fueran un personaje de cine. Cambien de género: documental, terror, comedia o romance.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: La voz de un personaje. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: La voz de un personaje."
    ],
    "buenasNoches": "Que descanses. Ojalá La voz de un personaje te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 563,
    "categoria": "Un poema visual",
    "icono": "📝",
    "tono": "filosofica",
    "detalle": "Escriban un poema con forma de objeto o paisaje. No tiene que rimar; jueguen con el espacio de la página para que también cuente algo.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a Un poema visual. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá Un poema visual termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. Un poema visual puede seguir esperándonos mañana."
  },
  {
    "dia": 564,
    "categoria": "El museo de objetos cotidianos",
    "icono": "🧷",
    "tono": "amor",
    "detalle": "Elijan tres objetos de casa y redacten sus fichas como si fueran piezas de museo. Incluyan título, fecha aproximada y la historia que imaginan.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: El museo de objetos cotidianos es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que El museo de objetos cotidianos nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. El museo de objetos cotidianos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 565,
    "categoria": "La carta que no enviamos",
    "icono": "💌",
    "tono": "filosofica",
    "detalle": "Escriban una carta que no necesitan enviar: puede ser para una versión pasada de ustedes o para alguien que les enseñó algo. Guardarla también es una forma de cerrar.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es La carta que no enviamos.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy La carta que no enviamos nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos La carta que no enviamos, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 566,
    "categoria": "Una conversación sin consejos",
    "icono": "🫶",
    "tono": "amor",
    "detalle": "Durante diez minutos, una persona habla y la otra escucha sin interrumpir ni intentar resolver. Después cambian. Pregunten antes de ofrecer una opinión.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Una conversación sin consejos y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Una conversación sin consejos; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Una conversación sin consejos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 567,
    "categoria": "El mapa de nuestras fortalezas",
    "icono": "🧭",
    "tono": "amor",
    "detalle": "Cada uno escribe tres fortalezas propias y una que reconoce en el otro. Compartan ejemplos concretos y eviten convertirlo en una competencia.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a El mapa de nuestras fortalezas. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar El mapa de nuestras fortalezas, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. El mapa de nuestras fortalezas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 568,
    "categoria": "La pregunta que cambia",
    "icono": "❔",
    "tono": "filosofica",
    "detalle": "Respondan: ¿qué opinión importante han cambiado con el tiempo? Escuchen qué experiencia produjo ese cambio, sin intentar ganar una discusión.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo La pregunta que cambia.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar La pregunta que cambia a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. La pregunta que cambia puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 569,
    "categoria": "Un límite que cuida",
    "icono": "🛡️",
    "tono": "filosofica",
    "detalle": "Conversen sobre una forma de pedir espacio o expresar un límite con respeto. Un vínculo sano no exige estar disponible todo el tiempo.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Un límite que cuida.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Un límite que cuida."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Un límite que cuida puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 570,
    "categoria": "El descanso sin culpa",
    "icono": "🌙",
    "tono": "amor",
    "detalle": "Elijan una actividad que puedan dejar para mañana y regálense un rato de descanso. No todo minuto libre tiene que ser productivo.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: El descanso sin culpa.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si El descanso sin culpa nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. El descanso sin culpa puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 571,
    "categoria": "Una rutina que sí funciona",
    "icono": "📅",
    "tono": "filosofica",
    "detalle": "Compartan una rutina pequeña que les ayude a organizarse. Elijan una idea realista para probar durante una semana y luego revisen si les sirvió.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con Una rutina que sí funciona.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser Una rutina que sí funciona; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. Una rutina que sí funciona puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 572,
    "categoria": "La lista de cosas pendientes",
    "icono": "🗒️",
    "tono": "amor",
    "detalle": "Hagan una lista de diez experiencias sencillas que les gustaría vivir, sin convertirla en obligación. Elijan una que puedan hacer pronto.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: La lista de cosas pendientes. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a La lista de cosas pendientes, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. La lista de cosas pendientes puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 573,
    "categoria": "Una cita con presupuesto cero",
    "icono": "🪙",
    "tono": "amor",
    "detalle": "Diseñen una cita que no requiera comprar nada: paseo, playlist, dibujo, juego o conversación. El reto es usar lo que ya tienen.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo Una cita con presupuesto cero para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que Una cita con presupuesto cero nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. Una cita con presupuesto cero puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 574,
    "categoria": "La cápsula del tiempo",
    "icono": "⏳",
    "tono": "amor",
    "detalle": "Guarden una nota, una foto o un pequeño dibujo con la fecha y acuerden cuándo volver a abrirlo. Incluyan algo que esperan y algo que agradecen hoy.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: La cápsula del tiempo. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá La cápsula del tiempo sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si La cápsula del tiempo termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 575,
    "categoria": "Un álbum de sonidos",
    "icono": "🔊",
    "tono": "amor",
    "detalle": "Graben tres sonidos cotidianos que les gusten: lluvia, pasos, una puerta o pájaros. Pongan título a cada audio y cuenten por qué lo eligieron.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: Un álbum de sonidos. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que Un álbum de sonidos nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. Un álbum de sonidos puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 576,
    "categoria": "La foto desde otra perspectiva",
    "icono": "📸",
    "tono": "amor",
    "detalle": "Tomen una foto del mismo objeto desde dos ángulos distintos. Comparen cómo cambia su historia según el encuadre.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con La foto desde otra perspectiva. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por La foto desde otra perspectiva y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. La foto desde otra perspectiva puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 577,
    "categoria": "Un autorretrato sin rostro",
    "icono": "🪞",
    "tono": "filosofica",
    "detalle": "Hagan un autorretrato usando solo objetos, colores o lugares que los representen. Después expliquen qué parte de ustedes quisieron mostrar.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto Un autorretrato sin rostro.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a Un autorretrato sin rostro."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. Un autorretrato sin rostro puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 578,
    "categoria": "Un día de museo personal",
    "icono": "🖼️",
    "tono": "amor",
    "detalle": "Cada uno elige cinco imágenes de su galería que cuenten algo de su último año. No hace falta compartir nada que prefieran mantener privado.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es Un día de museo personal.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso Un día de museo personal está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. Un día de museo personal puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 579,
    "categoria": "Una lista para días grises",
    "icono": "🌧️",
    "tono": "amor",
    "detalle": "Preparen una lista de cinco pequeñas cosas que suelen ayudar en un día difícil. No tiene que resolverlo todo: solo ofrecer opciones amables.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que Una lista para días grises merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con Una lista para días grises; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. Una lista para días grises puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 580,
    "categoria": "La comedia del error",
    "icono": "🎭",
    "tono": "amor",
    "detalle": "Recuerden un error pequeño que hoy les dé risa. Cuéntenlo con cariño y sin usarlo para avergonzar al otro.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a La comedia del error; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que La comedia del error nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. La comedia del error puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 581,
    "categoria": "La teoría más absurda",
    "icono": "🛸",
    "tono": "amor",
    "detalle": "Inventen una teoría absurda sobre un objeto cotidiano y defiéndanla durante un minuto como si fuera una conferencia científica.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hoy te propongo abrir una ventana distinta: La teoría más absurda. No hay prisa por terminar ni obligación de que nos guste lo mismo; basta con darle una oportunidad.",
    "poema": [
      "Una historia puede abrir una ventana donde antes solo había pared.",
      "A veces basta mirar desde otro lugar para descubrir algo que ya estaba ahí. Hoy esa ventana se llama La teoría más absurda."
    ],
    "buenasNoches": "Buenas noches. Si hoy encontraste algo especial en La teoría más absurda, guárdalo; si no hubo tiempo, no pasa nada. Las buenas historias saben esperar."
  },
  {
    "dia": 582,
    "categoria": "Un debate sin ganador",
    "icono": "⚖️",
    "tono": "filosofica",
    "detalle": "Elijan un tema ligero en el que no estén de acuerdo. Cada uno debe explicar primero la postura del otro de forma justa antes de defender la propia.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Entre tantas cosas que pasan, quería dejarte una recomendación que merece un espacio: Un debate sin ganador. Ojalá te regale un rato solo para disfrutar.",
    "poema": [
      "No tenemos que compartir todos los gustos para compartir el entusiasmo de descubrir.",
      "Me gusta conocer lo que te emociona y mostrarte también aquello que me despierta curiosidad: Un debate sin ganador."
    ],
    "buenasNoches": "Que descanses. Ojalá Un debate sin ganador te haya dejado una imagen, una idea o una sonrisa para llevarte a la noche."
  },
  {
    "dia": 583,
    "categoria": "El ranking imposible",
    "icono": "🏆",
    "tono": "amor",
    "detalle": "Hagan un top cinco de cosas imposibles de comparar: olores, escenas, postres, lugares o sonidos. Las reglas las inventan ustedes.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Hoy cambiamos un poco de paisaje y nos acercamos a El ranking imposible. Me gusta pensar que todavía hay muchísimas cosas que podemos descubrir.",
    "poema": [
      "Hay recuerdos que nacen de grandes viajes y otros de una tarde cualquiera.",
      "Ojalá El ranking imposible termine siendo una de esas pequeñas experiencias que recordemos con una sonrisa."
    ],
    "buenasNoches": "Antes de dormir, recuerda que no todo lo valioso tiene que quedar terminado hoy. El ranking imposible puede seguir esperándonos mañana."
  },
  {
    "dia": 584,
    "categoria": "La película que nos representa",
    "icono": "🎞️",
    "tono": "amor",
    "detalle": "Elijan una película que represente su humor compartido, no necesariamente su historia. Expliquen qué escena sería el tráiler de su amistad o complicidad.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Guarda un momento para la curiosidad: La película que nos representa es la propuesta de hoy. Si te llama la atención, luego me cuentas qué fue lo primero que te atrapó.",
    "poema": [
      "La curiosidad no exige respuestas inmediatas; solo pide que no cerremos la puerta.",
      "Dejemos que La película que nos representa nos sorprenda, incluso si al final pensamos distinto."
    ],
    "buenasNoches": "Buenas noches. Me gusta que tengamos nuevas cosas por descubrir y conversaciones que todavía no hemos tenido. Descansa bonito. La película que nos representa puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 585,
    "categoria": "El episodio perfecto",
    "icono": "📺",
    "tono": "amor",
    "detalle": "Escojan un episodio autoconclusivo de una serie que les guste y véanlo como una pequeña película. Después valoren su historia sin juzgar toda la serie.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. No todos los regalos vienen envueltos; a veces son una historia, una idea o un plan. Hoy el pequeño regalo es El episodio perfecto.",
    "poema": [
      "Un libro, una escena o una idea pueden acompañarnos mucho después de haberlos encontrado.",
      "Quizá hoy El episodio perfecto nos deje una pregunta que merezca quedarse un rato más."
    ],
    "buenasNoches": "Que el descanso te encuentre sin pendientes. Si hoy compartimos El episodio perfecto, ya tenemos otra pequeña historia para recordar."
  },
  {
    "dia": 586,
    "categoria": "Una miniserie para un fin de semana",
    "icono": "🍿",
    "tono": "amor",
    "detalle": "Busquen una miniserie de pocos episodios de un género que casi nunca eligen. Anoten si les gustaría explorar más historias de ese tipo.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy no hace falta tener todo organizado. Podemos empezar por algo sencillo: conocer un poco más de Una miniserie para un fin de semana y ver a dónde nos lleva.",
    "poema": [
      "Lo bonito de recomendar algo es imaginar qué encontrará la otra persona en ello.",
      "No quiero decidir por ti qué sentirás con Una miniserie para un fin de semana; quiero descubrirlo cuando me lo cuentes."
    ],
    "buenasNoches": "Buenas noches. Deja que el día se cierre despacio; mañana habrá tiempo para otra recomendación y otra sorpresa. Una miniserie para un fin de semana puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 587,
    "categoria": "El misterio de una fotografía antigua",
    "icono": "🕰️",
    "tono": "filosofica",
    "detalle": "Encuentren una fotografía histórica y construyan dos hipótesis sobre lo que ocurrió antes y después. Luego lean el contexto real.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Te dejo una invitación sin horario ni presión: acercarnos a El misterio de una fotografía antigua. Si hoy no se puede, quedará esperando un día más tranquilo.",
    "poema": [
      "A veces cambiar de género también cambia la forma en que miramos el mundo.",
      "Hoy nos damos permiso de probar El misterio de una fotografía antigua, sin expectativas demasiado altas ni juicios anticipados."
    ],
    "buenasNoches": "Si algo de hoy te hizo bien, aunque fuera pequeño, ya merece un lugar en la memoria. Que descanses. El misterio de una fotografía antigua puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 588,
    "categoria": "La historia de un lugar",
    "icono": "🏰",
    "tono": "filosofica",
    "detalle": "Elijan un edificio, parque o calle con historia y averigüen cómo cambió con los años. Un lugar también guarda memoria.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hay cosas que uno descubre por casualidad y termina recomendando con cariño. Hoy quiero compartir contigo La historia de un lugar.",
    "poema": [
      "No todo tiene que convertirse en un plan perfecto para tener valor.",
      "Podemos disfrutar La historia de un lugar a nuestra manera, con pausas, comentarios y libertad para cambiar de opinión."
    ],
    "buenasNoches": "Buenas noches. No hay que coincidir en cada opinión para disfrutar el intercambio. Gracias por darle espacio a la curiosidad. La historia de un lugar puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 589,
    "categoria": "Un árbol con nombre",
    "icono": "🌳",
    "tono": "amor",
    "detalle": "Elijan un árbol de un parque y aprendan a reconocer su especie. Si vuelven a pasar por allí, observen cómo cambia con las estaciones.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Que el día tenga al menos una pausa que se sienta tuya. Si te apetece, esa pausa puede ser para Un árbol con nombre.",
    "poema": [
      "Las mejores conversaciones no siempre empiezan con una gran pregunta.",
      "A veces empiezan con un simple «mira esto» y una recomendación como Un árbol con nombre."
    ],
    "buenasNoches": "Que tengas una noche tranquila. Las páginas, películas y planes pueden esperar; tu descanso no necesita permiso. Un árbol con nombre puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 590,
    "categoria": "La ciencia de los sueños",
    "icono": "💤",
    "tono": "filosofica",
    "detalle": "Lean una explicación divulgativa sobre el sueño y los sueños. Compartan uno curioso si les apetece, sin asumir que tenga un significado universal.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Hoy toca salir de lo conocido, aunque sea desde el sofá o desde una página: La ciencia de los sueños.",
    "poema": [
      "Hay mundos imaginarios que terminan explicando algo muy real.",
      "Si La ciencia de los sueños nos deja pensando, guardemos esa idea para conversar sin prisa."
    ],
    "buenasNoches": "Buenas noches. Ojalá mañana despiertes con ganas de seguir descubriendo cosas, pero sin sentir que tienes que hacerlo todo. La ciencia de los sueños puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 591,
    "categoria": "El color que domina el día",
    "icono": "🎨",
    "tono": "amor",
    "detalle": "Elijan un color y encuentren cinco objetos de ese tono durante el día. Al final expliquen cuál fue el hallazgo más inesperado.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. Me gusta imaginar nuestras conversaciones después de descubrir algo nuevo. La próxima puede empezar con El color que domina el día.",
    "poema": [
      "Aprender algo nuevo también es una forma de viajar sin moverse del sitio.",
      "Hoy el destino puede ser El color que domina el día; lo importante es la atención con la que llegamos."
    ],
    "buenasNoches": "Guarda lo que te haya gustado y deja ir lo que no conectó contigo. También así se descubre el propio gusto. El color que domina el día puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 592,
    "categoria": "Una prenda con historia",
    "icono": "🧥",
    "tono": "amor",
    "detalle": "Elijan una prenda que conserven por una razón especial y cuenten su historia. A veces la ropa también funciona como archivo personal.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. No te traigo una lista de pendientes, sino una posibilidad: Una prenda con historia. Elige el momento en que te apetezca y disfrútala a tu ritmo.",
    "poema": [
      "Cada persona encuentra un detalle distinto en la misma historia.",
      "Me gustaría conocer el tuyo cuando te acerques a Una prenda con historia, incluso si no coincide con el mío."
    ],
    "buenasNoches": "Que esta noche sea una pausa amable. Lo que hoy quedó pendiente puede convertirse en el plan de otro día. Una prenda con historia puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 593,
    "categoria": "Un objeto reparado",
    "icono": "🪡",
    "tono": "filosofica",
    "detalle": "Busquen algo que pueda repararse en lugar de desecharse. Si es seguro hacerlo, arréglenlo; si no, investiguen cómo se repara correctamente.",
    "color": {
      "principal": "#b66b8d",
      "suave": "#f5d7e4",
      "oscuro": "#24101b"
    },
    "buenosDias": "Buenos días. A veces una buena historia acompaña mejor que cualquier consejo. Hoy te dejo Un objeto reparado para que la descubras cuando quieras.",
    "poema": [
      "No hay una única manera correcta de disfrutar el arte o el entretenimiento.",
      "Que Un objeto reparado nos encuentre con la mente abierta y el gusto libre."
    ],
    "buenasNoches": "Buenas noches. A veces el mejor final es una conversación que nos deja pensando un poquito más. Un objeto reparado puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 594,
    "categoria": "La biblioteca de recomendaciones",
    "icono": "📚",
    "tono": "amor",
    "detalle": "Cada uno prepara tres recomendaciones: una que sabe que el otro disfrutará, una que lo sacará de su zona conocida y una que quiera compartir por puro gusto.",
    "color": {
      "principal": "#6b8f9e",
      "suave": "#c9e2ea",
      "oscuro": "#0a1a20"
    },
    "buenosDias": "Buenos días. Hoy la curiosidad tiene una dirección nueva: La biblioteca de recomendaciones. Ojalá encuentres en ella un detalle que quieras compartir conmigo.",
    "poema": [
      "A veces una pausa pequeña cambia el tono de toda una jornada.",
      "Ojalá La biblioteca de recomendaciones sea hoy esa pausa que llega sin exigir nada a cambio."
    ],
    "buenasNoches": "Descansa. No importa si La biblioteca de recomendaciones termina siendo favorito o no; lo bonito también está en habernos dado la oportunidad."
  },
  {
    "dia": 595,
    "categoria": "La crítica de cinco estrellas",
    "icono": "⭐",
    "tono": "amor",
    "detalle": "Reseñen una película, libro o serie que hayan terminado. Den una nota y justifíquenla con tres razones concretas, sin spoilers.",
    "color": {
      "principal": "#8b7c9f",
      "suave": "#e7dff0",
      "oscuro": "#1b1425"
    },
    "buenosDias": "Buenos días. Si el día viene demasiado lleno, deja esta idea guardada para después: La crítica de cinco estrellas. Las cosas bonitas no tienen que hacerse deprisa.",
    "poema": [
      "La imaginación también necesita espacio para jugar.",
      "Dejemos que La crítica de cinco estrellas nos lleve un rato fuera de la rutina y nos devuelva con alguna idea nueva."
    ],
    "buenasNoches": "Que mañana llegue con espacio para algo que te entusiasme. Por ahora, deja que la noche haga su trabajo. La crítica de cinco estrellas puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 596,
    "categoria": "Una historia que nos sorprendió",
    "icono": "🎬",
    "tono": "filosofica",
    "detalle": "Recuerden una obra cuyo giro no vieron venir. Conversen sobre si el final estaba bien preparado o si solo buscaba sorprender.",
    "color": {
      "principal": "#66866d",
      "suave": "#dcebdc",
      "oscuro": "#122217"
    },
    "buenosDias": "Buenos días. Hoy podemos aprender, reír, emocionarnos o simplemente probar algo distinto con Una historia que nos sorprendió. Esa es toda la invitación.",
    "poema": [
      "Lo que compartimos no tiene que ser idéntico para convertirse en algo nuestro.",
      "Podemos empezar por Una historia que nos sorprendió y construir cada uno una experiencia distinta."
    ],
    "buenasNoches": "Buenas noches. Gracias por seguir abriendo estas pequeñas puertas conmigo, una a la vez. Una historia que nos sorprendió puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 597,
    "categoria": "El personaje secundario",
    "icono": "🎭",
    "tono": "amor",
    "detalle": "Elijan un personaje secundario que merecía más tiempo en pantalla. Inventen un episodio centrado en su historia.",
    "color": {
      "principal": "#98744e",
      "suave": "#eadcc7",
      "oscuro": "#21170d"
    },
    "buenosDias": "Buenos días. Hay recomendaciones que se disfrutan más cuando luego se comentan. Por eso hoy te comparto El personaje secundario.",
    "poema": [
      "Hay descubrimientos que se vuelven favoritos y otros que simplemente nos enseñan algo.",
      "Cualquiera de las dos cosas será suficiente si hoy nos acercamos a El personaje secundario."
    ],
    "buenasNoches": "Hoy sumamos una idea a nuestra colección. Que el resto de la noche sea ligero y tranquilo. El personaje secundario puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 598,
    "categoria": "El libro que se convirtió en película",
    "icono": "📚",
    "tono": "filosofica",
    "detalle": "Elijan una adaptación literaria y comparen qué cambió al pasar de la página a la pantalla. No hay una versión obligatoriamente superior.",
    "color": {
      "principal": "#75639b",
      "suave": "#e2daf0",
      "oscuro": "#171128"
    },
    "buenosDias": "Buenos días. Que hoy encuentres algo que te saque por un momento del piloto automático. Mi propuesta es El libro que se convirtió en película.",
    "poema": [
      "Una buena recomendación no obliga: invita, despierta curiosidad y deja elegir.",
      "Por eso El libro que se convirtió en película está aquí como posibilidad, no como tarea."
    ],
    "buenasNoches": "Si el día fue largo, no tienes que sacarle más provecho. Mereces descansar tal como estás. El libro que se convirtió en película puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 599,
    "categoria": "El terror de lo cotidiano",
    "icono": "🕯️",
    "tono": "filosofica",
    "detalle": "Inventen una historia de terror que empiece con algo común: una notificación, una llave o una luz encendida. El miedo debe crecer sin mostrar nada sobrenatural.",
    "color": {
      "principal": "#c17a68",
      "suave": "#f3d8ce",
      "oscuro": "#28140f"
    },
    "buenosDias": "Buenos días. No sé si será una nueva favorita, pero sí creo que El terror de lo cotidiano merece que le demos una oportunidad.",
    "poema": [
      "El mundo es demasiado amplio para quedarnos siempre con las mismas historias.",
      "Hoy añadimos un camino nuevo con El terror de lo cotidiano; mañana veremos qué otra puerta aparece."
    ],
    "buenasNoches": "Buenas noches. Las historias continúan, pero por hoy podemos cerrar el libro y dormir en paz. El terror de lo cotidiano puede esperar a otro momento; lo importante ahora es que descanses."
  },
  {
    "dia": 600,
    "categoria": "El romance sin clichés",
    "icono": "💗",
    "tono": "amor",
    "detalle": "Escriban una escena romántica en la que nadie haga una gran declaración. Que el cariño se note en una acción pequeña y creíble.",
    "color": {
      "principal": "#57917d",
      "suave": "#d3eadf",
      "oscuro": "#0f241c"
    },
    "buenosDias": "Buenos días. Otro día, otra puerta. Esta vez nos lleva a El romance sin clichés; me encantará saber qué encuentras al otro lado.",
    "poema": [
      "Cuando algo nos conmueve, nos divierte o nos sorprende, vale la pena detenerse un momento.",
      "Que El romance sin clichés nos regale una razón sencilla para hacerlo."
    ],
    "buenasNoches": "Que descanses con el corazón liviano. Mañana nos espera otro día para descubrir algo sin apuros. El romance sin clichés puede esperar a otro momento; lo importante ahora es que descanses."
  }
];
if (typeof CALENDARIO === "undefined" || !Array.isArray(CALENDARIO)) throw new Error("No existe CALENDARIO; no se puede anexar la expansión 401–600.");
if (CALENDARIO.length !== 400) throw new Error("Se esperaban 400 días antes de cargar la expansión 401–600.");
if (DIAS_EXTRA_401_600.length !== 200 || DIAS_EXTRA_401_600.some((d,i)=>d.dia!==401+i)) throw new Error("La expansión no contiene exactamente los días 401–600.");
CALENDARIO.push(...DIAS_EXTRA_401_600);

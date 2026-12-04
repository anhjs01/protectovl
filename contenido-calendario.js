/* =======================================================================
   CONTENIDO-CALENDARIO.JS
   -----------------------------------------------------------------------
   Aquí viven los días 1–365. Los días 366–400 están en
   dias-extra-366-400.js, cargado inmediatamente después. Cada día es un objeto con:

     dia          -> número del día (1 a 365, no lo cambies de orden)
     categoria    -> etiqueta corta que se muestra arriba (ej: "Girasol")
     icono        -> un emoji que representa el día
     tono         -> mood musical del día: "amor", "filosofica" o "hot".
                     Determina de qué categoría del catálogo de canciones
                     se elige (al azar) la música de ese día. Ver
                     catalogo-canciones.js.
     color        -> { principal, suave, oscuro } -> tema de color del día
     buenosDias   -> primera pantalla del día (saludo corto)
     poema        -> arreglo de 1 a 3 líneas, el mensaje principal del día
     detalle      -> un "dato bonito" o guiño a algo que le gusta (opcional)
     buenasNoches -> última pantalla del día (despedida corta)
     imagen       -> (opcional, no viene por defecto) ruta a una imagen
                     tuya, ej: "imagenes/dia4.jpg" — ver GUIA.md
     cancionUrl   -> (opcional) si quieres FIJAR una canción específica
                     para ese día en vez de que sea automática por tono
     notaImagen   -> [PARA TI] idea de imagen. Nunca se muestra en pantalla.
     notaCancion  -> [PARA TI] nota sobre música. Nunca se muestra en pantalla.

   Para agregar más días en el futuro, añade los objetos nuevos al arreglo
   DIAS_EXTRA en dias-extra-366-400.js y mantén la secuencia sin saltos.
   El calendario calcula el total a partir de CALENDARIO.length.
   ======================================================================= */

const CALENDARIO = [

  {
    dia: 1,
    categoria: "Snoopy",
    icono: "🐶",
    tono: "amor",
    color: { principal: "#f4c453", suave: "#fff0c9", oscuro: "#241a05" },
    buenosDias: "Buenos días. Ojalá hoy la mañana te trate con cariño, que encuentres un motivo pequeño para sonreír y que, incluso si el día viene con prisas, no se te olvide lo bonito que es tenerte en este mundo.",
    poema: [
      "Como ese amigo que nunca se cansa de estar cerca, quiero ser tu lugar seguro en los días buenos y también en los raros.",
      "Y si alguna vez el mundo pesa un poquito más de la cuenta, recuerda que mereces un cariño que se quede, que escuche y que te abrace sin pedir explicaciones."
    ],
    detalle: "Guarda un ratito para ti hoy. A veces también es una forma de quererse.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte un pensamiento bonito: ojalá descanses en paz, con el corazón tranquilo y sabiendo que hay alguien que desea verte bien, incluso en los días más normales.",
    notaImagen: "[PARA TI] una foto tierna de un perrito, o algo que te recuerde a Snoopy.",
    notaCancion: "[PARA TI] algo suave y hogareño para abrir el calendario."
  },

  {
    dia: 2,
    categoria: "Acústico",
    icono: "🎶",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Música alegre para recordar que caminar juntos es lo mejor.",
    poema: [
      "Contigo hasta el martes tiene algo de viernes,",
      "y cualquier lugar aprende el idioma de la casa."
    ],
    detalle: "Pon esta canción cuando tengas un momento tranquilo. Imagínate un abrazo largo, de esos que no necesitan explicar nada y que, por un instante, hacen que el día pese menos.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Que descanses plácidamente.",
    notaImagen: "[MÚSICA] Canción: Contigo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 3,
    categoria: "La La Land",
    icono: "🎹",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Anoche estuve pensando en una película que quiero ver contigo, de esas que dejan ganas de bailar en la sala sin razón.",
    poema: [
      "Hay sueños que nos llevan por caminos distintos y, aun así, dejan una canción sonando en la memoria de alguien. Esta historia me hace pensar en eso: en lo que nos inspira, en lo que elegimos y en las personas que dejan una huella incluso cuando la vida cambia de ritmo.",
      "Se llama 'La La Land'. Quiero verla contigo, no para buscarle una moraleja, sino para compartir la música, las miradas y todo lo que nos haga sentir."
    ],
    detalle: "Hagamos una noche de cine sin afán: algo rico para picar, luces bajitas y permiso para cantar si alguna canción nos gana. Después podemos hablar de la escena que más se nos quedó.",
    buenasNoches: "Buenas noches. Me gusta imaginar esa sala en penumbra, la película avanzando y nosotros encontrando pequeñas excusas para acercarnos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 4,
    categoria: "Del Mar",
    icono: "🌊",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Hoy quiero hablarte de una canción sobre querer ser el único lugar al que alguien quiera volver.",
    poema: [
      "Hay canciones que suenan como una promesa dicha bajito, como si alguien quisiera convertirse en ese lugar al que siempre da gusto volver. Esta tiene algo de mar: movimiento, calma y ganas de quedarse un rato más.",
      "Cuando pienso en ti, no quiero ser una jaula ni una obligación; quiero ser una elección bonita, de esas que se renuevan porque todavía hacen bien."
    ],
    detalle: "Se llama 'Del Mar', de Ozuna. Escúchala pensando en ese lugar, persona o instante al que volverías cuando necesitas sentirte en paz.",
    buenasNoches: "Hay una calma particular en las últimas horas del día, cuando todo baja el volumen y el corazón entiende mejor lo que siente. Buenas noches; me gusta saber que nos elegimos con claridad, sin juegos ni medias tintas.",
    notaImagen: "[MÚSICA] Canción: Del Mar",
    notaCancion: "[PARA TI] canción real: 'Del Mar' - Ozuna."
  },

  {
    dia: 5,
    categoria: "Cimientos",
    icono: "🖌️",
    tono: "filosofica",
    color: { principal: "#3f8fd1", suave: "#c9e2fa", oscuro: "#081b2b" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy pensé en los cimientos, en todo lo que no se ve pero sostiene lo que sí se ve.",
    poema: [
      "Las cosas bonitas de nosotros se notan, pero lo que más valoro es lo que no se ve: la confianza, el respeto, las ganas de seguir intentando.",
      "Esos son los cimientos que de verdad importan."
    ],
    detalle: "Cuando tengamos un rato, hagamos una lista de tres cosas que queremos cuidar siempre: una de cada uno y una que construyamos entre los dos. Lo importante no es que suene perfecto, sino que podamos cumplirlo.",
    buenasNoches: "El ruido del día por fin bajó de volumen. Ojalá esta noche también puedas soltar lo que pesa y descansar sobre algo firme: la certeza de que mereces vínculos donde haya respeto, cuidado y verdad. Buenas noches.",
    notaImagen: "[PARA TI] una foto de algún museo o arte que le guste.",
    notaCancion: "[PARA TI] algo elegante, ambiental."
  },

  {
    dia: 6,
    categoria: "Sin palabras",
    icono: "🤍",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hay un silencio particular en las mañanas después de soñar contigo, uno que se queda pegado a la piel un rato antes de que el día empiece de verdad.",
    poema: [
      "No fue un sueño explícito, pero sí de esos que dejan una sensación clara al despertar: la certeza de tus manos en algún punto que ya no recuerdo bien.",
      "Hay cosas que se sienten más de lo que se logran contar, y esta mañana es una de esas."
    ],
    detalle: "No te voy a preguntar qué soñaste; prefiero que me lo cuentes cuando te nazca, quizá con esa sonrisa que ya me imagino. Yo todavía recuerdo aquella noche de Play: había un solo control, tú estabas jugando y yo encontraba cualquier excusa para acercarme, besarte y distraerte. En algún momento el juego quedó ahí, olvidado, porque los dos encontramos algo mucho más interesante que hacer. Si algún día repetimos la partida, no prometo dejarte terminarla.",
    buenasNoches: "Buenas noches. Ojalá el sueño de hoy tenga la decencia de continuar donde se quedó el de ayer.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 7,
    categoria: "Hello Kitty",
    icono: "🎀",
    tono: "amor",
    color: { principal: "#ff6fa8", suave: "#ffd7e6", oscuro: "#3a0f24" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Ojalá hoy todo te trate tan bien como te mereces, pequeña.",
    poema: [
      "Hay cariños que no hacen ruido: se parecen a una manta tibia, a una canción conocida o a alguien que nota que estás cansada sin obligarte a explicarlo.",
      "Ojalá conmigo siempre encuentres un rincón donde puedas bajar la guardia y seguir siendo tú, incluso en tus días despeinados."
    ],
    detalle: "Hoy te propongo algo pequeño: escoge una cosa que te dé ternura —una canción, un dibujo, un recuerdo o hasta un sticker absurdo— y guárdala para compartirla conmigo. Quiero conocer también esas pequeñas cosas que te alegran sin pedir permiso.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, dulzura. Que sueñes bonito.",
    notaImagen: "[PARA TI] algo rosado, tierno, tipo Hello Kitty.",
    notaCancion: "[PARA TI] algo dulce, tipo pop suave."
  },

  {
    dia: 8,
    categoria: "A Quiet Place",
    icono: "🤫",
    tono: "amor",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy quiero proponerte una película que da miedo de verdad, de esas donde uno termina abrazado sin darse cuenta cuándo pasó.",
    poema: [
      "En esta historia, hasta un suspiro puede cambiarlo todo. Una familia aprende a escucharse de otra manera cuando el silencio se vuelve cuestión de supervivencia; y entre tanto miedo, lo que más conmueve es cuánto se cuidan.",
      "Se llama 'A Quiet Place'. Me gusta la idea de verla contigo y descubrir si terminamos pendientes de la película o de la mano del otro."
    ],
    detalle: "Plan: habitación en penumbra, algo para picar y volumen suficiente para escuchar hasta el crujido más pequeño. Si te asustas, tienes permiso de acercarte; si me asusto yo, probablemente también lo aproveche.",
    buenasNoches: "Buenas noches. Después de una película así, hasta el silencio de la habitación parece tener banda sonora. Ojalá descanses sin sobresaltos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 9,
    categoria: "Vértigo",
    icono: "🌪️",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Contigo aprendí que el amor también puede dar vértigo, y no me quejo.",
    poema: [
      "Hay encuentros que se parecen a asomarse a un paisaje inmenso: el corazón se acelera, el mundo parece más grande y uno entiende que no todo lo valioso viene acompañado de certezas.",
      "Contigo aprendí que sentir profundo también puede ser una forma de valentía, siempre que podamos cuidarnos mientras nos descubrimos."
    ],
    detalle: "Piensa en una vez que algo te dio un poquito de miedo y aun así te hizo feliz. Si te apetece, cuéntamela; me gustan esas historias en las que se nota cómo has ido creciendo.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Buenas noches, todavía cayendo, sin querer detenerme.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 10,
    categoria: "Girasol",
    icono: "🌻",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días, mi girasol. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Que tu día tenga un poquito de la luz que tú le regalas al mío.",
    poema: [
      "El girasol no le exige al sol que se quede quieto; simplemente aprende a reconocer la luz y a seguirla a su manera.",
      "Eso me gusta de ti: tienes brillo propio. Y si algún día el cielo se te nubla, no tienes que iluminarlo todo; también mereces que alguien te acompañe mientras vuelve la claridad."
    ],
    detalle: "Si hoy ves un girasol, tómale una foto o guárdate un segundo para mirarlo. Me gustaría que este pequeño símbolo te recuerde que no tienes que demostrar nada para merecer cariño.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Buenas noches. Descansa, mañana el sol vuelve a salir para los dos.",
    notaImagen: "[PARA TI] una foto de girasoles, o de un atardecer que te guste.",
    notaCancion: "[PARA TI] algo alegre, de esas que suben el ánimo."
  },

  {
    dia: 11,
    categoria: "Gestos",
    icono: "🎥",
    tono: "amor",
    color: { principal: "#c22b2b", suave: "#f3b3b3", oscuro: "#1a0505" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy quiero hablar de los gestos pequeños, los que casi no se notan pero dicen mucho.",
    poema: [
      "A veces el cariño no llega con flores ni discursos; llega en un mensaje que aparece justo cuando hacía falta, en recordar cómo te gusta el café o en escuchar de verdad la respuesta a un '¿cómo estás?'.",
      "Quiero aprender a quererte también en esos detalles invisibles que hacen que un día cualquiera se sienta acompañado."
    ],
    detalle: "Hoy quiero fijarme en esos detalles tuyos que quizá haces sin pensarlo y que a mí me llegan más de lo que imaginas. Y también quiero encontrar uno nuevo para devolverte ese cariño.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches, con un gesto pequeño más sumado al día.",
    notaImagen: "[PARA TI] un póster de alguna película pendiente.",
    notaCancion: "[PARA TI] otra banda sonora que le guste."
  },

  {
    dia: 12,
    categoria: "Tono de voz",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Letras crudas y sinceras para un día de reflexión y tranquilidad.",
    poema: [
      "Hay voces que parecen abrir una ventana en mitad del ruido,",
      "y palabras que, sin levantar la voz, encuentran dónde quedarse."
    ],
    detalle: "Cuando suene la canción, quédate con una frase que te guste. A veces una voz consigue decir con sencillez algo que uno llevaba tiempo sintiendo.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Que tengas una noche sumamente tranquila.",
    notaImagen: "[MÚSICA] Canción: Querer Querernos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 13,
    categoria: "Crazy Rich Asians",
    icono: "💍",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy va una recomendación para reírnos y suspirar un poco a la vez.",
    poema: [
      "A veces enamorarse también significa entrar, con nervios y curiosidad, en el mundo del otro: sus costumbres, su familia, sus rarezas y todo aquello que lo hizo ser quien es.",
      "Por eso quiero proponerte 'Crazy Rich Asians': una historia divertida, brillante y con más corazón del que parece a primera vista."
    ],
    detalle: "Hagamos una tarde de película con algo rico para compartir. Después podemos jugar a inventar cómo sería presentar al otro en una reunión familiar: qué nos daría pena, qué nos haría reír y quién se ganaría primero a todo el mundo.",
    buenasNoches: "Buenas noches. Me quedo con la idea de conocer cada vez más tu mundo, sin prisa y con curiosidad por todas esas historias que todavía no me has contado.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 14,
    categoria: "Cerca",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Anoche pasé un rato calculando cuántos días exactos faltan para la próxima vez que estemos en el mismo cuarto.",
    poema: [
      "No cuento los días para exigírselos al calendario; los cuento porque me hace ilusión imaginar el instante en que vuelvas a estar cerca.",
      "Primero quiero ese abrazo que empieza despacio. Después, si los dos tenemos las mismas ganas, que el resto de la tarde vaya encontrando su propio ritmo."
    ],
    detalle: "Cuando llegue ese encuentro, quiero que tengamos tiempo de verdad: sin correr, sin pendientes y sin tener que mirar el reloj a cada rato. Todavía recuerdo lo fácil que era perder la concentración cuando nuestras pieles quedaban tan cerca. Hay recuerdos que no necesitan una fotografía para volver con todos sus detalles; basta con pensar en ti. Y lo bonito será descubrir qué nuevas memorias nos apetece crear, siempre juntos y porque ambos queremos.",
    buenasNoches: "Buenas noches. Un día menos, según mi cuenta poco confiable pero muy motivada.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 15,
    categoria: "Elegancia",
    icono: "👗",
    tono: "amor",
    color: { principal: "#2f6d6b", suave: "#bfe3e0", oscuro: "#08191a" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. Hoy quiero celebrar tu elegancia: esa forma de arreglarte y hacer que el mundo se detenga un segundo.",
    poema: [
      "Hay vestidos que parecen guardar una historia antes de que alguien los estrene: la tela acompaña el movimiento, la noche se vuelve ocasión y quien lo lleva camina distinto.",
      "Me imagino una salida contigo, tú eligiendo ese vestido largo que tanto te gusta y yo intentando disimular que me dejaste sin palabras."
    ],
    detalle: "Hagamos una cita un poquito elegante: elige el vestido que te haga sentir más tú, buscamos un lugar bonito y dejamos que la noche nos sorprenda. No tiene que ser una ocasión importante; verte disfrutarla ya sería motivo suficiente.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Buenas noches, elegante hasta en sueños.",
    notaImagen: "[PARA TI] una foto suya arreglada, si tiene alguna que le guste.",
    notaCancion: "[PARA TI] algo elegante, tipo una balada especial."
  },

  {
    dia: 16,
    categoria: "Aprendizaje",
    icono: "🎀",
    tono: "amor",
    color: { principal: "#ff6fa8", suave: "#ffd7e6", oscuro: "#3a0f24" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Contigo he aprendido cosas que no sabía que me hacían falta aprender.",
    poema: [
      "Hay personas que nos enseñan sin ponerse frente a un tablero: basta ver cómo atraviesan un día difícil, cómo se ríen de una tontería o cómo encuentran ternura donde otros pasan de largo.",
      "De ti he aprendido cosas que no caben en una lista; algunas todavía las estoy entendiendo, y me gusta que conocerte siga siendo un camino abierto."
    ],
    detalle: "Hoy piensa en algo que hayas aprendido de alguien sin que esa persona supiera que te estaba enseñando. Si quieres, cuéntame qué fue; yo también tengo alguna lección tuya guardada.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Buenas noches, todavía aprendiendo de ti, con gusto.",
    notaImagen: "[PARA TI] otra foto tierna, tipo Hello Kitty.",
    notaCancion: "[PARA TI] algo dulce y liviano."
  },

  {
    dia: 17,
    categoria: "Nota musical",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, en automático, pensé en ti antes de pensar en cualquier pendiente del día. Melodías relajantes y letras profundas para un día tranquilo.",
    poema: [
      "No quiero que tengas que llegar siempre con una sonrisa,",
      "también hay sitio para tus silencios, tus dudas y tus días nublados."
    ],
    detalle: "Una invitación a escuchar buena música y desconectarse un rato.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Cierra los ojos y descansa con tranquilidad.",
    notaImagen: "[MÚSICA] Canción: Dámelo Todo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 18,
    categoria: "The Menu",
    icono: "🍽️",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero recomendarte algo distinto: humor negro con un final que se queda dando vueltas en la cabeza.",
    poema: [
      "Hay mesas donde todos sonríen por educación y nadie se atreve a decir lo que realmente piensa. 'The Menu' juega con esa tensión hasta convertir cada plato en una pregunta incómoda.",
      "Quiero verla contigo porque sospecho que tendremos teorías distintas, y me gusta más una película cuando después podemos discutirla entre risas y desacuerdos."
    ],
    detalle: "Después de verla, cada uno elige el momento más absurdo, el más inquietante y el que le dejó pensando. Nada de buscar la respuesta correcta: quiero escuchar tu lectura de la historia.",
    buenasNoches: "Buenas noches, todavía procesando finales de película que incomodan bien.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 19,
    categoria: "Trivia musical",
    icono: "🎸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. Música alegre para mantener el buen humor durante toda la jornada.",
    poema: [
      "Contigo cualquier momento ordinario se vuelve mágico,",
      "una razón más para sonreír."
    ],
    detalle: "Pequeño reto musical: escucha el tema y adivina qué emoción quiso dejarte primero. Después dime si acerté al elegirlo para este día o si tú le encontraste un sentido completamente distinto.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Duerme rico, te pienso un montón.",
    notaImagen: "[MÚSICA] Canción: Contigo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 20,
    categoria: "Un día cualquiera",
    icono: "🍿",
    tono: "amor",
    color: { principal: "#a81f1f", suave: "#f0aeae", oscuro: "#160404" },
    buenosDias: "Buenos días. El café todavía está humeando cuando ya estoy pensando en qué decirte hoy. Hoy no es ninguna fecha especial, y aun así quería escribirte.",
    poema: [
      "No todos los días llegan vestidos de fiesta; algunos aparecen en camiseta, con sueño y una lista de cosas por hacer.",
      "Pero incluso ahí puede esconderse algo extraordinario: una risa inesperada, una conversación que se alarga o saber que alguien pensó en ti sin necesitar una fecha en el calendario."
    ],
    detalle: "Hoy no hay tarea ni celebración que cumplir. Si aparece un momento bonito, aunque sea pequeño, guárdalo. Me encantará que al final del día me cuentes cuál fue.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, en un día cualquiera que terminó siendo bonito.",
    notaImagen: "[PARA TI] otra foto o póster de alguna película favorita.",
    notaCancion: "[PARA TI] otra banda sonora que le guste."
  },

  {
    dia: 21,
    categoria: "Navidad",
    icono: "🎄",
    tono: "amor",
    color: { principal: "#a83d59", suave: "#f2c9d2", oscuro: "#210b16" },
    buenosDias: "Buenos días. Hoy el día tiene un brillo distinto: es Nochebuena. Ojalá puedas despertar con el corazón tranquilo, rodeada de cariño y con motivos sencillos para sonreír. Que nunca te falten razones para sentirte querida.",
    poema: [
      "Que esta Navidad te abrace bonito, incluso en los momentos en que las palabras no alcancen.",
      "Que la luz de diciembre te recuerde lo valiosa que eres y que los deseos más lindos también pueden empezar en los detalles pequeños.",
      "Y si pudiera pedir algo esta noche, sería que la vida te regale mucha paz, salud, alegría y personas que te quieran de verdad."
    ],
    detalle: "Un deseo para esta Nochebuena: que encuentres magia en lo sencillo y que el próximo año llegue cargado de momentos que merezcan quedarse en la memoria.",
    buenasNoches: "Feliz Nochebuena. Que descanses con el corazón llenito, que la noche te trate con dulzura y que mañana tengas todavía más razones para sonreír. Que nunca se apague esa luz tan tuya. 🎄",
    notaImagen: "[FECHA ESPECIAL] Navidad: luces cálidas, árbol y una atmósfera acogedora.",
    notaCancion: "[MÚSICA] Una canción navideña cálida."
  },

  {
    dia: 22,
    categoria: "Vivir Mi Vida",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Hoy quiero hablarte de una canción sobre disfrutar la vida a pesar de lo difícil que a veces se pone.",
    poema: [
      "Que la vida no espere a estar perfectamente ordenada para regalarnos una razón para bailar.",
      "Hay días grises que no se pueden cambiar, pero a veces una canción, una mano extendida y un poquito de ritmo consiguen abrirles una ventana."
    ],
    detalle: "Se llama 'Vivir Mi Vida', de Marc Anthony. Si te apetece, ponla un momento y baila aunque sea desde la silla. Me debes una versión juntos, sin coreografía y sin importar quién lleve el ritmo.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Buenas noches, agradecido de vivir mi vida contigo cerca.",
    cancionUrl: "https://www.youtube.com/watch?v=YXnjy5YlDwk",
    notaImagen: "[MÚSICA] Canción: Vivir Mi Vida",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 23,
    categoria: "Playlist privada",
    icono: "🎧",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Anoche armé, casi sin querer, una lista de canciones que definitivamente no pondría si alguien más estuviera cerca.",
    poema: [
      "No es el tipo de música para fondo de oficina. Es de la que baja el volumen de todo lo demás y sube el de una sola persona en la cabeza.",
      "Esa playlist sigue privada. Por ahora."
    ],
    detalle: "El día que la escuches conmigo vas a entender por qué tiene ese nombre. La última canción queda reservada para cuando estemos tan cerca que ya no haga falta hablar. Y sí, hay fotos y videos nuestros que no necesito abrir para recordar: basta pensar en ellos para que vuelva esa sonrisa cómplice y se me alborote un poquito la imaginación. No hace falta contarle a nadie qué canción va después; algunas partes de la historia son solo nuestras.",
    buenasNoches: "Buenas noches. La lista sigue creciendo, para que lo sepas.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 24,
    categoria: "Orgullo y Prejuicio",
    icono: "📖",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy va una recomendación clásica, de esas que nunca pasan de moda.",
    poema: [
      "A veces el orgullo habla primero y el corazón tarda un poco más en encontrar las palabras. Esta historia me gusta porque recuerda que conocer de verdad a alguien exige mirar más allá de la primera impresión, incluso cuando uno cree tener toda la razón.",
      "Se llama 'Orgullo y Prejuicio', en la versión de 2005. Y sí, esa escena bajo la lluvia merece quedarse un rato en la memoria."
    ],
    detalle: "Plan de película: algo caliente para tomar, una manta y tiempo para dejar que la historia respire. Después dime qué gesto te pareció más romántico: a veces lo que alguien no se atreve a decir también cuenta una historia.",
    buenasNoches: "Buenas noches. Que hoy no te falten palabras bonitas, ni personas capaces de demostrar lo que sienten con hechos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 25,
    categoria: "Incendio",
    icono: "🔥",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. Hay formas de querer que queman despacio, y la mía por ti es una de esas.",
    poema: [
      "Hay fuegos que deslumbran un instante y se van; otros son brasas que sobreviven a la madrugada, pequeñas pero tercas, cuidando el calor cuando todo alrededor se enfría.",
      "Así entiendo el cariño que vale la pena: no como una llamarada que consume, sino como una luz que se aprende a cuidar entre dos."
    ],
    detalle: "Si tuvieras que elegir una imagen para describir un cariño que permanece, ¿sería una fogata, una vela, una ventana encendida o algo distinto? Me gustaría conocer la tuya.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Buenas noches, con la brasa todavía encendida.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 26,
    categoria: "Palabras que faltan",
    icono: "🎬",
    tono: "amor",
    color: { principal: "#a81f1f", suave: "#f0aeae", oscuro: "#160404" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Hay días en que las palabras no alcanzan para explicar lo que siento, y hoy es uno de esos.",
    poema: [
      "Hay sentimientos que llegan a la orilla de los labios y se quedan ahí, enormes, sin encontrar todavía la forma de salir.",
      "Si alguna vez me faltan palabras, ojalá mis actos sepan hablar con paciencia; y si tampoco alcanzan, quiero seguir aprendiendo a escucharte y a decirlo mejor."
    ],
    detalle: "Si algún día no encuentro las palabras correctas, ten paciencia, sigo intentando decírtelo bien.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Buenas noches, con más sentido del que logré poner en palabras hoy.",
    notaImagen: "[PARA TI] otro póster o foto de cine.",
    notaCancion: "[PARA TI] algo cinematográfico."
  },

  {
    dia: 27,
    categoria: "Make You Feel My Love",
    icono: "🌧️",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Hoy quiero hablarte de una canción sobre todo lo que alguien estaría dispuesto a hacer con tal de que la otra persona sienta lo mucho que la quieren.",
    poema: [
      "Hay promesas que no necesitan convertirse en hazañas: a veces amar es quedarse a escuchar cuando el día fue difícil, acercar un abrigo o recordar que nadie debería atravesar todas sus tormentas en soledad.",
      "Esta canción me recuerda que el cariño también se demuestra haciendo sentir a alguien acompañado, sin pedirle que deje de ser quien es."
    ],
    detalle: "Se llama 'Make You Feel My Love'. La versión de Adele es preciosa, la original es de Bob Dylan.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Buenas noches, esperando que hayas sentido, aunque sea un poco, todo esto.",
    notaImagen: "[MÚSICA] Canción: Make You Feel My Love",
    notaCancion: "[PARA TI] canción real: 'Make You Feel My Love' - Adele (o Bob Dylan, la original)."
  },

  {
    dia: 28,
    categoria: "Crecer juntos",
    icono: "🦸",
    tono: "amor",
    color: { principal: "#3a6ea5", suave: "#c9dcf2", oscuro: "#081321" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. Hoy pensé en todo lo que hemos crecido, cada uno por su lado y también juntos.",
    poema: [
      "Ojalá nunca tengamos que quedarnos iguales para reconocernos. Que podamos cambiar de opinión, descubrir nuevas versiones de nosotros y aun así encontrar motivos para volver a mirarnos con curiosidad.",
      "Crecer juntos no significa caminar al mismo paso todo el tiempo; significa aprender a esperarnos, acompañarnos y celebrar también el camino propio del otro."
    ],
    detalle: "Piensa en algo de ti que haya cambiado para bien y que hoy te gustaría celebrar. No tiene que ser enorme; a veces el crecimiento más valiente ocurre en silencio.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Buenas noches, un poco más grande que ayer, gracias a ti.",
    notaImagen: "[PARA TI] algo que la haga sentir fuerte y orgullosa.",
    notaCancion: "[PARA TI] algo con energía, empoderador."
  },

  {
    dia: 29,
    categoria: "Un nuevo comienzo",
    icono: "✨",
    tono: "amor",
    color: { principal: "#c18a42", suave: "#f6e2b8", oscuro: "#211507" },
    buenosDias: "Buenos días. Hoy empieza un año nuevo, y con él llegan otras páginas en blanco, oportunidades inesperadas y motivos para volver a ilusionarnos. Ojalá este primero de enero te encuentre con esperanza y el corazón en calma.",
    poema: [
      "Que este año te acerque a todo eso que sueñas, incluso a lo que todavía no te atreves a decir en voz alta.",
      "Que tengas fuerza para los días difíciles, tiempo para disfrutar los buenos y personas que hagan más bonito el camino.",
      "No hace falta tener todo resuelto hoy; basta con empezar, paso a paso, y no dejar de creer en las cosas lindas que pueden venir."
    ],
    detalle: "Un brindis por lo que viene, por lo aprendido y por todas esas pequeñas historias que todavía nos quedan por vivir.",
    buenasNoches: "Que este primer día del año termine con una sonrisa y que los próximos meses te sorprendan para bien. Feliz Año Nuevo: que sea un año generoso contigo, lleno de salud, tranquilidad, amor y sueños cumplidos. ✨",
    notaImagen: "[FECHA ESPECIAL] Amanecer de Año Nuevo, destellos dorados y esperanza.",
    notaCancion: "[MÚSICA] Una canción luminosa para comenzar el año."
  },

  {
    dia: 30,
    categoria: "Mixtape",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Ritmo urbano para mantener presente a esa persona especial.",
    poema: [
      "Hay canciones que se vuelven una especie de nota escondida en el bolsillo: uno sigue con sus pendientes, cruza la ciudad, responde mensajes, y de pronto vuelve a sonar por dentro.",
      "Me gusta pensar que alguna melodía puede acompañarte hoy y hacerte sentir, aunque sea por un instante, que estoy un poquito más cerca."
    ],
    detalle: "Escúchala de camino a algo o mientras haces una tarea sencilla. Si hay una frase que te atrapa, guárdala; quizá termine convirtiéndose en una de esas canciones que nos recuerdan una época.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Que descanses, te pienso un montón.",
    notaImagen: "[MÚSICA] Canción: Sigo Extrañándote",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 31,
    categoria: "Provocación",
    icono: "😈",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Anoche pensé una frase para mandarte hoy y la borré tres veces porque me pareció demasiado directa incluso para mí.",
    poema: [
      "Hay pensamientos que uno intenta escribir con cuidado y aun así se les nota la sonrisa traviesa.",
      "El mío tiene tu mirada de por medio: esa forma tuya de quedarte observándome hasta que se me olvida lo que estaba haciendo."
    ],
    detalle: "Me acuerdo de cuando estaba en el PC y tú te quedabas mirándome con esa carita irresistible. Tenía cosas por terminar, pero terminé queriendo dejarlo todo por acercarme a ti. Todavía me pregunto cuánto habría durado aquella partida si no me hubieras distraído así. Si te acuerdas, ya sabes qué clase de beso me debes; y si no, podemos refrescar la memoria cuando los dos queramos.",
    buenasNoches: "Buenas noches. La frase editada tres veces sigue guardada, por si la necesito mañana.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 32,
    categoria: "Música",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#c23fd1", suave: "#f2c9ff", oscuro: "#210a26" },
    buenosDias: "Buenos días. Hay mañanas donde uno se siente con ganas de todo, y esta parece ser una de esas. Hoy va dedicado a lo que suena cuando nadie más está mirando.",
    poema: [
      "Me gusta la idea de tener canciones que ya son solo nuestras, esas que apenas suenan y ya piensas en el otro.",
      "Vamos armando esa lista, poco a poco."
    ],
    detalle: "Revisa el botón de música: ahí te voy dejando canciones que me hacen pensar en ti.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Buenas noches, que la última canción que escuches hoy sea una bonita.",
    notaImagen: "[PARA TI] una foto de algún concierto o momento musical juntos.",
    notaCancion: "[PARA TI] la canción que sientan que ya es 'de los dos'."
  },

  {
    dia: 33,
    categoria: "A oscuras",
    icono: "🕶️",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hay una clase de confianza que solo se nota cuando se apagan las luces y nadie se pone nervioso.",
    poema: [
      "No hablo solo de oscuridad literal, hablo de esa seguridad de no necesitar ver para saber exactamente dónde está todo, cómo se siente todo.",
      "Contigo esa confianza ya la tengo, completa, sin ensayarla."
    ],
    detalle: "Cuando quieras repetir esa clase de cercanía, aquí sigo, sin apuro. A veces basta una mirada en la penumbra para que los dos sepamos que la noche apenas está empezando. No ayuda que además recuerde esto: Aquella noche el videojuego quedó en pausa por una razón bastante mejor: tú estabas demasiado cerca y yo tenía demasiadas ganas de besarte.",
    buenasNoches: "Buenas noches, a oscuras, pensando en formas de acercarme más la próxima vez.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 34,
    categoria: "Your Name",
    icono: "🌠",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hoy quiero recomendarte una película animada que parece simple y termina siendo devastadoramente bonita.",
    poema: [
      "Hay encuentros que parecen escritos en un idioma que todavía no sabemos leer: dos vidas que se rozan, se buscan y dejan señales incluso cuando la distancia intenta borrarlas.",
      "Por eso quiero recomendarte 'Your Name' (Kimi no Na wa). Tiene esa belleza de las historias que te hacen mirar el cielo un momento después de terminar."
    ],
    detalle: "Es japonesa y vale la pena verla con subtítulos, sin estar revisando el teléfono. Si la vemos juntos, quiero que al final nos quedemos un ratito hablando de lo que nos hizo sentir, aunque no coincidamos en la interpretación.",
    buenasNoches: "Buenas noches, buscándote en el sentido bonito de la palabra.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 35,
    categoria: "Compás",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. Los acordes de bajo y las letras directas tienen un encanto único.",
    poema: [
      "No quiero ser una puerta que se cierra detrás de ti, sino ese abrigo que eliges cuando afuera hace frío.",
      "Que puedas ir a descubrir el mundo y volver a contarme lo que viste; que el cariño sea refugio, nunca frontera."
    ],
    detalle: "Si te gusta la canción, guárdala en tu lista. Y si algún día la escuchamos juntos, quiero que me digas qué parte te hizo pensar en alguien o en algún momento.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Que tengas una noche muy placentera.",
    notaImagen: "[MÚSICA] Canción: I Wanna Be Yours",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 36,
    categoria: "Silencio bonito",
    icono: "🖤",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. Hoy no tengo mucho que decir, y aun así quería escribirte, aunque sea poco.",
    poema: [
      "Hay silencios que incomodan y hay silencios que se sienten completos, y los que tengo contigo son de los segundos.",
      "No siempre hace falta llenar todo con palabras."
    ],
    detalle: "Gracias por los silencios cómodos que hemos tenido.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Buenas noches, en un silencio bonito, pensando en ti.",
    notaImagen: "[PARA TI] otra foto de sus libros o de una biblioteca bonita.",
    notaCancion: "[PARA TI] algo con más intensidad, tipo banda sonora dramática."
  },

  {
    dia: 37,
    categoria: "Bonus privado",
    icono: "🍷",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. El mensaje de hoy viene con contenido extra que normalmente me guardo para ocasiones especiales.",
    poema: [
      "Hay pensamientos que quedan fuera del resumen diario, como escenas que se cortan del final pero siguen existiendo en algún lado.",
      "Este es uno de esos: pendiente de estreno, en persona, sin apuro."
    ],
    detalle: "Cóbrame ese extra cuando quieras; tengo buena memoria para estas cosas. Incluye besos sin mirar el reloj y una sorpresa que prefiero reservar para cuando estemos cerca. Y no ayuda que todavía recuerde tus miradas, tus manos y esa forma tuya de acercarte como si supieras exactamente lo que provocabas. Hay recuerdos que vuelven con una facilidad peligrosa… y este es uno de ellos.",
    buenasNoches: "Buenas noches, con el contenido extra todavía guardado, esperando su momento.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 38,
    categoria: "Volver a empezar",
    icono: "🌺",
    tono: "filosofica",
    color: { principal: "#d94fb0", suave: "#ffd6f0", oscuro: "#26071c" },
    buenosDias: "Buenos días. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Cada día es una oportunidad de volver a empezar, incluso en algo que ya va bien.",
    poema: [
      "A veces volver a empezar no significa borrar lo vivido; significa mirarlo con más ternura, aprender de lo que dolió y abrir una ventana donde antes solo veíamos pared.",
      "Si algo quiero cuidar contigo es esa libertad de encontrarnos de nuevo, incluso después de un día torcido, sin fingir que nunca nos equivocamos."
    ],
    detalle: "Si hoy pudieras regalarte un comienzo pequeño, ¿cuál sería? Puede ser ordenar un rincón, retomar algo que extrañas o simplemente darte permiso de descansar. No hace falta resolver la vida en una mañana.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, listo para empezar de nuevo mañana.",
    notaImagen: "[PARA TI] otra foto de orquídeas.",
    notaCancion: "[PARA TI] algo elegante, tipo bolero."
  },

  {
    dia: 39,
    categoria: "Canción bajo la lluvia",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. Letras nostálgicas y hermosas para empezar la mañana con calma.",
    poema: [
      "La distancia tiene sus maneras de hacerse notar:",
      "una silla vacía, una hora lenta, una canción que de pronto lleva tu nombre."
    ],
    detalle: "Si hoy la mañana se te hace larga, haz una pausa, respira hondo y piensa que te mando un abrazo de esos que empiezan en los hombros y terminan aflojando todas las preocupaciones.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Descansa rico, nos leemos mañana.",
    notaImagen: "[MÚSICA] Canción: Colapso",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 40,
    categoria: "Corpse Bride",
    icono: "🖤",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Hoy va una recomendación con estética oscura pero corazón dulce, justo tu estilo.",
    poema: [
      "Es sobre un compromiso accidental en el mundo de los muertos, y termina siendo, sin que uno lo espere, una historia sobre elegir bien a quién amar.",
      "Se llama 'Corpse Bride', de Tim Burton. Visualmente es una belleza."
    ],
    detalle: "Encaja perfecto con esos días de vibra oscura-romántica que a veces nos dan.",
    buenasNoches: "Buenas noches, con esa estética bonita-oscura todavía en la cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 41,
    categoria: "Canción al volante",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. Ritmo urbano para mantener arriba la energía en la recta final.",
    poema: [
      "Si el camino se llena de luces y de ruido,",
      "yo igual me quedo con el brillo tranquilo de tus ojos."
    ],
    detalle: "En medio de tus vueltas, regálate diez minutos sin pantalla ni pendientes. No tienes que ganarte el descanso: también lo mereces en mitad del día.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Que descanses profundamente.",
    notaImagen: "[MÚSICA] Canción: Ojitos Lindos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 42,
    categoria: "Dorado",
    icono: "✨",
    tono: "amor",
    color: { principal: "#d4af37", suave: "#f7e8b0", oscuro: "#241c04" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. Hoy el día se viste de tu color favorito: dorado, como ese brillo que sabes llevar hasta en los detalles más pequeños.",
    poema: [
      "El dorado no necesita competir con el sol; basta un destello para que la mirada lo encuentre.",
      "Ojalá nunca olvides que tu luz no depende de que todos los días salgan bien. También eres valiosa cuando estás cansada, callada o simplemente no tienes ganas de brillar."
    ],
    detalle: "Si hoy te provoca, ponte un detalle dorado: unos aretes, un anillo o algo pequeño que te guste. Y cuando lo veas, acuérdate de que no tienes que hacer nada extraordinario para merecer que te miren con cariño.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, que sigas brillando hasta en sueños.",
    notaImagen: "[PARA TI] algo dorado que le guste: joyería, ropa, detalles.",
    notaCancion: "[PARA TI] algo con brillo, animado."
  },

  {
    dia: 43,
    categoria: "Tema principal",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. ¡Llegamos al día 43 de este primer calendario! Y lo celebramos con buena música.",
    poema: [
      "Cuarenta y tres pequeñas puertas abiertas,",
      "y detrás de cada una, una canción, una risa o una forma nueva de decir: aquí estoy."
    ],
    detalle: "Hoy elige una de las canciones que ya escuchaste en este recorrido y cuéntame qué recuerdo o imagen te despierta. Quiero saber cuáles se te quedan viviendo por dentro.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Descansa profundamente, amor.",
    notaImagen: "[MÚSICA] Canción: Colapso",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 44,
    categoria: "Costumbre",
    icono: "☁️",
    tono: "amor",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Hoy quiero hablar de algo que no se nota mucho pero sostiene todo: la costumbre buena.",
    poema: [
      "Hay costumbres que nos apagan porque se hacen por inercia, y otras que nos sostienen porque todavía las elegimos.",
      "Me gusta imaginar que lo nuestro pueda parecerse a ese café que uno prepara sin pensarlo, pero disfruta de verdad cada vez que lo tiene entre las manos."
    ],
    detalle: "Cuéntame una costumbre pequeña que te dé paz: una canción al llegar a casa, cierta forma de tomar el café o ese ratito en que por fin puedes respirar. Quiero conocer esos rituales que hacen tu mundo más tuyo.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, con la costumbre de pensarte intacta.",
    notaImagen: "[PARA TI] una foto de un cielo bonito, nubes, un atardecer.",
    notaCancion: "[PARA TI] algo soñador, tranquilo."
  },

  {
    dia: 45,
    categoria: "Crash Landing on You",
    icono: "🪂",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Sé que te gustan los k-dramas, así que hoy va una recomendación que probablemente ya conoces, pero por si acaso.",
    poema: [
      "A veces la vida cambia de rumbo sin pedir permiso y nos deja frente a alguien que jamás habríamos imaginado encontrar. 'Crash Landing on You' juega con esa idea entre risas, ternura y momentos que aprietan el corazón.",
      "Quiero recomendártela porque sé que te gustan los k-dramas, y porque me gustaría descubrir contigo cuál de sus personajes nos termina conquistando."
    ],
    detalle: "Si la empezamos, que sea con algo rico, una manta y permiso para decir «un capítulo más». Y si ya la viste, elige tu escena favorita: quiero saber cuál te hizo quedarte pensando después.",
    buenasNoches: "Buenas noches. Ojalá hoy sueñes con historias bonitas y mañana despiertes con ganas de una nueva.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 46,
    categoria: "Constancia",
    icono: "🌹",
    tono: "amor",
    color: { principal: "#d81e3e", suave: "#ffc2ce", oscuro: "#2b0508" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. No soy de grandes gestos todo el tiempo, pero sí soy constante, y eso también cuenta.",
    poema: [
      "No quiero que el cariño sea un espectáculo que deslumbre un día y se olvide al siguiente.",
      "Prefiero que se parezca a una luz encendida al volver a casa: discreta, fiel y presente, incluso cuando nadie está mirando."
    ],
    detalle: "Hoy piensa en un gesto sencillo que te haga sentir acompañada. Puede ser una llamada, que recuerden algo que dijiste o que te dejen descansar. Esas pequeñas formas de estar también merecen celebrarse.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Buenas noches, constante, como cada noche.",
    notaImagen: "[PARA TI] otra foto de rosas.",
    notaCancion: "[PARA TI] algo romántico, clásico."
  },

  {
    dia: 47,
    categoria: "Aplausos",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Un estilo único que atrapa desde el primer acorde de bajo.",
    poema: [
      "Hay canciones que parecen escritas para decir lo que uno no se atreve a pronunciar de frente.",
      "Si alguna vez el mundo se te vuelve demasiado ruidoso, quisiera que supieras que conmigo no tienes que fingir fortaleza: podemos sentarnos un rato, respirar y dejar que pase la tormenta."
    ],
    detalle: "Guarda esta canción para una tarde tranquila. Escúchala sin hacer nada más y fíjate qué verso se te queda; quizá después podamos contarnos por qué nos tocó justo ese.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Que el descanso de esta noche sea reparador y silencioso.",
    notaImagen: "[MÚSICA] Canción: I Wanna Be Yours",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 48,
    categoria: "A puerta cerrada",
    icono: "🗝️",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hay temas que prefiero hablar contigo sin que la pantalla se interponga.",
    poema: [
      "No es que no confíe en el mensaje de texto, es que hay cosas que suenan mejor bajito, cerca, sin la distancia de por medio.",
      "Anota el tema pendiente. Cuando estemos solos, retomamos justo ahí."
    ],
    detalle: "La lista de temas pendientes ya no es tan corta. Hay conversaciones que quiero tener con la puerta cerrada y tu sonrisa a pocos centímetros de la mía. Y también están esos recuerdos guardados en fotos y videos que son solo nuestros: a veces basta imaginar uno para volver a sentir tu cercanía. No hay afán por hablar de todo ahora; algunas cosas merecen una tarde tranquila, miradas cómplices y la confianza de saber que ambos queremos estar ahí.",
    buenasNoches: "Buenas noches, con la conversación pendiente todavía guardada bajo llave.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 49,
    categoria: "Letra que falta",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Folclor y modernidad unidos en una letra hermosa.",
    poema: [
      "No todo lo que crece necesita prisa; algunas cosas encuentran su forma mientras las cuidamos sin apretarlas.",
      "Me gusta pensar que el cariño también tiene su propio compás: a veces avanza, a veces descansa, pero sigue encontrando maneras de acercarnos."
    ],
    detalle: "La canción de hoy tiene una mezcla de raíces y frescura que invita a escucharla con calma. Cuando la pongas, fíjate qué parte te hace detenerte; me gustaría conocer qué escuchaste tú ahí.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Que la noche te abrace bonito.",
    notaImagen: "[MÚSICA] Canción: Tú Sí Sabes Quererme",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 50,
    categoria: "Goblin",
    icono: "⚔️",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Otra recomendación de k-drama, esta vez con toque fantástico y bastante melancólico.",
    poema: [
      "Hay historias que preguntan cuánto puede cambiar una vida cuando aparece alguien capaz de devolverle sentido al tiempo. 'Goblin' mezcla lo fantástico con una melancolía preciosa, de esas que se quedan flotando incluso cuando termina el capítulo.",
      "Quiero recomendártela por su atmósfera, por sus silencios y por esa manera de hacer que lo imposible se sienta cercano."
    ],
    detalle: "Si la vemos, quiero que elijamos una noche sin afán. Después podemos hablar de qué pesa más en la historia: el destino, las promesas o la decisión de quedarse.",
    buenasNoches: "Buenas noches, con ganas de quedarme un poco más, como en la serie.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 51,
    categoria: "Recuerdos",
    icono: "📸",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy pensé en todo lo que quiero que quede guardado de nosotros.",
    poema: [
      "No quiero que los recuerdos sean únicamente las grandes fechas con ropa bonita y sonrisas preparadas.",
      "También quiero guardar la luz que entró por una ventana, una comida improvisada, una risa que salió borrosa en la foto y esos días que parecían no tener nada especial hasta que se volvieron nuestros."
    ],
    detalle: "Hoy guarda una foto de algo pequeño que te haya gustado: una sombra bonita, el cielo, tu café o cualquier tontería que te haya hecho detenerte. Si quieres, la sumamos a nuestra colección de cosas que merecen quedarse.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Buenas noches, otro recuerdo más guardado.",
    notaImagen: "[PARA TI] una foto de ustedes dos o de un recuerdo bonito.",
    notaCancion: "[PARA TI] algo nostálgico."
  },

  {
    dia: 52,
    categoria: "Ojitos Lindos",
    icono: "👀",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Hoy quiero hablarte de una canción sobre encontrar consuelo en la mirada de alguien, incluso en los días tristes.",
    poema: [
      "A veces una mirada consigue hacer lo que no pudieron todos los consejos: recordarnos que todavía hay algo bonito esperándonos.",
      "Pienso en tus ojos y en esa manera tan tuya de mirar, y me dan ganas de guardar un instante más, de esos en los que el mundo sigue andando pero uno quisiera quedarse quieto."
    ],
    detalle: "Se llama 'Ojitos Lindos', de Bad Bunny y Bomba Estéreo. Escúchala y dime si hay una parte que te haga sonreír sin darte cuenta; yo ya tengo una sospecha de por qué me gusta tanto.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, con tus ojitos lindos todavía en la cabeza.",
    notaImagen: "[MÚSICA] Canción: Ojitos Lindos",
    notaCancion: "[PARA TI] canción real: 'Ojitos Lindos' - Bad Bunny & Bomba Estéreo."
  },

  {
    dia: 53,
    categoria: "Volumen alto",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Un recordatorio musical de que el cariño cruza cualquier distancia.",
    poema: [
      "Hay kilómetros que se miden en mapas y otros que se sienten en las horas que faltan para un abrazo.",
      "Pero también hay canciones que hacen un puente por unos minutos: suenan, nos encuentran y nos recuerdan que la distancia no tiene por qué quedarse con toda la historia."
    ],
    detalle: "Ponla cuando tengas un momento y, si te nace, mándame solo la palabra que mejor describa lo que te hizo sentir. No hace falta una explicación larga; a veces una palabra abre una conversación entera.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Que descanses, soñando con lo que viene.",
    notaImagen: "[MÚSICA] Canción: Sigo Extrañándote",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 54,
    categoria: "Sorpresas",
    icono: "🎁",
    tono: "amor",
    color: { principal: "#d1467f", suave: "#ffc9dd", oscuro: "#26060f" },
    buenosDias: "Buenos días. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Hoy quiero que estés atenta a algo pequeño.",
    poema: [
      "La sorpresa más bonita no siempre viene envuelta: a veces es encontrar tiempo para algo que llevabas días posponiendo, recibir una palabra que necesitabas o descubrir que todavía puedes ilusionarte con algo pequeño.",
      "Ojalá hoy la vida te guiñe el ojo de alguna manera inesperada."
    ],
    detalle: "Regálate un gusto sencillo sin esperar una ocasión: tu postre favorito, una canción a todo volumen o diez minutos haciendo absolutamente nada. Si pasa algo bonito, quiero que me cuentes cuál fue la sorpresa.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Buenas noches, con una sorpresa pequeña cumplida, espero.",
    notaImagen: "[PARA TI] algo sorpresa que le tengas preparado.",
    notaCancion: "[PARA TI] algo divertido, inesperado."
  },

  {
    dia: 55,
    categoria: "Favorito",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy quiero hablarte de una canción bien simple: la de ser el favorito de alguien.",
    poema: [
      "Hay una canción de Camilo que habla de eso, de ser la persona favorita de alguien, sin necesidad de más explicación.",
      "Tú eres mi favorita, así de simple, así de claro."
    ],
    detalle: "Se llama 'Favorito', de Camilo. Me gusta la idea de elegirnos con cariño y libertad, sin convertirlo en una competencia ni pedir respuestas por compromiso. Si esta canción te hace pensar en alguien, me encantará saber qué significa para ti.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches, mi favorita, como siempre.",
    cancionUrl: "https://www.youtube.com/watch?v=2mY7AFTtYwQ",
    notaImagen: "[MÚSICA] Canción: Favorito",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 56,
    categoria: "Bridgerton",
    icono: "🎻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy va una serie de época, de esas con vestidos elegantes y tensión romántica que se estira episodios enteros.",
    poema: [
      "Hay épocas en las que una mirada desde el otro lado del salón podía decir más que una carta entera. 'Bridgerton' juega con esa tensión: lo que se desea, lo que se calla y todo lo que se esconde detrás de los buenos modales.",
      "Me gustaría verla contigo para comentar los vestidos, las miradas y, por supuesto, tomar partido por nuestros personajes favoritos."
    ],
    detalle: "Plan de sofá: algo rico para tomar, una manta y libertad absoluta para pausar cuando tengamos una teoría o un comentario que no pueda esperar al final del capítulo.",
    buenasNoches: "Buenas noches, con miradas de época todavía en la cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 57,
    categoria: "Permanencia",
    icono: "⏳",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Hoy quiero hablar de tiempo, del que ya pasó y del que planeo seguir sumando contigo.",
    poema: [
      "El tiempo no siempre se nota en las fechas; a veces aparece en la confianza que crece, en las bromas que ya no necesitan explicación y en la tranquilidad de poder ser uno mismo.",
      "No espero que todos los días sean memorables. Me importa más que, incluso en los normales, encontremos algo que valga la pena cuidar."
    ],
    detalle: "Piensa en un momento sencillo que te gustaría repetir algún día. Puede ser una conversación, una comida o una tarde sin planes. Yo guardo varios de esos en la memoria.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Buenas noches, sumando un día más a esto que seguimos construyendo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 58,
    categoria: "Shuffle",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. Baladas intensas para cerrar los últimos días con sentimiento.",
    poema: [
      "No quiero prometerte un cielo sin tormentas; prefiero aprender a acercarte un paraguas, escucharte bajo la lluvia y respetar también cuando necesites caminar un tramo por tu cuenta.",
      "Que el amor sea un lugar donde descansar, no otra cosa que tengas que cargar."
    ],
    detalle: "Si hoy tienes muchas cosas encima, elige solo la siguiente que puedas resolver. Lo demás puede esperar un momento. No tienes que poder con todo al mismo tiempo.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Que la noche te traiga calma absoluta.",
    notaImagen: "[MÚSICA] Canción: Amor Completo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 59,
    categoria: "Lugares",
    icono: "🗺️",
    tono: "filosofica",
    color: { principal: "#5c7d99", suave: "#d4e3ee", oscuro: "#0d1a24" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Hoy pensé en todos los lugares que quiero conocer contigo.",
    poema: [
      "Quiero conocer lugares contigo, sí, pero también quiero conocer la forma en que los miras: qué paisaje te deja callada, qué calle te da curiosidad y en qué rincón te quedarías un rato más.",
      "El mapa puede llenarse de destinos; lo que vuelve especial el viaje son las historias que nos traemos de vuelta."
    ],
    detalle: "Añade un sitio a nuestra lista de pendientes, aunque todavía no sepamos cuándo iremos. Escribe también qué te gustaría hacer allí: caminar, probar algo rico, tomar fotos o simplemente sentarte a mirar.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Buenas noches, desde algún lugar imaginando el próximo destino.",
    notaImagen: "[PARA TI] una foto de un lugar que quieran visitar.",
    notaCancion: "[PARA TI] algo ambiental, para viajar con la mente."
  },

  {
    dia: 60,
    categoria: "Risas",
    icono: "😂",
    tono: "amor",
    color: { principal: "#f2a33d", suave: "#ffe0b0", oscuro: "#241a04" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, en automático, pensé en ti antes de pensar en cualquier pendiente del día. Hoy no hay poesía seria, hoy toca reírse.",
    poema: [
      "Hay risas que empiezan pequeñas y terminan contagiándolo todo; me gusta esa que se te escapa cuando intentas aguantarla y ya no puedes.",
      "Si pudiera guardar un sonido para los días grises, elegiría uno de esos momentos en que te ríes sin preocuparte por cómo te ves."
    ],
    detalle: "Reto del día: mándame el meme más absurdo que encuentres. No tiene que ser bueno; de hecho, cuanto más malo sea, más posibilidades tiene de ganarme.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Buenas noches, con la sonrisa todavía puesta, espero.",
    notaImagen: "[PARA TI] alguna foto graciosa de ustedes dos.",
    notaCancion: "[PARA TI] algo alegre, para el buen humor."
  },

  {
    dia: 61,
    categoria: "La Casa de Papel",
    icono: "🎭",
    tono: "filosofica",
    color: { principal: "#c22b2b", suave: "#f3b3b3", oscuro: "#1a0505" },
    buenosDias: "Buenos días. Hoy va una serie española que seguramente ya viste, pero siempre vale la pena repetir.",
    poema: [
      "Hay planes que parecen imposibles hasta que alguien se atreve a imaginarlos en voz alta. 'La Casa de Papel' convierte esa idea en una historia de alianzas, decisiones difíciles y personajes que nunca dejan de sorprender.",
      "Más que recomendarte repetirla completa, quiero saber qué personaje te parecía el más impredecible y en qué momento cambiaste de opinión sobre él."
    ],
    detalle: "Si ya la viste, elige un capítulo o una escena que volverías a mirar. Si no, la dejamos en nuestra lista para una noche de serie y teorías improvisadas.",
    buenasNoches: "Buenas noches, planeando el próximo maratón de series.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 62,
    categoria: "Rayando el Sol",
    icono: "☀️",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. Hoy quiero hablarte de una canción de rock en español sobre un amor tan intenso que se compara con el sol.",
    poema: [
      "Hay sentimientos que no saben quedarse quietos: se asoman en una canción, se mezclan con el ruido de la ciudad y vuelven cuando menos los llamas.",
      "Esta melodía tiene algo de eso. Me recuerda que extrañar también puede ser una forma de reconocer cuánto nos importa alguien, sin convertir la distancia en dueña de todo."
    ],
    detalle: "Se llama 'Rayando el Sol', de Maná. Escúchala y dime qué recuerdo te trae, o si hoy te suena distinto a como la habías escuchado antes.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Buenas noches, con esa intensidad todavía rayando, como el sol de la canción.",
    notaImagen: "[MÚSICA] Canción: Rayando el Sol",
    notaCancion: "[PARA TI] canción real: 'Rayando el Sol' - Maná."
  },

  {
    dia: 63,
    categoria: "Travesura",
    icono: "🍒",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días, cómplice. Hoy amanecí con ganas de sacar esa versión tuya que solo aparece cuando cree que nadie está mirando.",
    poema: [
      "Sabes exactamente de cuál hablo: la que se ríe distinto, la que se acerca sin avisar, la que no se comporta del todo.",
      "Esa es mi favorita, para que conste."
    ],
    detalle: "Sácala más seguido. Me encanta esa versión tuya que se ríe distinto y se acerca con intención. Hoy acepto cualquier travesura que nos haga sonreír a los dos. Y todavía recuerdo aquella noche en que el plan era jugar, pero entre miradas y besos terminamos olvidándonos por completo de la partida. Si alguna vez repetimos la escena, que sea porque a los dos nos nace y tenemos ganas de dejar el juego en pausa otra vez.",
    buenasNoches: "Buenas noches, traviesa. Mañana seguimos con esto, sin prisa por terminarlo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 64,
    categoria: "Cómo Te Atreves",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. El café todavía está humeando cuando ya estoy pensando en qué decirte hoy. Hoy quiero hablarte de una canción sobre lo mucho que se extraña a alguien cuando no está.",
    poema: [
      "Hay canciones que convierten la ausencia en una pregunta que se queda dando vueltas: cómo alguien puede irse y dejar tanto ruido en el silencio.",
      "Esta tiene ese reclamo medio dolido, medio inevitable. A mí me gusta escucharla y pensar que lo bonito es poder decir lo que uno siente antes de que se vuelva una distancia."
    ],
    detalle: "Se llama 'Cómo Te Atreves', de Morat. Cuando la escuches, dime si te gana más el ritmo o la historia que cuenta.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, sin nada que reclamarte, todo bien como está.",
    notaImagen: "[MÚSICA] Canción: Cómo Te Atreves",
    notaCancion: "[PARA TI] canción real: 'Cómo Te Atreves' - Morat."
  },

  {
    dia: 65,
    categoria: "Complicidad",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días, cómplice. Hoy quiero recordarte que lo nuestro tiene registros distintos, y todos son igual de reales.",
    poema: [
      "Podemos hablar de planes serios un minuto y al siguiente decir algo que solo los dos entendemos, sin que ninguno le reste valor al otro.",
      "Esa mezcla es exactamente lo que más disfruto de esto."
    ],
    detalle: "Gracias por dejarme mostrarte todas mis versiones, no solo la presentable. Me gusta que podamos pasar de una conversación seria a una broma que solo nosotros entendemos. Y si hoy me ves distraído, quizá mi cabeza se fue a una de esas noches nuestras en las que el reloj avanzaba y ninguno tenía prisa por separarse. Hay recuerdos que todavía saben acercarme a ti con solo pensarlos.",
    buenasNoches: "Buenas noches, cómplice, con ganas de todas esas versiones de nosotros otra vez.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 66,
    categoria: "Coro improvisado",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Antes de revisar cualquier otra cosa en el teléfono, ya estaba escribiéndote esto. Una melodía dulce para arrancar la mañana con una sonrisa.",
    poema: [
      "No creo que dos personas tengan que llegar incompletas para encontrarse; cada quien trae su propio mundo, sus canciones y sus caminos.",
      "Lo bonito es cuando esos mundos se cruzan y aparece una melodía nueva, una que ninguno habría podido tocar por separado."
    ],
    detalle: "La canción de hoy se llama 'La Mitad'. Escúchala pensando en lo que significa compartir la vida sin dejar de ser uno mismo; esa es la clase de compañía que quiero seguir construyendo.",
    buenasNoches: "Hay noches que se sienten largas y noches que se sienten cortas, y esta, contigo en la cabeza, se sintió de las buenas. Descansa profundamente, amor.",
    notaImagen: "[MÚSICA] Canción: La Mitad",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 67,
    categoria: "Business Proposal",
    icono: "💼",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Otro k-drama, esta vez de esos con tensión y comedia mezcladas de forma perfecta.",
    poema: [
      "A veces un encuentro que parecía una obligación termina convirtiéndose en el comienzo de una historia inesperada. 'Business Proposal' mezcla enredos, humor y esa química que se nota incluso cuando los protagonistas intentan disimularla.",
      "Te la recomiendo porque tiene justo esa ligereza que invita a decir «uno más» y porque sospecho que nos daría tema para comentar cada mirada."
    ],
    detalle: "Plan: un capítulo por ahora, algo rico y un lugar cómodo. Aunque te advierto que recuerdo demasiado bien tu expresión cuando levantabas la mirada mientras yo jugaba en el computador; me costaba muchísimo seguir pendiente de la pantalla. Si la serie consigue distraerme tanto como tú, ya será bastante.",
    buenasNoches: "Buenas noches, con ganas de ese maratón de capítulos, abrazados.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 68,
    categoria: "Ritmo propio",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Acordes luminosos para arrancar el día con una sonrisa.",
    poema: [
      "No todas las canciones necesitan subir el volumen para quedarse; algunas llegan despacio, como la luz amarilla que entra por la ventana al final de la tarde.",
      "Así hay personas que acompañan sin ocuparlo todo: no borran lo difícil, pero hacen que uno encuentre un ritmo más amable para atravesarlo."
    ],
    detalle: "Hoy no te deseo un día perfecto; te deseo uno que tenga al menos un momento que sea completamente tuyo. Si aparece, guárdalo como quien guarda una canción favorita.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Cierra los ojos y descansa con paz.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 69,
    categoria: "Auriculares compartidos",
    icono: "🎧",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Anoche imaginé algo simple: los dos compartiendo un solo audífono, tan cerca que la música casi sobra.",
    poema: [
      "Compartir un audífono obliga a acercarse un poquito: el hombro encuentra el hombro, la canción se vuelve de los dos y hasta el silencio parece llevar el mismo compás.",
      "Quiero esa escena contigo, pero sospecho que me costaría seguir la letra si te tengo tan cerca."
    ],
    detalle: "Trae tus audífonos la próxima vez; yo pongo la canción. Y si terminamos escuchando menos de lo previsto porque nos distraemos con una mirada o un beso, tampoco voy a reclamar. Todavía recuerdo tu sonrisa, tu piel junto a la mía y aquella noche en que el resto del mundo dejó de importarnos. Me gusta que esos recuerdos sean nuestros y que lo que venga también lo elijamos juntos.",
    buenasNoches: "Buenas noches, todavía imaginando esa cercanía tan simple.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 70,
    categoria: "Unplugged",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. Baladas intensas para empezar el día con los sentimientos al tope.",
    poema: [
      "Hay canciones que no piden promesas imposibles; solo nos recuerdan que el cariño puede cruzar una distancia sin dejar de respetar el espacio de cada uno.",
      "Si pudiera elegir una forma de acompañarte, sería esa: estar cerca cuando me quieras cerca y celebrar también cada paso que das por tu cuenta."
    ],
    detalle: "Guarda esta canción para un momento en que quieras escuchar algo con calma. Ojalá te deje una sensación bonita, como una luz encendida al final de un día largo.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Que duermas rico.",
    notaImagen: "[MÚSICA] Canción: Amor Completo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 71,
    categoria: "Antojo",
    icono: "🍓",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hoy desperté con un antojo que ningún desayuno va a poder resolver.",
    poema: [
      "Hay antojos que se calman con comida y hay otros que solo se calman con una persona específica cerca, sin sustitutos posibles.",
      "Hoy es exactamente ese segundo tipo, y no tengo intención de disimularlo."
    ],
    detalle: "Anótalo: te debo consentirte como corresponde, sin apuro, cuando estemos cerca. Y si el antojo eres tú, ya sabes que me cuesta conformarme con imaginarlo toda la noche. A veces vuelvo mentalmente a nuestras fotos y videos, no solo por la imagen, sino por todo lo que hay detrás: la confianza, las risas y esa complicidad que vuelve a encenderme la memoria. Lo demás prefiero guardarlo para cuando estemos juntos y los dos tengamos ganas.",
    buenasNoches: "Buenas noches, con el antojo todavía sin resolver.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 72,
    categoria: "Veinte Poemas de Amor",
    icono: "📕",
    tono: "amor",
    color: { principal: "#d81e3e", suave: "#ffc2ce", oscuro: "#2b0508" },
    buenosDias: "Buenos días. Hoy quiero recomendarte un libro que seguramente ya conoces, pero que nunca sobra releer.",
    poema: [
      "Hay libros que uno abre buscando palabras y termina encontrando una emoción que no sabía cómo nombrar. En estos poemas conviven el deseo, la ausencia, la ternura y esa melancolía que a veces acompaña al amor.",
      "Quiero recomendarte 'Veinte poemas de amor y una canción desesperada', de Pablo Neruda, para leerlo sin prisa, dejando que cada texto tenga su propio silencio."
    ],
    detalle: "Si te animas, elige un poema y léelo en un momento tranquilo. No tienes que buscarle una explicación; cuéntame qué imagen o qué verso se te quedó dando vueltas. Me gustaría escuchar tu lectura, no una respuesta de libro.",
    buenasNoches: "Buenas noches, con ganas de leer poesía contigo en voz alta algún día.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 73,
    categoria: "Bellacoso",
    icono: "🎶",
    tono: "hot",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción bastante directa sobre el deseo, sin vueltas ni disculpas.",
    poema: [
      "Hay una canción de Residente y Bad Bunny que habla del deseo de una forma bien directa, sin pena, como algo normal entre dos personas que se gustan.",
      "Hoy tenía ganas de ser así de directo también."
    ],
    detalle: "Se llama 'Bellacoso', de Residente y Bad Bunny. Tiene un ritmo descarado y habla del deseo sin olvidar que tiene que ser compartido. La canción puede poner el ambiente; lo que hagamos con esa energía lo decidimos los dos. Y sí, recuerdo que una partida contigo nunca era solamente una partida: aparecía una mirada, una provocación o un beso y el plan cambiaba por completo. Todavía me gusta pensar en esa complicidad.",
    buenasNoches: "Buenas noches, directo y sin pena, como siempre debería ser esto.",
    cancionUrl: "https://www.youtube.com/watch?v=46rJ4y2kdow",
    notaImagen: "[MÚSICA] Canción: Bellacoso",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 74,
    categoria: "Mañana contigo",
    icono: "🧣",
    tono: "amor",
    color: { principal: "#7d8fa6", suave: "#dbe4ee", oscuro: "#131a22" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Hoy no pienso en el mañana lejano, pienso en el mañana cercano, el de mañana mismo, contigo.",
    poema: [
      "A veces el futuro se vuelve demasiado grande cuando lo miramos de lejos; por eso me gustan las promesas pequeñas, las que caben en el día que viene.",
      "Un mensaje, una conversación, una risa que nos encuentre sin planearla. También ahí se construye algo bonito."
    ],
    detalle: "Mañana quiero volver a encontrarte por aquí. Y si el día se pone complicado, no pasa nada: que este espacio sea una pausa amable, nunca una obligación.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Buenas noches, hasta mañana, contigo de nuevo.",
    notaImagen: "[PARA TI] otra foto de un día cómodo y relajado.",
    notaCancion: "[PARA TI] algo suave, para no hacer nada de fondo."
  },

  {
    dia: 75,
    categoria: "Die For You",
    icono: "🎵",
    tono: "hot",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción sobre la devoción que a veces da un poco de miedo admitir.",
    poema: [
      "Hay canciones que llevan el sentimiento hasta el extremo, como si el corazón no conociera los matices. A mí me interesa más lo que queda cuando baja la intensidad: la decisión cotidiana de cuidarnos y seguir eligiéndonos con libertad.",
      "Esta canción me hace pensar en ti, pero también me recuerda que el cariño más bonito no exige sacrificios imposibles; se demuestra estando presente."
    ],
    detalle: "Se llama 'Die For You', de The Weeknd. Y sí, también me recuerda cómo se te veía la carita de noche: yo podía tener mil cosas abiertas en el PC, pero ninguna conseguía competir contigo. Todavía me da risa lo fácil que era perder el hilo cuando estabas cerca.",
    buenasNoches: "Buenas noches, con toda esa intensidad todavía despierta.",
    cancionUrl: "https://www.youtube.com/watch?v=gSo0YiGPgHk",
    notaImagen: "[MÚSICA] Canción: Die For You",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 76,
    categoria: "La Reina",
    icono: "👑",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días, reina. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Hoy quiero hablarte de una canción sobre tratar a alguien como se merece, incluso cuando sabe cuidarse sola.",
    poema: [
      "Ser fuerte no significa no necesitar ternura; saber cuidarse sola tampoco quita las ganas de que alguien tenga un detalle bonito.",
      "Quiero admirar tu independencia sin dejar de consentirte, escucharte y recordarte que no tienes que poder con todo para merecer cariño."
    ],
    detalle: "Se llama 'La Reina', de Maluma. Hoy el guiño es sencillo: que te acuerdes de que puedes con muchas cosas, pero no tienes por qué hacerlo todo sola.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Buenas noches, reina. Descansa como te mereces.",
    notaImagen: "[MÚSICA] Canción: La Reina",
    notaCancion: "[PARA TI] canción real: 'La Reina' - Maluma."
  },

  {
    dia: 77,
    categoria: "El Amor en los Tiempos del Cólera",
    icono: "🌹",
    tono: "amor",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hoy va una recomendación de un colombiano que sabía escribir sobre el amor mejor que casi nadie.",
    poema: [
      "Hay historias que atraviesan décadas y aun así no consiguen quedarse quietas dentro de una sola idea del amor. Esta novela de Gabriel García Márquez invita a pensar en la espera, la memoria y las decisiones que hacemos con el paso del tiempo.",
      "Se llama 'El amor en los tiempos del cólera'. No quiero venderte la espera como prueba de amor; me interesa más todo lo que la historia permite conversar sobre el tiempo y las formas de querer."
    ],
    detalle: "Si algún día te animas a leerla, podemos ir comentando lo que te provoque, sin afán de terminarla. También vale empezar por un capítulo y dejar que el libro nos encuentre a nuestro ritmo.",
    buenasNoches: "Buenas noches, creyendo un poco más en los tiempos correctos, gracias a este libro.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 78,
    categoria: "Morado",
    icono: "💜",
    tono: "amor",
    color: { principal: "#7b4fd1", suave: "#dccafc", oscuro: "#160a2b" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. Sé que el morado es tuyo, así que hoy el día también lo es.",
    poema: [
      "El morado tiene algo de atardecer: guarda un poco de la calma del cielo y un poco del fuego que todavía no quiere irse.",
      "Me recuerda a esa mezcla tuya de dulzura y carácter, de serenidad y determinación. No tienes que escoger una sola versión de ti; todas merecen su espacio."
    ],
    detalle: "Si hoy te provoca, usa algo morado, aunque sea un detalle pequeño. Y si no, elige cualquier color que te haga sentir bonita y cómoda; lo importante es que lo lleves porque te gusta a ti.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Buenas noches. Que sueñes en tu color favorito.",
    notaImagen: "[PARA TI] algo morado que te guste, ropa, flores, lo que sea.",
    notaCancion: "[PARA TI] algo con ese mismo vibe: suave pero con carácter."
  },

  {
    dia: 79,
    categoria: "Lo que no se dice",
    icono: "🏖️",
    tono: "filosofica",
    color: { principal: "#2ea3a3", suave: "#c3f0ee", oscuro: "#062020" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Hay cosas que siento y que casi nunca digo en voz alta, y hoy quería nombrar una.",
    poema: [
      "Hay palabras que se quedan esperando el momento perfecto y, mientras tanto, el cariño sigue haciendo fila detrás de ellas.",
      "Hoy no quiero esconderlo en una indirecta: me importas. Y quiero aprender a demostrarlo mejor, no solo cuando encuentro una frase bonita, también en la manera en que te escucho y te trato."
    ],
    detalle: "Hoy voy a intentar decir con más claridad algo que normalmente doy por entendido. Si tú también tienes una palabra guardada, aquí hay espacio para decirla sin presión.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Buenas noches, con algo importante ya dicho, por fin.",
    notaImagen: "[PARA TI] otra foto de playa o mar.",
    notaCancion: "[PARA TI] algo costero, relajado."
  },

  {
    dia: 80,
    categoria: "Siguiente canción",
    icono: "🎵",
    tono: "filosofica",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy estamos a un paso de llegar a un número redondo en este recorrido. Me da ternura pensar en todas las canciones, ideas y pequeños gestos que han ido llenando estas tarjetas.",
    poema: [
      "Cada canción fue una ventana distinta,",
      "y detrás de algunas todavía queda luz encendida."
    ],
    detalle: "Mañana llegamos a un pequeño hito. Si te apetece, elige una canción de las que han sonado hasta ahora; me gustaría saber cuál merece quedarse en nuestra memoria y por qué.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Que duermas de la mejor manera.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 81,
    categoria: "Películas",
    icono: "🎬",
    tono: "amor",
    color: { principal: "#c22b2b", suave: "#f3b3b3", oscuro: "#1a0505" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. Hoy quiero proponerte una noche de películas, aunque sea en la imaginación por ahora.",
    poema: [
      "Quiero conocer las historias que te hacen reír hasta olvidar el tiempo, las que te dejan llorando con los créditos y las que volverías a ver aunque ya sepas cada diálogo.",
      "No se trata solo de escoger una película: me ilusiona compartir ese pequeño mundo contigo, escuchar tus comentarios y descubrir qué escenas te llegan al corazón."
    ],
    detalle: "Hagamos una lista compartida de películas pendientes. Cada uno añade tres: una para reír, una para emocionarse y una que el otro probablemente no elegiría por sí solo. Así también nos descubrimos.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Buenas noches, que tengas sueños con final feliz.",
    notaImagen: "[PARA TI] una foto de una noche de películas, o del póster de alguna que le guste.",
    notaCancion: "[PARA TI] alguna banda sonora que le guste."
  },

  {
    dia: 82,
    categoria: "Delta de Venus",
    icono: "🖋️",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy va una recomendación un poco más atrevida, para esos días donde el ánimo pide algo distinto.",
    poema: [
      "Es una colección de relatos eróticos escritos con una prosa cuidada, nada vulgar, más bien sugerente y literaria.",
      "Se llama 'Delta de Venus', de Anaïs Nin. De esos libros que se leen despacio, sin apuro."
    ],
    detalle: "No es una lectura para correr; tiene una prosa sugerente que invita a detenerse. Si algún día te apetece, podemos leer un fragmento juntos y conversar sobre lo que despierta, sin obligación de seguir ni de llegar a ningún lado. Y hay noches que todavía se me repiten en la cabeza: la música bajita, el juego olvidado, tus besos y esa sensación de que no hacía falta estar en ningún otro lugar.",
    buenasNoches: "Buenas noches, con ganas de una lectura así de sugerente pronto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 83,
    categoria: "Gratitud",
    icono: "🙏",
    tono: "amor",
    color: { principal: "#e08fa0", suave: "#fcdbe3", oscuro: "#251015" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. Hoy no hay poema elaborado, solo quiero decir gracias.",
    poema: [
      "No quiero dar por sentado el tiempo que alguien decide compartir conmigo: cada mensaje leído, cada conversación y cada instante de atención tienen un valor que a veces se me queda corto agradecer.",
      "Gracias por abrir un espacio para estas palabras. Ojalá cada tarjeta te recuerde que detrás hubo imaginación, paciencia y muchas ganas de hacerte sonreír."
    ],
    detalle: "Hoy no te pido nada a cambio. Solo quería que supieras que valoro el tiempo que le dedicas a este pequeño universo.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Buenas noches, agradecido de tenerte.",
    notaImagen: "[PARA TI] algo que represente gratitud para ti.",
    notaCancion: "[PARA TI] algo tranquilo y sincero."
  },

  {
    dia: 84,
    categoria: "Bis merecido",
    icono: "🍒",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hay momentos que se disfrutan tanto que la mente ya empieza a planear la repetición antes de que termine el primero.",
    poema: [
      "Hay momentos que terminan y, aun así, dejan la sensación de que la historia todavía no ha dicho su última palabra.",
      "No voy a revelar cuál recuerdo tengo en mente; prefiero que esa sonrisa cómplice haga el trabajo de la explicación."
    ],
    detalle: "Si algún día quieres repetir uno de nuestros momentos favoritos, dímelo a tu manera. A veces una mirada y acercarse un poquito bastan para entenderse. Yo todavía recuerdo tus labios y cómo una noche tranquila podía convertirse en una memoria que vuelve sola. El bis solo tiene sentido si a los dos nos apetece.",
    buenasNoches: "Buenas noches, pensando en repeticiones pendientes.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 85,
    categoria: "Ligereza",
    icono: "🌞",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Contigo todo se siente más ligero, hasta los días pesados.",
    poema: [
      "No siempre desaparece el peso de un día difícil; a veces basta con que alguien se siente a nuestro lado para que podamos cargarlo de otra manera.",
      "Me gusta cuando hablar contigo vuelve el mundo un poco más respirable, y quiero ofrecerte esa misma calma cuando seas tú quien necesite una pausa."
    ],
    detalle: "Si hoy algo te pesa, no tienes que convertirlo en una historia bonita ni resolverlo de inmediato. Puedes contármelo, distraerte o simplemente descansar; cualquiera de esas opciones está bien.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, más liviano gracias a ti.",
    notaImagen: "[PARA TI] otra foto de girasoles o un atardecer.",
    notaCancion: "[PARA TI] algo alegre, para el buen ánimo."
  },

  {
    dia: 86,
    categoria: "Mirada",
    icono: "👀",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hay una forma en que a veces me miras que tiene un efecto que no debería tener tan temprano en el día.",
    poema: [
      "No hace falta que digas nada cuando me miras así. El mensaje ya llega completo, sin necesidad de palabras.",
      "Y yo, sin poder evitarlo, respondo exactamente como sabes que voy a responder."
    ],
    detalle: "Sabes perfectamente lo que provoca esa mirada. Si vuelves a mirarme así, probablemente se me olvide lo que estaba diciendo. Todavía recuerdo aquella partida: tú jugabas, yo me acercaba cada vez más y el control terminó siendo casi una excusa para quedarme a tu lado. Me gusta esa mezcla de provocación y confianza, siempre que los dos estemos en la misma sintonía.",
    buenasNoches: "Buenas noches, todavía pensando en esa mirada de hoy.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 87,
    categoria: "Casa",
    icono: "🏚️",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. No sé bien qué es un hogar, pero sé que se parece mucho a hablar contigo.",
    poema: [
      "Quizá un hogar no sea solamente una dirección; también puede ser la voz que reconoce nuestro cansancio, la risa que nos espera y el silencio donde no tenemos que fingir.",
      "Me gusta cuando contigo aparece un poco de esa sensación: no porque tengas que cargar con mi mundo, sino porque podemos compartirlo sin dejar de ser nosotros mismos."
    ],
    detalle: "¿Qué detalle convierte un lugar en hogar para ti: una luz encendida, un olor, una comida, una persona o una costumbre? Me gustaría conocer esa pequeña definición tuya.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Buenas noches, en casa, aunque sea a la distancia.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 88,
    categoria: "Poemas de Sabines",
    icono: "🕯️",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero recomendarte a un poeta mexicano que escribía sobre el amor sin adornos innecesarios, directo al hueso.",
    poema: [
      "Hay poetas que no intentan dejar el amor impecable: lo muestran con sus contradicciones, su hambre, sus dudas y su manera de desordenarnos.",
      "Quiero acercarte a Jaime Sabines, especialmente a 'Los amorosos', porque a veces una voz honesta nos encuentra justo donde no sabíamos que necesitábamos compañía."
    ],
    detalle: "Busca 'Los amorosos' cuando tengas un rato tranquilo. Léelo sin prisa y quédate con la imagen que más te mueva; después podemos compartir qué entendió cada uno. La poesía también se disfruta cuando no pensamos igual.",
    buenasNoches: "Buenas noches, con ganas de leer algo honesto y directo contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 89,
    categoria: "Futuro",
    icono: "🔭",
    tono: "amor",
    color: { principal: "#3f5fd1", suave: "#c9d3fa", oscuro: "#0a1030" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. Hoy quiero hablar un poco del futuro, sin miedo.",
    poema: [
      "No tengo dibujado cada detalle del futuro, y quizá eso sea lo más bonito: todavía hay espacio para sorprendernos, cambiar de idea y descubrir caminos que hoy ni imaginamos.",
      "Me ilusiona pensar en planes compartidos, pero también quiero que cada uno siga persiguiendo sus propios sueños. Que podamos acompañarnos sin hacernos pequeños."
    ],
    detalle: "Cuéntame uno de esos sueños que te emocionan aunque todavía no sepas cómo cumplirlos. No hace falta que tenga fecha ni plan perfecto; quiero conocer qué te enciende por dentro.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Buenas noches, soñando en la misma dirección.",
    notaImagen: "[PARA TI] algo que represente un sueño o meta en común.",
    notaCancion: "[PARA TI] algo inspirador."
  },

  {
    dia: 90,
    categoria: "Introspección",
    icono: "🍃",
    tono: "filosofica",
    color: { principal: "#3f8f5f", suave: "#c0e8cf", oscuro: "#0a1f11" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. Hoy amanecí más callado de lo normal, pensando en nosotros de una forma distinta.",
    poema: [
      "Mirar atrás no siempre sirve para contar cuánto hemos avanzado; a veces sirve para reconocer qué aprendimos, qué dejamos ir y qué cosas todavía nos hacen bien.",
      "Hoy me gusta pensar en lo que hemos compartido sin exigirle al recuerdo que todo haya sido perfecto. Lo valioso también crece con conversaciones honestas y pequeños ajustes."
    ],
    detalle: "Si te apetece, piensa en algo que hoy entiendas mejor que hace un tiempo. Puede ser sobre ti, sobre el cariño o sobre la vida. Me gusta la idea de seguir aprendiendo, incluso de las cosas pequeñas.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, en calma, pensando en lo bien que va esto.",
    notaImagen: "[PARA TI] otra foto de naturaleza, quizás de algún viaje o caminata.",
    notaCancion: "[PARA TI] algo orgánico, con sonidos naturales de fondo."
  },

  {
    dia: 91,
    categoria: "Vistas",
    icono: "🏞️",
    tono: "filosofica",
    color: { principal: "#5c7d99", suave: "#d4e3ee", oscuro: "#0d1a24" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. Hoy pensé en esos lugares tranquilos con vista bonita que tanto te gustan.",
    poema: [
      "Hay paisajes que invitan a hablar y otros que hacen que las palabras sobren. Me gustaría descubrir contigo ambos: el lugar donde nos contaríamos mil cosas y ese rincón donde bastaría compartir el silencio.",
      "A veces la mejor vista no es la que aparece en la fotografía, sino la persona con quien uno se detiene a mirarla."
    ],
    detalle: "Hagamos una lista de tres escenarios que te gustaría conocer: uno con montañas, uno junto al agua y uno que no se parezca a ninguno de los dos. No necesitamos reservar nada todavía; primero soñemos el recorrido.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Buenas noches, que tu mente viaje a algún lugar tranquilo.",
    notaImagen: "[PARA TI] una foto de un mirador o paisaje que le guste.",
    notaCancion: "[PARA TI] algo ambiental, de esas para contemplar."
  },

  {
    dia: 92,
    categoria: "Bajo volumen",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy quiero hablarte bajito, como se hablan las cosas que son solo entre dos personas.",
    poema: [
      "No todo necesita volumen alto para tener peso. Algunas frases suenan mejor casi en susurro, cerca del oído, sin prisa por terminar.",
      "Así quiero decirte lo de hoy: despacio, bajito, cerca."
    ],
    detalle: "Acércate cuando quieras que te lo repita en persona. Quiero escucharte decir mi nombre cerquita, de esa forma que hace que cualquier otra cosa pierda importancia. Todavía recuerdo esa mirada tuya que parecía decir más que cualquier mensaje; yo intentaba seguir con lo mío, pero tú ya me habías desconcentrado. Si vuelve a pasar, prefiero que nos demos el tiempo de disfrutarlo sin apuros y con las mismas ganas.",
    buenasNoches: "Buenas noches, con la voz todavía baja, pensando en ti.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 93,
    categoria: "Poemas de Benedetti",
    icono: "📗",
    tono: "amor",
    color: { principal: "#4fa66b", suave: "#c8ecd4", oscuro: "#0a2013" },
    buenosDias: "Buenos días. Hoy va un poeta uruguayo que escribía sobre el amor cotidiano, el de todos los días, no solo el de las grandes ocasiones.",
    poema: [
      "Hay una belleza especial en el amor que no necesita ponerse solemne para ser profundo: el que sabe reírse, acompañar una tarde cualquiera y encontrar ternura en lo cotidiano.",
      "Por eso quiero recomendarte a Mario Benedetti y su poema 'Táctica y estrategia'. Tiene esa mezcla de sencillez y emoción que invita a leerlo más de una vez."
    ],
    detalle: "Busca el poema cuando tengas un momento para ti. Si una línea te gusta, guárdala; después me cuentas qué te hizo sentir. Me interesa más tu lectura que cualquier explicación.",
    buenasNoches: "Buenas noches, creyendo en el amor de todos los días, como el que tenemos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 94,
    categoria: "Nuestro ritmo",
    icono: "🐚",
    tono: "filosofica",
    color: { principal: "#1d8f8f", suave: "#b9ecec", oscuro: "#041a1a" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Cada relación tiene su propio ritmo, y me gusta el que hemos encontrado nosotros.",
    poema: [
      "No hay una medida universal para saber cuándo algo va bien; cada historia encuentra su respiración, sus pausas y su manera de avanzar.",
      "Me gusta la idea de escucharnos, ajustar el paso cuando haga falta y no convertir el cariño en una carrera contra el reloj."
    ],
    detalle: "Hoy pregúntate qué ritmo necesitas: uno de avanzar, uno de descansar o uno de dejar que las cosas se acomoden. Si quieres, cuéntame cuál elegiste; también quiero aprender a acompañarte mejor.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, al ritmo que se siente bien para los dos.",
    notaImagen: "[PARA TI] otra foto de playa o algo relacionado al mar.",
    notaCancion: "[PARA TI] algo con sonido de olas o ambiente costero."
  },

  {
    dia: 95,
    categoria: "Compás lento",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. Pop romántico para dedicar a distancia.",
    poema: [
      "No quiero que te conviertas en una versión más fácil de querer; me gusta que seas tú, con tus formas, tus ideas y esos detalles que quizá ni notas.",
      "Que el cariño no te pida cambiar de piel, sino que te encuentre cómoda en la tuya."
    ],
    detalle: "Guarda esta canción para cuando quieras un recordatorio amable. Y si un día no te sientes en tu mejor versión, también mereces que te quieran con paciencia.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Que duermas bien, sabiendo que eres lo último en lo que pienso.",
    notaImagen: "[MÚSICA] Canción: Just the Way You Are",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 96,
    categoria: "Abrazo",
    icono: "🌼",
    tono: "amor",
    color: { principal: "#ff6f3d", suave: "#ffd0b8", oscuro: "#2b1104" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Hoy quiero mandarte un abrazo, aunque sea de los que no se sienten físicamente.",
    poema: [
      "Hay abrazos que no arreglan el mundo, pero consiguen que por un instante no tengamos que sostenerlo solos.",
      "Te mando uno de esos: largo, tranquilo, sin preguntas al principio. Cuando nos encontremos, te debo el abrazo de verdad, de los que hacen que el cuerpo también entienda lo que las palabras intentaban decir."
    ],
    detalle: "Si hoy necesitas una pausa, imagina que te guardé un abrazo sin hora de vencimiento. Y cuando nos veamos, lo cobramos con intereses de cariño.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Buenas noches, abrazada, aunque sea a la distancia.",
    notaImagen: "[PARA TI] otra foto de gerberas o flores de colores.",
    notaCancion: "[PARA TI] algo animado, para el buen ánimo."
  },

  {
    dia: 97,
    categoria: "Tazas compartidas",
    icono: "📖",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Hoy imaginé algo simple: los dos compartiendo una taza de algo caliente, sin prisa.",
    poema: [
      "Me imagino una mesa tranquila, dos tazas humeando y una conversación que empieza hablando de cualquier cosa hasta que, sin darnos cuenta, termina en algo importante.",
      "No necesito una cafetería perfecta; me basta con ese rato en que el mundo baja el volumen y podemos escucharnos de verdad."
    ],
    detalle: "Para esa escena, ¿qué elegirías: café, té o chocolate caliente? Y más importante: ¿algo dulce para acompañar o solo la conversación? Quiero ir armando el plan con tus gustos.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Buenas noches, con ganas de esa taza compartida pronto.",
    notaImagen: "[PARA TI] otra foto de libros o lectura.",
    notaCancion: "[PARA TI] algo con atmósfera de cierre."
  },

  {
    dia: 98,
    categoria: "Las Edades de Lulú",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Otra recomendación con más temperatura, de una escritora española que no le tenía miedo a lo explícito bien escrito.",
    poema: [
      "Es la historia de un despertar sexual contado sin pena, con una prosa que sorprende por lo bien construida que está incluso en las partes más atrevidas.",
      "Se llama 'Las edades de Lulú', de Almudena Grandes."
    ],
    detalle: "Es una lectura provocadora y no tiene por qué ser para todos los gustos. Si te interesa, podemos conversar sobre lo que te parezca sugerente o incómodo, sin convertirlo en una obligación. Y hay algo que sí sé: nuestras fotos y videos me recuerdan no solo cómo nos veíamos, sino la confianza, las ganas y la complicidad que había en cada instante. Esa parte de nuestra historia la cuido con mucho cariño.",
    buenasNoches: "Buenas noches, con curiosidad literaria y algo más despierta.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 99,
    categoria: "Naturaleza",
    icono: "🌿",
    tono: "filosofica",
    color: { principal: "#4fa66b", suave: "#c8ecd4", oscuro: "#0a2013" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy quiero que salgas, aunque sea un rato, a ver algo verde.",
    poema: [
      "Hay lugares donde el verde parece devolverle al cuerpo su propio ritmo: el viento mueve las hojas, la luz se filtra despacio y uno recuerda que no todo tiene que resolverse hoy.",
      "Me gustaría compartir contigo una tarde así, caminar un poco, encontrar un rincón agradable y dejar que la conversación aparezca cuando quiera."
    ],
    detalle: "Cuando podamos, busquemos un lugar con árboles y sombra. Llevamos algo sencillo para tomar, caminamos sin convertirlo en una excursión y nos quedamos un rato donde nos guste la luz.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Buenas noches, que descanses como se descansa después de un buen paseo.",
    notaImagen: "[PARA TI] una foto de un paisaje natural que les guste.",
    notaCancion: "[PARA TI] algo acústico, tranquilo."
  },

  {
    dia: 100,
    categoria: "Propuesta Indecente",
    icono: "🥂",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción que pide, sin rodeos, un compromiso completo y exclusivo.",
    poema: [
      "Hay canciones que juegan con la tentación y otras que nos recuerdan que el deseo también necesita confianza para sentirse libre.",
      "Esta tiene un ritmo que invita a acercarse, pero para mí lo más atractivo siempre será que las ganas nazcan de los dos y que podamos decirlas sin miedo."
    ],
    detalle: "Se llama 'Propuesta Indecente', de Romeo Santos. Mi propuesta no es una exigencia: es una invitación a crear un momento nuestro, con la misma curiosidad y las mismas ganas. Todavía recuerdo esas noches en que empezábamos jugando y terminábamos mucho más cerca, sin mirar la hora ni pensar en la siguiente partida. Me gustaría volver a perder la noción del tiempo contigo, si a los dos nos apetece.",
    buenasNoches: "Buenas noches, con la propuesta todavía sobre la mesa.",
    notaImagen: "[MÚSICA] Canción: Propuesta Indecente",
    notaCancion: "[PARA TI] canción real: 'Propuesta Indecente' - Romeo Santos."
  },

  {
    dia: 101,
    categoria: "Volví a Nacer",
    icono: "🌅",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Hoy quiero hablarte de una canción costeña sobre sentir que la vida cambia completamente gracias a alguien.",
    poema: [
      "A veces alguien llega y no cambia el mundo de golpe; cambia la manera en que uno lo mira. Los días siguen teniendo sus pendientes, pero aparece una razón nueva para encontrarles música.",
      "Esta canción me recuerda que hay encuentros que nos despiertan partes de nosotros que estaban esperando salir a la luz."
    ],
    detalle: "Se llama 'Volví a Nacer', de Carlos Vives. Escúchala pensando en algo que hoy haces distinto gracias a una persona, una experiencia o una decisión que te cambió para bien.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, sintiendo que la vida mejoró, gracias a ti.",
    notaImagen: "[MÚSICA] Canción: Volví a Nacer",
    notaCancion: "[PARA TI] canción real: 'Volví a Nacer' - Carlos Vives."
  },

  {
    dia: 102,
    categoria: "Presente",
    icono: "🍬",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Hoy quiero estar aquí, en este momento contigo, sin pensar en nada más.",
    poema: [
      "El presente parece pequeño hasta que uno se da cuenta de que es el único lugar donde puede tocar la vida.",
      "Quiero aprender a no adelantarme siempre al mañana: quedarme en una conversación, mirar cómo cambia la luz y disfrutar de lo que está pasando mientras todavía está aquí."
    ],
    detalle: "Regálate un momento de cinco minutos para hacer una sola cosa: tomar algo, mirar por la ventana o escuchar una canción sin revisar el teléfono. Si te nace, después cuéntame qué notaste cuando el mundo dejó de pedirte atención por un instante.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Buenas noches, presente, contigo, hasta el final del día.",
    notaImagen: "[PARA TI] otra foto de dulces, postres o algo así.",
    notaCancion: "[PARA TI] algo alegre y liviano."
  },

  {
    dia: 103,
    categoria: "Todo de Ti",
    icono: "🌊",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción sobre gustar de alguien por completo, sin poder señalar una sola cosa favorita.",
    poema: [
      "Me gusta todo de ti no porque tengas que entregarlo todo, sino porque cada parte de tu mundo —tus gustos, tus rarezas, tu manera de reír y hasta tus silencios— merece ser conocida sin prisa.",
      "Quiero acercarme a ti con curiosidad, no con exigencias; que lo que compartamos nazca de las ganas de ambos."
    ],
    detalle: "Se llama 'Todo de Ti', de Rauw Alejandro. Y sí, hay recuerdos de tu piel junto a la mía que aparecen en mitad del día y me hacen perder el hilo de lo que estaba haciendo. No necesito contarlo todo por aquí; prefiero guardar un poco de esa sonrisa para cuando estemos cerca y los dos queramos.",
    buenasNoches: "Buenas noches, con ganas de seguir dándolo todo, y de recibirlo también.",
    notaImagen: "[MÚSICA] Canción: Todo de Ti",
    notaCancion: "[PARA TI] canción real: 'Todo de Ti' - Rauw Alejandro."
  },

  {
    dia: 104,
    categoria: "El Buen Hijo",
    icono: "🗝️",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hoy quiero recomendarte un libro bien distinto a los demás, de esos oscuros y perturbadores que sé que también disfrutas.",
    poema: [
      "Hay historias oscuras que no necesitan monstruos para inquietar; basta con que la memoria deje de ser un lugar seguro y que cada recuerdo abra una pregunta nueva.",
      "Quiero recomendarte 'El buen hijo', de You-Jeong Jeong, porque tiene esa tensión psicológica que te hace desconfiar incluso de lo que creías saber."
    ],
    detalle: "Si te animas a leerlo, mejor sin spoilers. Después quiero escuchar tus sospechas y ver en qué momento empezaste a desconfiar de todo el mundo.",
    buenasNoches: "Buenas noches, con la mente todavía dándole vueltas a una buena historia oscura.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 105,
    categoria: "Caminar despacio",
    icono: "🖼️",
    tono: "filosofica",
    color: { principal: "#e0a63d", suave: "#ffe3b0", oscuro: "#241a04" },
    buenosDias: "Buenos días. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Hoy no tengo apuro por nada, ni siquiera por esto.",
    poema: [
      "No quiero saltarme las estaciones para llegar rápido a una fotografía bonita; prefiero notar cómo cambia el paisaje mientras caminamos.",
      "Hay algo íntimo en avanzar sin apuro, dejando que una conversación se desvíe y que el camino nos regale una sorpresa que no estaba en el plan."
    ],
    detalle: "Si hoy puedes, haz un trayecto sin correr: mira una fachada, una planta que creció entre el cemento o el cielo entre los edificios. A veces caminar despacio también es una forma de volver a uno mismo.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Buenas noches, caminando despacio, sin apuro, contigo.",
    notaImagen: "[PARA TI] otra foto de arte o de algo creativo suyo.",
    notaCancion: "[PARA TI] algo artístico, con textura."
  },

  {
    dia: 106,
    categoria: "Gerbera",
    icono: "🌸",
    tono: "amor",
    color: { principal: "#ff8a3d", suave: "#ffd9b8", oscuro: "#2b1404" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy va dedicada a tu alegría, esa forma tan tuya de dejar un poquito de luz en los lugares por donde pasas.",
    poema: [
      "La gerbera parece guardar pequeños soles en sus pétalos, cada color diciendo a su manera que todavía hay motivos para abrirse al día.",
      "Me recuerda a tu alegría, pero también quiero que sepas que no tienes que estar radiante todo el tiempo. Hasta las flores descansan cuando cae la noche."
    ],
    detalle: "La gerbera suele asociarse con la alegría y el optimismo. Si hoy te cruzas con una, piensa en ella como un deseo sencillo: que encuentres algo que te haga bien, incluso si el día no sale perfecto.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches. Que mañana sigas siendo esa luz sin siquiera intentarlo.",
    notaImagen: "[PARA TI] una foto de gerberas de colores.",
    notaCancion: "[PARA TI] algo alegre, para bailar en la cocina."
  },

  {
    dia: 107,
    categoria: "Good News",
    icono: "💿",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Hoy quiero hablarte de una canción sobre buscar calma en medio del ruido de la cabeza.",
    poema: [
      "A veces uno se cansa de esperar que llegue por fin una noticia buena, como si la vida estuviera siempre a punto de empezar después de resolver algo.",
      "Esta canción me recuerda que también merecemos un respiro en medio de la espera, y que no todo el valor de un día depende de lo que salga bien."
    ],
    detalle: "Se llama 'Good News', de Mac Miller. Escúchala cuando tengas un rato tranquilo; no para obligarte a estar bien, sino para darte permiso de bajar un poco el ruido.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Buenas noches, esperando buenas noticias, más tranquilo gracias a ti.",
    notaImagen: "[MÚSICA] Canción: Good News",
    notaCancion: "[PARA TI] canción real: 'Good News' - Mac Miller."
  },

  {
    dia: 108,
    categoria: "Yellow",
    icono: "💛",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. Hoy quiero hablarte de una canción que compara a alguien con algo tan grande como las estrellas.",
    poema: [
      "Hay personas que no necesitan parecerse a una estrella para cambiar la noche: basta con que estén ahí y el cielo ya se siente distinto.",
      "Esta canción tiene ese color de recuerdo luminoso. Me gusta pensar que, cuando algo me recuerde a ti, no será porque tengas que iluminarlo todo, sino porque tu presencia dejó una huella bonita."
    ],
    detalle: "Se llama 'Yellow', de Coldplay. Escúchala cuando el cielo empiece a cambiar de color; quizá te encuentre mirando por la ventana y pensando en alguien.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Buenas noches, mirando un cielo lleno de estrellas amarillas, pensando en ti.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] canción real: 'Yellow' - Coldplay."
  },

  {
    dia: 109,
    categoria: "American Pie",
    icono: "🥧",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Hoy va una recomendación sin ninguna pretensión de arte: comedia adolescente absurda, de las que hacen reír sin pensar mucho.",
    poema: [
      "No todas las historias tienen que enseñarnos algo enorme; algunas solo llegan para recordarnos que reírnos de las torpezas también es necesario.",
      "Te propongo 'American Pie' para una noche sin solemnidad, de esas en que podemos dejar el análisis para otro día y reírnos de lo absurdo."
    ],
    detalle: "Si la vemos, que sea con algo para picar y cero expectativas de una obra maestra. A veces el mejor plan es apagar un rato la cabeza y compartir una buena carcajada.",
    buenasNoches: "Buenas noches, con ganas de una risa tonta contigo pronto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 110,
    categoria: "Canción del recuerdo",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Un brillo especial en cada nota para iluminar tu mañana.",
    poema: [
      "Hay recuerdos que no se quedan quietos: vuelven con una melodía, con el color de una tarde o con una frase que alguien dijo sin imaginar cuánto iba a significar.",
      "Me gusta que algunas canciones se conviertan en pequeñas cápsulas de tiempo; uno las escucha y, por un instante, vuelve a sentir lo que creyó que ya había pasado."
    ],
    detalle: "Ojalá hoy consigas una pequeña victoria, aunque nadie más la note. Y si escuchas una canción que te recuerde a un momento bonito, guárdala: quizá algún día nos guste volver a ese instante.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Que la noche te regale paz absoluta.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 111,
    categoria: "Libros",
    icono: "📖",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, antes de pensar en cualquier pendiente, me acordé de ti. Sé cuánto disfrutas perderte entre las páginas de un buen libro, así que hoy quiero dejarte algo con aire de historia.",
    poema: [
      "Si esto fuera una de esas novelas que te gustan, quizá este sería el capítulo en que el protagonista deja de fingir que solo está leyendo por curiosidad.",
      "Yo quiero conocer las historias que te atrapan, las que te hacen cerrar el libro un segundo para respirar y las que te dejan pensando incluso cuando ya lo guardaste."
    ],
    detalle: "Algún día recomiéndame un libro que te haya marcado. Quiero leerlo no para examinarlo, sino para acercarme un poco a tu mundo y entender qué encontró tu corazón entre esas páginas.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Buenas noches. Que tus sueños tengan tramas tan buenas como las que lees.",
    notaImagen: "[PARA TI] una foto de su libro o saga favorita.",
    notaCancion: "[PARA TI] algo con atmósfera, tipo banda sonora de película."
  },

  {
    dia: 112,
    categoria: "Después",
    icono: "🐶",
    tono: "amor",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. Hoy pensé menos en el ahora y más en todos los 'después' que quiero contigo.",
    poema: [
      "Me gusta imaginar los «después» que no necesitan prometer una vida entera: una próxima película, una comida que todavía no hemos probado, una tarde que se alarga porque la conversación está buena.",
      "No quiero adelantar la historia ni escribirla por los dos; me ilusiona que podamos descubrirla mientras la vivimos."
    ],
    detalle: "Cuéntame un «después» pequeño que te haga ilusión: un plan, una costumbre o algo que te gustaría probar juntos. No tiene que ser una gran promesa; basta con que te saque una sonrisa al imaginarlo.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Buenas noches, pensando en lo que sigue.",
    notaImagen: "[PARA TI] otra foto tierna, cerrando el ciclo de Snoopy.",
    notaCancion: "[PARA TI] algo nostálgico."
  },

  {
    dia: 113,
    categoria: "Cuenta regresiva",
    icono: "⏳",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Empecé, sin querer, una cuenta regresiva mental para la próxima vez que estemos cerca.",
    poema: [
      "No es solo verte. Es todo lo que llega con verte: el abrazo que se alarga más de lo necesario, la despedida que ninguno de los dos apura.",
      "Cuento los días. Literal, con los dedos, como si eso los acortara."
    ],
    detalle: "¿Cuántos faltan según tu cuenta? Comparemos números. Yo ya estoy imaginando el abrazo que se alarga, el primer beso y ese instante en que dejamos de mirar el reloj. También recuerdo cuando te quedabas mirándome mientras estaba en el computador: esa carita tuya podía más que cualquier misión, partida o pendiente. Me encanta que un recuerdo tan sencillo todavía consiga distraerme.",
    buenasNoches: "Buenas noches, un día menos en esta cuenta poco paciente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 114,
    categoria: "Ted",
    icono: "🧸",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy va otra de humor absurdo, sobre un oso de peluche que cobra vida y no tiene ningún filtro para hablar.",
    poema: [
      "Hay amistades que sobreviven a la adultez con una dosis absurda de humor y una lealtad bastante cuestionable en sus métodos. 'Ted' lleva esa idea al extremo, sin pretender ser delicada.",
      "Te la recomiendo para cuando queramos reírnos de lo políticamente incorrecto y descansar un rato de las historias demasiado serias."
    ],
    detalle: "No es una película para cualquier compañía, pero puede funcionar para una noche de humor sin filtro. Si la vemos, prometo no juzgar tus carcajadas; como mucho, me reiré más fuerte.",
    buenasNoches: "Buenas noches, todavía riéndome de chistes de mal gusto contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 115,
    categoria: "Insomnio",
    icono: "🌙",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. El café todavía está humeando y yo sigo un poco despierto por dentro; anoche me quedé pensando en nosotros más de la cuenta.",
    poema: [
      "A veces la mente se queda despierta repasando conversaciones, imaginando caminos y acomodando emociones que durante el día no encontraron espacio.",
      "Anoche me pasó un poco eso. No quiero hacer del insomnio una prueba de amor; solo reconocer que hay cosas que me importan y que todavía estoy aprendiendo a ordenar."
    ],
    detalle: "Ojalá tú sí hayas descansado bien. Y si no, que hoy encuentres un momento para bajar el ritmo; el sueño y la calma también merecen un lugar en la agenda.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, esta vez sí, con la esperanza de soñarte tranquilo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 116,
    categoria: "Often",
    icono: "🎸",
    tono: "hot",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción que, sin decirlo directamente, habla de pensar en alguien más seguido de lo normal.",
    poema: [
      "Hay pensamientos que regresan con una insistencia deliciosa: se cuelan entre pendientes, cambian una sonrisa y hacen que uno mire el reloj con otras intenciones.",
      "Esta canción tiene ese pulso nocturno que me recuerda a ti, aunque lo que más me gusta de nuestros recuerdos no es lo que se ve, sino la confianza con la que los vivimos."
    ],
    detalle: "Se llama 'Often', de The Weeknd. Escúchala con audífonos si te apetece. Yo preferiría tenerte cerca para ver tu reacción y descubrir si la canción te provoca la misma sonrisa cómplice que a mí. Hay recuerdos nuestros que prefiero guardar en privado; basta pensarlos para que me den ganas de volver a encontrarnos así, siempre que los dos queramos.",
    buenasNoches: "Buenas noches, pensándote seguido, como siempre.",
    cancionUrl: "https://www.youtube.com/watch?v=JPIhUaONiLU",
    notaImagen: "[MÚSICA] Canción: Often",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 117,
    categoria: "Letra bonita",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Antes de revisar cualquier otra cosa en el teléfono, ya estaba escribiéndote esto. Un poco de rock alternativo para sacudir la modorra de la mañana.",
    poema: [
      "A veces una canción encuentra palabras para esa sensación de no encajar del todo, de mirar alrededor y preguntarse si alguien más escucha el mundo de la misma manera.",
      "No quiero prometer que siempre voy a entender cada silencio tuyo; quiero tener la paciencia de preguntarte, escucharte y aprender tu idioma sin darlo por sabido."
    ],
    detalle: "Escúchala con audífonos y deja que te acompañe completa. Si te llega alguna parte, guárdala para compartirla conmigo; me gusta descubrir qué significa una canción desde tus oídos.",
    buenasNoches: "Hay noches que se sienten largas y noches que se sienten cortas, y esta, contigo en la cabeza, se sintió de las buenas. Descansa rico, te quiero muchísimo.",
    notaImagen: "[MÚSICA] Canción: Creep",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 118,
    categoria: "Volvamos a Ser Novios",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción vallenata sobre no dejar que la rutina apague lo que empezó con chispa.",
    poema: [
      "La rutina no tiene por qué ser enemiga del deseo; a veces solo necesita que alguien vuelva a proponer una cita, una sorpresa o una conversación sin mirar el teléfono.",
      "Me gusta la idea de seguir conquistándonos, no como una obligación, sino porque todavía nos nace descubrir qué puede hacer sonreír al otro."
    ],
    detalle: "Se llama 'Volvamos a Ser Novios', de Silvestre Dangond. Te propongo una cita sencilla para recuperar esa emoción de los comienzos: cada uno elige una pequeña sorpresa y nos encontramos sin contarla antes. Y sí, recuerdo aquella noche en que el juego terminó siendo la excusa perfecta para acercarnos y olvidarnos de la partida. Me encantaría crear otro recuerdo así, a nuestro ritmo y con las ganas de ambos.",
    buenasNoches: "Buenas noches, con ganas de que sigamos siendo novios, así llevemos tiempo.",
    notaImagen: "[MÚSICA] Canción: Volvamos a Ser Novios",
    notaCancion: "[PARA TI] canción real: 'Volvamos a Ser Novios' - Silvestre Dangond."
  },

  {
    dia: 119,
    categoria: "Interludio",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Brillo y energía para un día que promete ser excelente.",
    poema: [
      "Hay colores que aparecen cuando cambia la luz, aunque el paisaje sea el mismo.",
      "A veces una canción hace eso con un día cualquiera: no cambia lo que tenemos delante, pero nos enseña a mirarlo con otra emoción."
    ],
    detalle: "Ponla de camino a tus pendientes si te apetece. Y si te sorprendes cantando una parte, no la guardes para después: a veces la música merece que uno la acompañe sin vergüenza.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Que descanses rico, amor.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 120,
    categoria: "Norwegian Wood",
    icono: "📘",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy quiero recomendarte un autor japonés que escribe sobre el amor mezclado con melancolía, de una forma muy particular.",
    poema: [
      "Hay libros que avanzan como una canción escuchada desde otra habitación: con una melancolía suave, recuerdos que regresan y personas que intentan entender qué hacer con lo que han perdido.",
      "Quiero recomendarte 'Tokio Blues (Norwegian Wood)', de Haruki Murakami, si te apetece una historia íntima que no tiene prisa por explicar cada emoción."
    ],
    detalle: "Es una lectura de tono melancólico. Si la empiezas, date permiso de leerla a tu ritmo y de dejarla reposar cuando lo necesites. Después me gustaría saber qué sensación te dejó, incluso si no sabes ponerla en palabras.",
    buenasNoches: "Buenas noches, con esa melancolía bonita todavía en la cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 121,
    categoria: "Química",
    icono: "⚡",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hay algo entre los dos que no termina de explicarse con palabras normales, y hoy tenía ganas de intentarlo igual.",
    poema: [
      "Hay una electricidad que no viene de tocar un cable: aparece en una mirada que dura un segundo más, en una sonrisa que se entiende sin traducirla y en la distancia que de pronto parece demasiado grande.",
      "No quiero dar por hecho que la sientes igual; me gusta más descubrirlo contigo, en cada gesto y con la libertad de acercarnos cuando ambos queramos."
    ],
    detalle: "¿También te pasa que una mirada puede cambiar por completo el ambiente? Yo todavía recuerdo esas noches de juegos, besos y complicidad. Si hoy me descubres sonriendo sin motivo aparente, quizá mi memoria volvió a una de ellas.",
    buenasNoches: "Buenas noches, todavía con la corriente encendida, sin motivo aparente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 122,
    categoria: "Playlist compartida",
    icono: "🎧",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. Llegamos al día 122 consolidando este viaje musical.",
    poema: [
      "Una lista compartida nunca está terminada: siempre aparece una canción nueva, una que nos recuerda algo o una que todavía no sabemos que vamos a necesitar.",
      "Me gusta imaginar esta playlist como un mapa emocional, con canciones para bailar, para extrañar, para reír y para volver a encontrarnos."
    ],
    detalle: "Añade una canción que hoy te represente, aunque no sea romántica. Quiero que esta lista también tenga tus días, tus gustos y tus descubrimientos, no solamente los míos.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Descansa de la mejor manera.",
    notaImagen: "[MÚSICA] Canción: The Scientist",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 123,
    categoria: "Gustos compartidos",
    icono: "🌭",
    tono: "amor",
    color: { principal: "#e0632f", suave: "#ffcfa8", oscuro: "#2b1103" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Hoy quiero celebrar algo simple: lo bien que la pasamos con cosas sin importancia.",
    poema: [
      "A veces la felicidad no avisa ni se viste para la ocasión: aparece compartiendo algo de comer, riéndonos por una tontería o caminando sin saber muy bien hacia dónde.",
      "Esos momentos que parecen pequeños mientras ocurren terminan ocupando un lugar enorme cuando los recordamos."
    ],
    detalle: "La próxima vez que compartamos algo sencillo, elijamos no apurarlo: comer despacio, conversar y guardar un detalle de ese rato. No necesitamos hacer algo extraordinario para que se vuelva un recuerdo bonito.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Buenas noches, con un buen recuerdo simple más.",
    notaImagen: "[PARA TI] otra foto de comida callejera favorita.",
    notaCancion: "[PARA TI] algo divertido, para pedir domicilio con buena música."
  },

  {
    dia: 124,
    categoria: "Tulipán",
    icono: "🌷",
    tono: "amor",
    color: { principal: "#b16fd1", suave: "#ecd6ff", oscuro: "#1c0a26" },
    buenosDias: "Buenos días. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Hoy quiero decirte que no hay nadie como tú, literal.",
    poema: [
      "Hay flores que no necesitan competir para llamar la atención; tienen una forma propia de abrirse y eso basta.",
      "Así quiero mirarte: sin compararte con nadie, sin pedirte que seas otra cosa. Me gusta lo que te hace única, incluso esos detalles que quizá tú ni siquiera notas."
    ],
    detalle: "El tulipán morado suele asociarse con la admiración y la elegancia. Si hoy pudieras regalarte una flor, ¿cuál escogerías para describir cómo te sientes? Me gustaría conocer tu respuesta.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Buenas noches, única. Así, sin punto de comparación.",
    notaImagen: "[PARA TI] una foto de tulipanes morados.",
    notaCancion: "[PARA TI] algo bonito, sin prisa."
  },

  {
    dia: 125,
    categoria: "Chocolate y Fresas al Champán",
    icono: "🍓",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy va una idea que combina dos de las cosas que más te gustan: el chocolate y algo con burbujas.",
    poema: [
      "Fresas bañadas en chocolate derretido, con una copa de algo espumoso al lado. Simple, pero de esas combinaciones que se sienten como ocasión especial aunque sea un martes cualquiera.",
      "Dicen que las fresas con chocolate tienen fama de despertar los sentidos. No sé qué tan cierto sea, pero no hace falta ciencia para disfrutarlo."
    ],
    detalle: "Hagámoslo una noche cualquiera, sin esperar una ocasión especial: fresas con chocolate, algo para brindar y una conversación que pueda volverse coqueta sin tener que forzar nada. Todavía me acuerdo de aquella noche de Play: había un solo control, tú estabas jugando y yo encontraba cualquier excusa para acercarme, besarte y distraerte hasta que el juego dejó de importarnos. Me gusta pensar que una noche sencilla puede volver a sorprendernos así, si los dos tenemos ganas.",
    buenasNoches: "Buenas noches, con el antojo de esa combinación todavía presente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 126,
    categoria: "Paciencia",
    icono: "🧁",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. Hoy quiero agradecerte la paciencia que me has tenido en más de un día difícil.",
    poema: [
      "La paciencia no debería significar aguantarlo todo; también es saber hablar, corregir el rumbo y cuidar lo que el otro siente.",
      "Agradezco cuando me acompañas, y quiero corresponderte con hechos: escucharte mejor, reconocer mis errores y no dar por sentado tu tiempo ni tu cariño."
    ],
    detalle: "Hoy me propongo una cosa concreta: escuchar antes de responder y cuidar el tono incluso cuando esté cansado. El cariño también se demuestra en cómo tratamos al otro en los días menos fáciles.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Buenas noches, agradecido con tu paciencia, siempre.",
    notaImagen: "[PARA TI] otra foto de postres o dulces.",
    notaCancion: "[PARA TI] algo alegre y liviano."
  },

  {
    dia: 127,
    categoria: "La Bachata",
    icono: "💃",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción sobre ese flechazo inmediato que a veces pasa sin planearlo.",
    poema: [
      "Hay canciones que devuelven el instante exacto en que alguien nos llamó la atención; otras nos recuerdan que el flechazo también puede volver después de conocernos mucho mejor.",
      "Me gusta pensar que todavía podemos sorprendernos, mirarnos con curiosidad y encontrar nuevas razones para acercarnos."
    ],
    detalle: "Se llama 'La Bachata', de Manuel Turizo. Si empieza a sonar, te invito a bailar pegados; después dejamos que la canción decida cuánto dura el baile. Y si la cercanía nos distrae de la letra, no me voy a quejar. Hay recuerdos de nuestras pieles juntas que todavía me ganan la concentración.",
    buenasNoches: "Buenas noches, todavía con ese flechazo intacto.",
    notaImagen: "[MÚSICA] Canción: La Bachata",
    notaCancion: "[PARA TI] canción real: 'La Bachata' - Manuel Turizo."
  },

  {
    dia: 128,
    categoria: "At Last",
    icono: "✨",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Hoy quiero hablarte de una canción sobre por fin encontrar lo que uno llevaba tiempo esperando, sin saberlo del todo.",
    poema: [
      "Hay canciones que parecen abrir las cortinas de una habitación después de una larga espera: entra la luz, el aire cambia y uno entiende que algo importante acaba de comenzar.",
      "La voz de Etta James tiene esa elegancia que hace que el tiempo parezca detenerse. Me gusta compartirla contigo porque hay momentos que merecen escucharse sin prisa."
    ],
    detalle: "Se llama 'At Last', de Etta James. Si la escuchas con calma, imagina una escena que te gustaría vivir algún día: no tiene que ser grandiosa, solo una de esas que quisieras recordar.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Buenas noches, con la sensación de que por fin algo encajó bien.",
    notaImagen: "[MÚSICA] Canción: At Last",
    notaCancion: "[PARA TI] canción real: 'At Last' - Etta James."
  },

  {
    dia: 129,
    categoria: "Grabación",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay mañanas donde uno se siente con ganas de todo, y esta parece ser una de esas. Letras profundas que hablan de la melancolía y el amor a distancia.",
    poema: [
      "Hay voces que parecen dejar una luz encendida en medio de la noche; uno no necesita ver la ventana para saber que todavía hay algo cálido del otro lado.",
      "Cuando la distancia se hace notar, me gusta pensar que una canción puede acercarnos un poquito, aunque sea durante los minutos que dura."
    ],
    detalle: "Busca un momento sin ruido, ponte los audífonos y escucha la canción completa. Después, si quieres, dime qué imagen te dejó; a veces una melodía cuenta una historia distinta en cada persona.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Duerme bien, soñando bonito.",
    notaImagen: "[MÚSICA] Canción: Colapso",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 130,
    categoria: "Té de Jengibre y Canela",
    icono: "🍵",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hoy te dejo una idea para una tarde fría: algo caliente entre las manos, una manta y un rato en el que no tengamos que correr.",
    poema: [
      "Jengibre y canela perfuman la cocina antes de que la bebida esté lista; la miel suaviza el primer sorbo y el vapor empaña un poquito la ventana.",
      "No es una receta complicada. Es una excusa para preparar algo juntos y dejar que una tarde cualquiera se vuelva refugio."
    ],
    detalle: "Probemos un té de jengibre y canela: agua caliente, unas rodajitas de jengibre, una ramita de canela y miel al gusto. Lo dejamos reposar unos minutos y lo tomamos despacio. Si te gusta, la próxima vez tú eliges qué le agregamos.",
    buenasNoches: "Buenas noches, con ese calorcito todavía en las manos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 131,
    categoria: "Piel",
    icono: "🕯️",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy pienso en tu piel más de lo que debería para ser una mañana cualquiera de martes.",
    poema: [
      "Me gusta imaginar cómo se sentiría el silencio entre los dos si estuviéramos cerca justo ahora, sin necesidad de decir absolutamente nada.",
      "A veces lo que más se desea no se anuncia, se deja ahí, esperando el momento correcto para aparecer."
    ],
    detalle: "Cuando nos veamos, no prometo portarme del todo bien. Hay detalles de tu piel que mi memoria reconoce enseguida; no necesito una foto para acordarme de lo mucho que me atraes. Y sí, hay fotos y videos nuestros que no necesito abrir para recordar: basta pensar en ellos para que vuelva esa sonrisa cómplice y se me alborote un poquito la imaginación. Me gusta que esos recuerdos sean privados, cuidados y nuestros.",
    buenasNoches: "Buenas noches, pensando en formas de estar más cerca la próxima vez.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 132,
    categoria: "Manos",
    icono: "📖",
    tono: "amor",
    color: { principal: "#e0a63d", suave: "#ffe3b0", oscuro: "#241a04" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. Hoy pensé en tus manos, en lo fácil que se siente cuando están cerca de las mías.",
    poema: [
      "Hay manos que dicen «aquí estoy» sin pronunciar una sola palabra: acomodan un mechón, buscan la otra mano debajo de la mesa o se quedan un segundo más al despedirse.",
      "A veces recuerdo las tuyas y vuelvo a sentir esa tranquilidad pequeña que cabe en un gesto."
    ],
    detalle: "La próxima vez que estemos cerca, quiero tomar tu mano un rato más. Sin apurar el momento; solo disfrutar esa forma tan sencilla de decirnos que estamos aquí.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Buenas noches, con ganas de tenerte cerca de nuevo.",
    notaImagen: "[PARA TI] algo de cómics o historietas que le gusten.",
    notaCancion: "[PARA TI] algo nostálgico, de esas que dan ternura."
  },

  {
    dia: 133,
    categoria: "Melodía nueva",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. Ritmo pegadizo para dedicarle a esa persona que lo es todo.",
    poema: [
      "No quiero mirarte como si fueras una lista de cosas perfectas; quiero conocerte entera, también en tus días raros, tus gustos cambiantes y tus pequeñas contradicciones.",
      "Lo que me encanta de ti no es una fotografía quieta, sino la persona que sigue apareciendo cada día."
    ],
    detalle: "Pon la canción cuando tengas ganas de subir un poquito el ánimo. Y si te apetece, dime qué detalle tuyo te gusta especialmente hoy; a veces uno también merece mirarse con los ojos cariñosos de alguien más.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Duerme bien, nos leemos mañana.",
    notaImagen: "[MÚSICA] Canción: Just the Way You Are",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 134,
    categoria: "Peonía",
    icono: "🌸",
    tono: "filosofica",
    color: { principal: "#e0678f", suave: "#ffd3e2", oscuro: "#280914" },
    buenosDias: "Buenos días, mi peonía. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Hoy quiero hablarte de lo que florece despacio y, aun así, consigue llenar de belleza todo a su alrededor.",
    poema: [
      "La peonía no abre sus pétalos por obedecer al calendario; necesita su tiempo, su luz y el cuidado justo.",
      "Me recuerda que lo valioso no siempre llega de golpe. Hay cosas que florecen despacio y, precisamente por eso, enseñan a mirar con más atención."
    ],
    detalle: "La peonía suele asociarse con el cariño duradero y la buena fortuna. Si hoy te cruzas con una, que te recuerde que también puedes crecer a tu ritmo, sin compararte con ninguna otra flor.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, que sigas floreciendo a tu propio ritmo.",
    notaImagen: "[PARA TI] una foto de peonías.",
    notaCancion: "[PARA TI] algo suave, de las que duran en la memoria."
  },

  {
    dia: 135,
    categoria: "Orgullo",
    icono: "👗",
    tono: "amor",
    color: { principal: "#2f6d6b", suave: "#bfe3e0", oscuro: "#08191a" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. Hoy quiero decirte, sin vueltas, que estoy orgulloso de ti.",
    poema: [
      "Me enorgullece verte avanzar a tu manera, incluso cuando el camino se pone difícil y nadie alcanza a notar cuánto esfuerzo hubo detrás.",
      "No quiero aplaudirte solo por los resultados; también admiro tu constancia, tus intentos y la forma en que vuelves a levantarte cuando algo no sale como esperabas."
    ],
    detalle: "Hoy reconoce algo que hayas hecho bien, por pequeño que parezca. No tienes que esperar a conseguir una meta enorme para sentir orgullo de ti.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Buenas noches, orgulloso de ti, como siempre.",
    notaImagen: "[PARA TI] otra foto suya arreglada.",
    notaCancion: "[PARA TI] algo elegante, tipo balada especial."
  },

  {
    dia: 136,
    categoria: "Sangría Casera",
    icono: "🍷",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy va una idea para una tarde de esas que se alargan sin querer: sangría casera, hecha entre los dos.",
    poema: [
      "Vino tinto, fruta picada, un poco de licor y tiempo para que se mezcle todo bien. Se prepara con calma, y se disfruta con más calma todavía.",
      "De esas bebidas que invitan a quedarse sentados hablando por horas."
    ],
    detalle: "Piquemos la fruta juntos; ese paso siempre termina siendo el más entretenido. Un brindis, una canción y tú cerca: a veces el plan no necesita más ingredientes. Y me acuerdo de cuando estaba en el PC y tú te quedabas mirándome con esa carita irresistible. Tenía cosas por terminar, pero terminé queriendo dejarlo todo por acercarme a ti. Todavía me parece injusto lo fácil que me ganabas la atención.",
    buenasNoches: "Buenas noches, con ganas de esa tarde larga, sangría de por medio.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 137,
    categoria: "Compás rápido",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. Estilo alternativo con una vibra nocturna increíble.",
    poema: [
      "Hay canciones que tienen la seguridad de quien camina de noche sin mirar atrás; otras parecen una promesa dicha al oído.",
      "Yo no quiero ser dueño de tu camino: quiero ser esa compañía que te abriga cuando la eliges y que celebra verte avanzar hacia donde sueñas."
    ],
    detalle: "Si hoy algo no sale como esperabas, no conviertas un tropiezo en una sentencia sobre todo el día. Respira, vuelve a intentarlo cuando puedas y recuerda que también mereces descansar.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Descansa la vista de las pantallas.",
    notaImagen: "[MÚSICA] Canción: I Wanna Be Yours",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 138,
    categoria: "Domingo cualquiera",
    icono: "🖤",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. Hoy quería que este mensaje se sintiera como un domingo tranquilo, sin agenda.",
    poema: [
      "Imagino una mañana sin alarma, la luz entrando despacio y ninguna obligación esperando detrás de la puerta.",
      "No haría falta llenar las horas: quizá preparar algo rico, compartir una manta y dejar que el día se acomode solo. A veces descansar juntos también es una aventura."
    ],
    detalle: "Cuando tengamos un día libre, reservemos unas horas sin agenda. Podemos improvisar el desayuno, poner una película o quedarnos conversando; el único plan será no correr.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, con la calma de un buen domingo.",
    notaImagen: "[PARA TI] una foto de su lectura actual.",
    notaCancion: "[PARA TI] algo con atmósfera, tipo banda sonora."
  },

  {
    dia: 139,
    categoria: "Bis",
    icono: "🎸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. Ritmo pop optimista para recordarte lo especial que eres.",
    poema: [
      "No hay una sola versión de ti que tenga que quedarse fija para gustarme: me encanta verte cambiar de opinión, descubrir algo nuevo y sorprenderte hasta a ti misma.",
      "Que nunca confundas ser querida con tener que ser perfecta. Me gusta tu manera de ser, viva y cambiante, mucho más que cualquier idea de perfección."
    ],
    detalle: "Súbele un poquito el volumen y deja que la canción te acompañe. Hoy el mensaje es simple: no necesitas corregirte para merecer que te quieran bonito.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Que duermas bien, sabiendo lo mucho que me encantas.",
    notaImagen: "[MÚSICA] Canción: Just the Way You Are",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 140,
    categoria: "Rutina",
    icono: "🐾",
    tono: "amor",
    color: { principal: "#f4c453", suave: "#fff0c9", oscuro: "#241a05" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Ya somos parte de la rutina del otro, y eso, lejos de ser aburrido, se siente bien.",
    poema: [
      "No todo lo rutinario es malo: hay rutinas que en vez de cansar, sostienen.",
      "Ser parte de tu rutina es de las cosas que más quiero seguir siendo."
    ],
    detalle: "Espero seguir siendo parte de tus días normales, no solo de los especiales.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, hasta la próxima rutina compartida.",
    notaImagen: "[PARA TI] una foto de alguna salida o aventura chiquita que hayan tenido.",
    notaCancion: "[PARA TI] algo divertido, de esas para un paseo."
  },

  {
    dia: 141,
    categoria: "Noche de Manualidades",
    icono: "✂️",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo creativo y sin presión: una noche haciendo algo con las manos, sin buscar que quede perfecto.",
    poema: [
      "Me imagino la mesa llena de papeles, recortes, colores y alguna idea que empezó siendo seria y terminó convertida en una risa.",
      "No quiero que hagamos una obra maestra; quiero que nos quede algo imperfecto que, al verlo después, nos devuelva la tarde en que lo inventamos."
    ],
    detalle: "Plan de manualidades: un mini álbum, una tarjeta hecha a mano o un collage con recuerdos. Podemos usar lo que ya tengamos en casa y poner música de fondo. La única regla es disfrutar el proceso, no competir por quién tiene más talento.",
    buenasNoches: "Buenas noches, con ganas de crear algo torcido y bonito contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 142,
    categoria: "Segunda voz",
    icono: "😏",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Tengo una segunda voz que casi nunca uso, y hoy amaneció con ganas de salir a saludar.",
    poema: [
      "Hay una versión mía más atrevida que la de todos los días, que solo aparece contigo, sin que yo se lo pida.",
      "Hoy decidió despertarse antes de tiempo."
    ],
    detalle: "No te sorprendas si hoy hablo distinto a lo normal. Me gusta cuando tu voz baja un poquito al hablarme cerca; esa segunda voz tuya tiene toda mi atención. Y todavía recuerdo aquella noche en que el videojuego quedó en pausa por una razón bastante mejor: tú estabas demasiado cerca y yo tenía demasiadas ganas de besarte. Si volvemos a jugar, ya sabes que quizá me distraiga otra vez.",
    buenasNoches: "Buenas noches, con la segunda voz todavía despierta.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 143,
    categoria: "Radio",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. Un tema acústico para empezar la semana con los sentimientos a flote.",
    poema: [
      "Hay manos que no hacen magia y, sin embargo, consiguen que el mundo parezca menos desordenado.",
      "Las tuyas tienen esa forma de acercarse a las mías que me devuelve al presente y me recuerda que a veces la ternura cabe en un gesto mínimo."
    ],
    detalle: "Escucha la instrumentación con calma y piensa en un gesto pequeño que te haya hecho sentir querida. Si te nace, cuéntamelo; quiero aprender cuáles son esas cosas que para ti significan mucho.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Que descanses rico, nos leemos mañana.",
    notaImagen: "[MÚSICA] Canción: Tú Sí Sabes Quererme",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 144,
    categoria: "Juego",
    icono: "😏",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días, traviesa. Hoy tengo ganas de jugar contigo, aunque sea solo con palabras por ahora.",
    poema: [
      "Me gusta esa forma que tienes de responder cuando lees algo que no esperabas tan temprano en el día.",
      "Así que hoy no prometo comportarme, y tú tampoco tienes que hacerlo."
    ],
    detalle: "Contéstame algo atrevido si te animas; prometo recibirlo con una sonrisa. Propongo un juego con una sola regla: cada reto se acepta únicamente si a los dos nos apetece, y cualquiera puede cambiar de idea. Lo demás lo pone la imaginación. Yo todavía recuerdo tus miradas, tus manos y esa forma tuya de acercarte como si supieras exactamente lo que provocabas. Me gusta esa tensión cuando es compartida.",
    buenasNoches: "Buenas noches, traviesa. Mañana seguimos jugando, sin reglas fijas.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 145,
    categoria: "Salchipapa",
    icono: "🍟",
    tono: "amor",
    color: { principal: "#e0632f", suave: "#ffcfa8", oscuro: "#2b1103" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Hoy es un día sin filosofía, solo antojo.",
    poema: [
      "No todo tiene que ser poesía profunda: a veces el amor también es acordarse de que te encanta una buena salchipapa.",
      "Así que hoy: antojo libre, sin culpa."
    ],
    detalle: "Anótalo: te debo una salchipapa en persona, cuando quieras cobrarla.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Buenas noches, satisfecha y sin remordimientos.",
    notaImagen: "[PARA TI] una foto de su comida favorita o de un antojo compartido.",
    notaCancion: "[PARA TI] algo divertido, para cocinar o pedir domicilio con buena música."
  },

  {
    dia: 146,
    categoria: "Álbum de Fotos Casero",
    icono: "📸",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero proponerte armar algo que dure: un álbum de fotos nuestro, hecho a mano.",
    poema: [
      "Imprimir fotos, pegarlas, escribir alguna nota chiquita al lado de cada una. Algo simple, pero que en unos años se va a sentir como un tesoro.",
      "De esos proyectos que parecen pequeños pero terminan siendo de los recuerdos más bonitos."
    ],
    detalle: "Empecemos con las fotos que ya tenemos, y vamos sumando con el tiempo.",
    buenasNoches: "Buenas noches, pensando en ese álbum que todavía nos falta empezar.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 147,
    categoria: "Flor de cerezo",
    icono: "🌸",
    tono: "amor",
    color: { principal: "#ffb7c5", suave: "#ffe9ee", oscuro: "#2a0f14" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. delicadeza. Hoy va dedicado a lo bonito que dura poco pero se disfruta completo.",
    poema: [
      "La flor de cerezo no le pide al viento que la deje quedarse; florece, ofrece su belleza y nos recuerda que lo breve también puede ser inmenso.",
      "Quiero aprender a mirar así nuestros momentos: no medirlos por cuánto duran, sino por la vida que alcanzan a dejar dentro."
    ],
    detalle: "La flor de cerezo suele representar la belleza efímera y el valor del presente. Si hoy ves algo bonito que dure apenas un instante, guárdalo en la memoria; quizá después nos guste contarnos qué fue.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Buenas noches, gracias por este momento, sea corto o largo.",
    notaImagen: "[PARA TI] una foto de flores de cerezo o de árboles floreciendo.",
    notaCancion: "[PARA TI] algo delicado, tipo piano suave."
  },

  {
    dia: 148,
    categoria: "Nosotros",
    icono: "🎉",
    tono: "amor",
    color: { principal: "#ff5d8f", suave: "#ffd7e6", oscuro: "#2a0f1c" },
    buenosDias: "Buenos días. Hoy llegamos al día 148, todavía antes de la mitad de este calendario de 365 días.",
    poema: [
      "Empezamos con un Snoopy y una promesa de acompañarte cada día, y aquí seguimos, bien pasada la mitad del camino.",
      "Gracias por leer cada uno de estos mensajes, por darle clic a cada corazón, por dejarme contarte de mil formas distintas lo mismo: que te amo.",
      "Todavía falta un buen tramo, y pienso hacerlo tan bonito como lo que ya llevamos."
    ],
    detalle: "Gracias por llegar hasta aquí. Vamos por 148 de 365, sigamos.",
    buenasNoches: "Buenas noches, a mitad de camino y con muchas ganas de seguir.",
    notaImagen: "[PARA TI] una foto bonita de los dos, para celebrar este punto medio.",
    notaCancion: "[PARA TI] una canción que sientas que representa lo que llevan hasta aquí."
  },

  {
    dia: 149,
    categoria: "Día Tras Día",
    icono: "🎧",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy quiero hablarte de una canción que habla de lo que se construye con el tiempo, no de un solo momento.",
    poema: [
      "Hay cariños que se demuestran en los grandes momentos y otros que se reconocen en la suma de los días: una pregunta sincera, una promesa cumplida, una presencia que no necesita hacerse notar.",
      "Me gusta la idea de elegirnos sin convertirlo en una obligación, con espacio para crecer y con ganas reales de seguir compartiendo el camino."
    ],
    detalle: "Se llama 'Día Tras Día', de Andrés Cepeda. Es una canción para escuchar con calma y pensar en esas pequeñas decisiones que hacen que un vínculo se sienta cuidado. No quiero pedirte una promesa; quiero que lo bonito siga naciendo de los dos.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Buenas noches, un día más elegido, como siempre.",
    notaImagen: "[MÚSICA] Canción: Día Tras Día",
    notaCancion: "[PARA TI] canción real: 'Día Tras Día' - Andrés Cepeda."
  },

  {
    dia: 150,
    categoria: "Confesión atrevida",
    icono: "🖋️",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy toca una confesión que normalmente me guardo para mí solo.",
    poema: [
      "Hay pensamientos que tengo contigo que definitivamente no son para compartir en una cena familiar.",
      "No los voy a escribir todos aquí, pero sí te aviso que existen, y que son bastante frecuentes."
    ],
    detalle: "Si quieres saber más, pregúntame directamente, sin rodeos. Hoy sí quiero hacerte una confesión atrevida: hay recuerdos nuestros que vuelven a mi cabeza justo cuando menos debería distraerme. Y sí, tenemos fotos y videos que son solo nuestros; a veces me basta recordar uno de esos momentos para volver a sentir tu cercanía. No necesito mostrar ni contar nada: me gusta saber que compartimos recuerdos que cuidamos entre los dos.",
    buenasNoches: "Buenas noches, con la confesión ya hecha, aunque sea solo a medias.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 151,
    categoria: "Vivir Sin Aire",
    icono: "🌬️",
    tono: "filosofica",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Hoy quiero hablarte de una canción de rock en español sobre lo indispensable que se vuelve alguien con el tiempo.",
    poema: [
      "Hay canciones que llevan una emoción al extremo para que podamos reconocerla desde lejos. Pero el cariño que más me gusta no quita el aire: lo devuelve, acompaña y deja espacio para que cada uno siga siendo quien es.",
      "Esta melodía me hace pensar en lo importante que puede volverse alguien en lo cotidiano, sin que eso signifique dejar de respirar por cuenta propia."
    ],
    detalle: "Se llama 'Vivir Sin Aire', de Maná. Escúchala y piensa en qué canción usarías tú para describir algo que te importa mucho, sin que tenga que ser necesariamente una historia de amor.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, respirando con calma, gracias a ti.",
    notaImagen: "[MÚSICA] Canción: Vivir Sin Aire",
    notaCancion: "[PARA TI] canción real: 'Vivir Sin Aire' - Maná."
  },

  {
    dia: 152,
    categoria: "Cola de reproducción",
    icono: "🎸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Un clásico que te ayuda a reflexionar y encontrar respuestas.",
    poema: [
      "A veces buscamos una explicación para cada encuentro, como si la vida tuviera que entregarnos un mapa antes de empezar el viaje.",
      "Yo prefiero pensar que algunas cosas se entienden viviéndolas: con preguntas, con música, con errores que nos enseñan y con la libertad de seguir descubriendo qué sentido queremos darles."
    ],
    detalle: "Escucha la canción de hoy y piensa en una pregunta que todavía no tenga respuesta. No hace falta resolverla; a veces compartirla con alguien ya la hace menos pesada.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Descansa rico, amor.",
    notaImagen: "[MÚSICA] Canción: The Scientist",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 153,
    categoria: "Pasta al Vino",
    icono: "🍝",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo distinto: cocinar juntos en vez de solo mandarte un mensaje.",
    poema: [
      "La cocina se llena primero de olor a ajo y aceite; después llegan la música, las bromas por quién dejó la cuchara donde no era y el gusto de sentarse a probar algo hecho entre los dos.",
      "No tiene que salir perfecto. Me gusta imaginar una cena en la que el ingrediente principal sea el tiempo que nos regalamos."
    ],
    detalle: "Plan de pasta sencilla: cocinamos la pasta, salteamos ajo en aceite de oliva, añadimos un poco de agua de cocción y mezclamos con queso y hierbas al gusto. Si prefieres, dejamos el vino fuera y acompañamos con una bebida sin alcohol. Tú eliges la música; yo me encargo de no robarte todas las tareas.",
    buenasNoches: "Buenas noches, pensando en esa cocina compartida pendiente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 154,
    categoria: "Secreto",
    icono: "🗝️",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Tengo un pensamiento de hoy que prefiero guardarme un rato más, solo por el gusto de hacerte esperar.",
    poema: [
      "Hay cosas que se disfrutan más cuando no se dicen de una sola vez, cuando se sueltan despacio, casi por accidente.",
      "Este es uno de esos secretos: te lo cuento completo, pero solo si sabes pedirlo bien."
    ],
    detalle: "No tienes que ganarte nada; me gusta más cuando compartimos el secreto porque a los dos nos nace. Hay recuerdos que no necesitan explicación para nosotros, y algunos siguen siendo mis favoritos. Me acuerdo de esa noche en que el plan era jugar, pero entre miradas, besos y ganas terminamos olvidándonos por completo de la partida. Quizá algún día nos inventemos otra excusa para dejar algo en pausa.",
    buenasNoches: "Buenas noches, con el secreto todavía completo, guardado.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 155,
    categoria: "Pausa musical",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Un clásico melancólico que nunca falla en ninguna playlist.",
    poema: [
      "A veces una canción nos recuerda que no todo lo importante se puede calcular: hay encuentros que cambian el rumbo y momentos que solo cobran sentido cuando los miramos desde lejos.",
      "No necesito llamar destino a todo lo que nos pasa; me basta con agradecer las casualidades que nos trajeron hasta aquí y cuidar lo que decidimos construir."
    ],
    detalle: "Escúchala con calma y deja que su atmósfera te acompañe. Si te despierta algún recuerdo, guárdalo; quizá después nos guste volver a él.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Que la noche te regale un descanso absoluto.",
    notaImagen: "[MÚSICA] Canción: The Scientist",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 156,
    categoria: "Just The Way You Are",
    icono: "🪞",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy quiero hablarte de una canción sobre querer a alguien exactamente como es, sin pedirle que cambie nada.",
    poema: [
      "Quiero que puedas mirarte con la misma ternura con la que yo te miro: sin buscar defectos para corregir, sin medir tu belleza con reglas ajenas.",
      "No necesitas estar arreglada ni tener un día brillante para merecer palabras bonitas. Me encantas también en lo cotidiano, cuando simplemente eres tú."
    ],
    detalle: "Se llama 'Just The Way You Are', de Bruno Mars. Que hoy la canción te recuerde algo importante: tu valor no depende de cómo te veas ni de cuánto consigas hacer.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches, tal cual eres, que ya es más que suficiente.",
    notaImagen: "[MÚSICA] Canción: Just The Way You Are",
    notaCancion: "[PARA TI] canción real: 'Just The Way You Are' - Bruno Mars."
  },

  {
    dia: 157,
    categoria: "Elegirte",
    icono: "🩷",
    tono: "amor",
    color: { principal: "#ff6fa8", suave: "#ffd7e6", oscuro: "#3a0f24" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Hoy vuelvo a elegirte, como todos los días, aunque no siempre lo diga en voz alta.",
    poema: [
      "Elegir a alguien no debería sentirse como una cadena, sino como abrir la puerta cada mañana y encontrar una razón sincera para compartir el camino.",
      "Hoy me nace elegirte; mañana volveremos a descubrir qué nos hace bien. Así quiero que se construya: con libertad, cuidado y ganas de los dos."
    ],
    detalle: "No te dejo una promesa que tengas que devolverme. Te dejo una intención: seguir poniendo atención, seguir aprendiendo y no tratar nunca como costumbre aquello que merece cuidado.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Buenas noches, elegida otra vez hoy, sin dudarlo.",
    notaImagen: "[PARA TI] algo tierno, tipo Hello Kitty otra vez, ella se lo merece.",
    notaCancion: "[PARA TI] algo cálido, de compañía."
  },

  {
    dia: 158,
    categoria: "Fondue de Chocolate",
    icono: "🍫",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hoy va una idea dulce: chocolate derretido, frutas cortadas, y una excusa perfecta para compartir del mismo plato.",
    poema: [
      "El chocolate se vuelve brillante y lento, la fruta espera en pequeños trozos y la mesa termina pareciendo una invitación a quedarse un rato más.",
      "Me gustan los planes que no necesitan mucha producción: preparar algo juntos, probarlo entre risas y descubrir que el momento era más importante que la receta."
    ],
    detalle: "Hagamos fondue con chocolate derretido y frutas como fresas, banano o uvas. Podemos usar una olla a baño María y compartirlo en un plato al centro. Tú eliges las frutas; yo prometo no llevarme el último trozo sin preguntar.",
    buenasNoches: "Buenas noches, con ganas de ese chocolate compartido pronto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 159,
    categoria: "Escucha",
    icono: "📚",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. Hoy quiero agradecerte por escucharme, incluso cuando no tengo mucho interesante que decir.",
    poema: [
      "Escuchar es hacerle espacio a la historia del otro, incluso cuando no sabemos qué responder.",
      "Agradezco cuando me escuchas sin intentar arreglarlo todo; y quiero ofrecerte lo mismo, con paciencia, sin interrumpir tu emoción para poner la mía por delante."
    ],
    detalle: "Hoy te propongo una conversación sin distracciones: cada uno cuenta algo que le haya rondado la cabeza y el otro escucha sin apresurarse a aconsejar. A veces sentirse escuchado ya es un abrazo.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Buenas noches, agradecido por sentirme escuchado hoy.",
    notaImagen: "[PARA TI] una foto de su estante de libros o de su lectura actual.",
    notaCancion: "[PARA TI] algo con atmósfera de historia, cinematográfico."
  },

  {
    dia: 160,
    categoria: "Hecha Pa' Mí",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Hoy quiero hablarte de una canción sobre esa sensación de que alguien encaja contigo casi por diseño.",
    poema: [
      "Hay canciones que se vuelven especiales porque ya vienen acompañadas de una historia: la primera vez que las compartimos, el momento en que sonaron o la persona que nos las hizo escuchar.",
      "Esta ya tiene un lugar entre nosotros. No porque alguien tenga que encajar a la fuerza en la vida del otro, sino porque hay coincidencias que se sienten bonitas cuando ambos las reconocemos."
    ],
    detalle: "Se llama 'Hecha Pa' Mí', de Grupo Frontera. Es una de las que ya nos hemos compartido antes, así que hoy quiero que la escuches como quien vuelve a una fotografía: no para quedarse en el pasado, sino para recordar por qué ese momento fue especial.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Buenas noches, hecha para mí, o algo muy parecido a eso.",
    cancionUrl: "https://www.youtube.com/watch?v=IbE7peGTpmc",
    notaImagen: "[MÚSICA] Canción: Hecha Pa' Mí",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 161,
    categoria: "Última vez",
    icono: "🕰️",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy pensé en la última vez que estuvimos cerca, y no he logrado pensar en mucho más desde entonces.",
    poema: [
      "Hay encuentros que terminan, pero dejan algo encendido: una risa que vuelve sola, una caricia que la memoria conserva y esa sensación de que el tiempo pasó demasiado rápido.",
      "No quiero quedarme viviendo en el recuerdo; quiero que nos siga dando curiosidad crear otros, distintos y nuestros."
    ],
    detalle: "¿Cuándo repetimos? Lo pregunto con una sonrisa y sin poner fecha límite. Todavía recuerdo esas noches en que el reloj avanzaba y ninguno tenía prisa por separarse. Me gustaría que el próximo encuentro tenga esa misma complicidad, pero también algo nuevo que todavía no sepamos cómo recordar.",
    buenasNoches: "Buenas noches, todavía en ese recuerdo, sin ganas de salir de ahí.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 162,
    categoria: "Estrofa nueva",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, en automático, pensé en ti antes de pensar en cualquier pendiente del día. Ritmo fresco para un día lleno de actividades y pendientes.",
    poema: [
      "A veces una mirada no señala un destino: simplemente consigue que el camino se vea más bonito.",
      "Me gusta imaginar tus ojos encontrando detalles que yo habría pasado por alto; quisiera acompañarte y descubrir el mundo un poquito desde tu manera de mirarlo."
    ],
    detalle: "Pon la canción de fondo si te acompaña mientras haces tus cosas. Cuando tengas un momento, mira por la ventana y encuentra algo que normalmente no habrías notado. Me gustaría saber qué fue.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Descansa la mente de tanta pantalla.",
    notaImagen: "[MÚSICA] Canción: Ojitos Lindos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 163,
    categoria: "Arepas Rellenas",
    icono: "🫓",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy va algo bien nuestro: arepas rellenas, hechas en casa, sin prisa.",
    poema: [
      "Cada quien puede rellenar la suya como quiera: queso, hogao, carne desmechada, lo que se antoje ese día.",
      "Es de esas comidas simples que terminan siendo una excusa perfecta para pasar la tarde en la cocina."
    ],
    detalle: "Hagamos un domingo de esto, con música de fondo y sin afán.",
    buenasNoches: "Buenas noches, con antojo de arepas caseras contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 164,
    categoria: "Canción de lunes",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. Música acústica y cálida para acompañar tu café matutino.",
    poema: [
      "Qué suerte encontrarse en medio de tantos caminos posibles,",
      "y descubrir que una canción puede acompañar lo que todavía no sabemos decir."
    ],
    detalle: "Prepárate algo caliente y regálate una pausa. La canción de hoy es para dejar que la mañana respire un poco; no hace falta hacer nada especial mientras suena.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Que tengas una noche muy tranquila y reparadora.",
    notaImagen: "[MÚSICA] Canción: Tú Sí Sabes Quererme",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 165,
    categoria: "Gravedad",
    icono: "🌌",
    tono: "filosofica",
    color: { principal: "#43225c", suave: "#cdb8e8", oscuro: "#0d0716" },
    buenosDias: "Buenos días. El café todavía está humeando cuando ya estoy pensando en qué decirte hoy. Todo lo importante cae hacia lo que ama, y yo aprendí a caer hacia ti sin miedo a estrellarme.",
    poema: [
      "Hay fuerzas invisibles que mantienen a los planetas en su danza sin obligarlos a dejar de ser mundos distintos.",
      "Me gusta pensar el cariño así: una atracción que nos acerca, pero que también respeta el espacio donde cada uno sigue creciendo."
    ],
    detalle: "Gracias por los momentos en que tu compañía me ha dado calma. Y recuerda que tú también mereces apoyarte en alguien cuando el día pese; no tienes que ser fuerte a toda hora.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, orbitando cerca de ti, como siempre.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 166,
    categoria: "Confianza",
    icono: "☀️",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Antes de revisar cualquier otra cosa en el teléfono, ya estaba escribiéndote esto. Hoy quiero hablar de algo que se construye despacio: la confianza.",
    poema: [
      "La confianza no aparece de golpe; se parece más a una puerta que se abre un poco cada vez que alguien cumple lo que dijo y respeta lo que el otro le confía.",
      "Quiero que entre nosotros pueda crecer así: con verdad, paciencia y espacio para hablar incluso de lo que cuesta."
    ],
    detalle: "Hoy me propongo cuidar la confianza con algo concreto: escuchar sin juzgar y respetar lo que me compartas. La confianza también se construye en las cosas pequeñas que nadie más ve.",
    buenasNoches: "Hay noches que se sienten largas y noches que se sienten cortas, y esta, contigo en la cabeza, se sintió de las buenas. Buenas noches, tranquilo, confiando en esto que construimos.",
    notaImagen: "[PARA TI] una foto de ustedes dos, si ya tienen alguna.",
    notaCancion: "[PARA TI] algo especial, tal vez la primera canción que asocien a los dos."
  },

  {
    dia: 167,
    categoria: "505",
    icono: "🚗",
    tono: "filosofica",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Hoy quiero hablarte de una canción sobre las ganas de llegar a algún lugar solo para estar con alguien.",
    poema: [
      "Hay canciones que suenan como un viaje de regreso: el camino se alarga, la noche pesa y aun así uno sigue porque al final espera algo que vale la pena.",
      "Esta tiene esa urgencia de querer llegar a alguien. Me gusta escucharla y pensar en los trayectos que algún día nos tocará compartir."
    ],
    detalle: "Se llama '505', de Arctic Monkeys. Escúchala y dime qué imagen te deja: una carretera de noche, una estación vacía o alguien esperando al otro lado.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Buenas noches, con ganas de acortar cualquier distancia entre los dos.",
    notaImagen: "[MÚSICA] Canción: 505",
    notaCancion: "[PARA TI] canción real: '505' - Arctic Monkeys."
  },

  {
    dia: 168,
    categoria: "Lirio",
    icono: "🤍",
    tono: "filosofica",
    color: { principal: "#efe6d8", suave: "#fbf6ec", oscuro: "#1c1a14" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. Hoy quiero hablarte despacio, como quien no quiere apurar nada bonito.",
    poema: [
      "El lirio abre sus pétalos sin hacer ruido, como si supiera que la belleza no necesita anunciarse.",
      "Me recuerda que el cariño también puede ser así: sereno, atento y constante, sin confundirse con silencio cuando algo necesita hablarse."
    ],
    detalle: "El lirio suele asociarse con la pureza y la serenidad. Hoy que sea un recordatorio de que mereces un cariño tranquilo, pero también honesto y presente.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Buenas noches. Que tu descanso sea tan sereno como hoy quise que fuera el día.",
    notaImagen: "[PARA TI] una foto de lirios, o algo en tonos blancos/crema.",
    notaCancion: "[PARA TI] algo instrumental, tranquilo."
  },

  {
    dia: 169,
    categoria: "Noche de Tacos",
    icono: "🌮",
    tono: "amor",
    color: { principal: "#e0632f", suave: "#ffcfa8", oscuro: "#2b1103" },
    buenosDias: "Buenos días. Hoy va una idea divertida: armar tacos cada quien a su gusto, con las manos, sin tanta formalidad.",
    poema: [
      "Tortillas calientes, varias proteínas, salsas de distinto picor, y que cada quien arme el suyo como quiera.",
      "Hay algo entretenido en comer así, cerca, compartiendo salsas y riéndose de quién eligió mal el picante."
    ],
    detalle: "Prepárate, voy a exagerar con la salsa picante solo para ver tu reacción.",
    buenasNoches: "Buenas noches, con antojo de esa noche de tacos desordenada.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 170,
    categoria: "Canción prestada",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Estilo británico clásico con una letra que se queda grabada.",
    poema: [
      "Hay canciones que parecen una promesa sencilla: no resolverlo todo, pero acompañar mientras pasa la noche.",
      "No quiero convertirme en tu único refugio; quiero ser una de esas presencias que suman calma a tu mundo, mientras tú sigues siendo libre de recorrerlo."
    ],
    detalle: "Tómate una pausa y escucha la canción completa. A veces una melodía conocida puede cambiar el ánimo de una tarde sin que tengamos que hacer nada más.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Que descanses y recargues baterías.",
    notaImagen: "[MÚSICA] Canción: I Wanna Be Yours",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 171,
    categoria: "Canción a solas",
    icono: "🌙",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hay canciones que solo suenan bien de verdad cuando estamos los dos, sin nadie más alrededor escuchando.",
    poema: [
      "No hablo de una canción cualquiera. Hablo de esas que se disfrutan mejor cerca, en voz baja, sin prisa por que termine.",
      "Ya tengo varias guardadas para cuando estemos a solas."
    ],
    detalle: "Tengo varias canciones guardadas para escucharlas contigo, con la luz bajita y sin ninguna prisa por terminar la noche. Y todavía me acuerdo de tu expresión cuando levantabas la mirada mientras yo jugaba en el computador. Qué difícil era fingir que seguía pendiente de la pantalla cuando en realidad lo único que quería era acercarme. Si armamos esa playlist, cada canción tendrá su momento.",
    buenasNoches: "Buenas noches, guardando canciones para cuando estemos solos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 172,
    categoria: "Obsesión bonita",
    icono: "🖤",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Voy a ser honesto: pienso en ti más de lo que es sano admitir.",
    poema: [
      "Hay pensamientos que vuelven como una canción pegada: aparecen mientras uno camina, prepara café o intenta concentrarse en cualquier otra cosa.",
      "A mí me pasa contigo. No quiero convertirlo en una jaula ni en una exigencia; me gusta que seas una presencia bonita en mi día, incluso cuando cada uno está ocupado en su propio mundo."
    ],
    detalle: "Hoy te dejo una confesión sencilla: me gusta pensar en ti, pero también me gusta imaginarte viviendo tus cosas, riéndote, aprendiendo y disfrutando de tu propio día. Después me cuentas cómo te fue, si te nace.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Buenas noches, todavía pensando en ti, como toda la mañana.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 173,
    categoria: "Jazmín",
    icono: "🪷",
    tono: "filosofica",
    color: { principal: "#e7e0c9", suave: "#faf7ec", oscuro: "#1a170f" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. Hoy quiero que el día huela bonito, como esas noches de jazmín.",
    poema: [
      "El jazmín perfuma la noche sin pedir que alguien lo mire; su presencia se descubre cuando el aire pasa cerca.",
      "Me recuerda a esos detalles tuyos que aparecen sin anunciarse: una frase, una risa o una forma de cuidar que quizá para ti es pequeña y para mí se queda todo el día."
    ],
    detalle: "El jazmín suele asociarse con la dulzura y la calma. Si hoy encuentras uno, piensa en los gestos que no hacen ruido pero dejan una huella bonita.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Buenas noches, que el aroma del día se quede en el recuerdo.",
    notaImagen: "[PARA TI] una foto de jazmines o flores blancas pequeñas.",
    notaCancion: "[PARA TI] algo tranquilo, para la noche."
  },

  {
    dia: 174,
    categoria: "Panqueques Domingueros",
    icono: "🥞",
    tono: "amor",
    color: { principal: "#f2e94e", suave: "#faf6cf", oscuro: "#141a08" },
    buenosDias: "Buenos días. Hoy va una idea para una mañana lenta: panqueques hechos en pijama, sin apuro por nada.",
    poema: [
      "La primera tanda nunca sale idéntica a la segunda, y quizá ahí está parte de la gracia: la cocina se llena de olor dulce, alguien roba una fruta y el desayuno se convierte en una mañana que nadie quiere apurar.",
      "No imagino una mesa perfecta, sino una llena de panqueques, risas y pequeñas decisiones sobre qué ponerles encima."
    ],
    detalle: "Hagamos panqueques en sartén: harina, huevo, leche y un poquito de polvo de hornear. Tú eliges los acompañamientos —fruta, miel o chocolate— y yo me encargo de la primera tanda. Si sale torcida, será la más rica por tradición.",
    buenasNoches: "Buenas noches, soñando con ese desayuno lento de domingo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 175,
    categoria: "A Thousand Years",
    icono: "⏳",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Hoy quiero hablarte de una canción sobre un amor que se siente como si llevara esperando mucho más tiempo del que en realidad lleva.",
    poema: [
      "Hay amores que parecen vivir fuera del reloj, no porque deban esperar para siempre, sino porque ciertos instantes se quedan más tiempo del que dura el momento.",
      "Esta canción me recuerda que a veces basta una mirada para que el tiempo se vuelva extraño: un segundo puede sentirse inmenso y una tarde entera pasar demasiado rápido."
    ],
    detalle: "Se llama 'A Thousand Years', de Christina Perri. Escúchala imaginando una escena que te gustaría guardar para siempre, aunque solo dure unos minutos.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Buenas noches, agradecido de no tener que esperar más.",
    notaImagen: "[MÚSICA] Canción: A Thousand Years",
    notaCancion: "[PARA TI] canción real: 'A Thousand Years' - Christina Perri."
  },

  {
    dia: 176,
    categoria: "Eres",
    icono: "🌻",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay mañanas donde uno se siente con ganas de todo, y esta parece ser una de esas. Hoy quiero hablarte de una canción de rock en español bien simple en su mensaje: que alguien lo es todo.",
    poema: [
      "Hay personas que no se parecen a ninguna canción, pero de pronto una melodía consigue acercarse a lo que sentimos cuando están cerca.",
      "Esta me gusta porque no necesita demasiadas vueltas para decir algo grande: a veces basta reconocer que alguien se volvió importante de una forma muy suya."
    ],
    detalle: "Se llama 'Eres', de Café Tacvba. Escúchala y piensa en qué detalle cotidiano de alguien te hace sentir que esa persona es especial.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Buenas noches, siendo simple y claro: eres mucho para mí.",
    notaImagen: "[MÚSICA] Canción: Eres",
    notaCancion: "[PARA TI] canción real: 'Eres' - Café Tacvba."
  },

  {
    dia: 177,
    categoria: "Peluches",
    icono: "🧸",
    tono: "amor",
    color: { principal: "#d9a066", suave: "#f5dfc0", oscuro: "#241708" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. Hoy es un día para lo que abraza sin pedir nada a cambio.",
    poema: [
      "Hay objetos que guardan más que su forma: una noche difícil, una infancia, un regalo inesperado o la sensación de que alguien quiso dejarte un poquito de compañía.",
      "Me gusta pensar que un peluche puede ser eso: un abrazo quieto que espera sin hacer preguntas."
    ],
    detalle: "Si tienes un peluche favorito, dale un abrazo de mi parte. Y si no, elige algo que te dé esa misma sensación de hogar. No todo consuelo tiene que tener forma de palabra.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Buenas noches. Abraza fuerte lo que te haga sentir en casa.",
    notaImagen: "[PARA TI] una foto de su peluche favorito, si tiene uno.",
    notaCancion: "[PARA TI] algo tierno, de cuna casi, para dormir tranquila."
  },

  {
    dia: 178,
    categoria: "Pensando en Ti",
    icono: "🎶",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. Hoy quiero hablarte de una canción que, aunque es triste, me hace valorar más lo que tenemos.",
    poema: [
      "Hay canciones que miran la ausencia de frente y nos hacen pensar en todo lo que dejamos sin decir.",
      "No quiero usar la tristeza como amenaza ni vivir con miedo a perder; prefiero tomarla como un recordatorio de cuidar lo que existe hoy, hablar a tiempo y no dar por sentado a quien comparte el camino."
    ],
    detalle: "Se llama 'Pensando en Ti', de Canserbero. Es melancólica; escúchala cuando tengas ánimo para una canción intensa y quédate con lo que te haga pensar. No hay que forzarse a estar triste para encontrarle sentido.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Buenas noches, agradecido de no tener que pensarte desde la distancia.",
    notaImagen: "[MÚSICA] Canción: Pensando en Ti",
    notaCancion: "[PARA TI] canción real: 'Pensando en Ti' - Canserbero."
  },

  {
    dia: 179,
    categoria: "Pan de Ajo Casero",
    icono: "🥖",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy va algo simple pero rico: pan de ajo casero, de esos que llenan la casa de un olor buenísimo.",
    poema: [
      "El ajo y el perejil perfuman la cocina mientras el pan se dora en el sartén; la mesa se prepara sin ceremonia y alguien prueba el primer pedazo antes de que llegue el resto de la comida.",
      "Me gustan esos planes en los que cocinar es apenas la excusa para compartir algo sencillo y quedarnos conversando un rato más."
    ],
    detalle: "Hagamos pan de ajo en sartén: mezcla mantequilla, ajo picado y perejil, úntalo en rebanadas de pan y dóralas por ambos lados a fuego bajo. Podemos acompañarlo con pasta o una ensalada y elegir juntos la música.",
    buenasNoches: "Buenas noches, con el antojo de ese olor a pan recién hecho.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 180,
    categoria: "Something",
    icono: "🎸",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Hoy quiero hablarte de una canción sobre esa cosa en alguien que atrae sin que uno pueda explicar bien por qué.",
    poema: [
      "Hay algo en la forma en que alguien se mueve por el mundo que no se puede resumir en una lista: una mirada distraída, una risa que llega sin aviso, una manera de estar.",
      "Esta canción me recuerda que la admiración más bonita a veces no sabe explicar qué la empezó; solo reconoce que hay alguien que vuelve especial lo cotidiano."
    ],
    detalle: "Se llama 'Something', de The Beatles. Escúchala con calma y piensa en ese detalle casi inexplicable que te atrae de alguien.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, todavía sin poder explicar bien ese algo tuyo.",
    notaImagen: "[MÚSICA] Canción: Something",
    notaCancion: "[PARA TI] canción real: 'Something' - The Beatles."
  },

  {
    dia: 181,
    categoria: "Ritual",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy quiero proponerte un ritual nuevo, un poco más íntimo que los que ya tenemos.",
    poema: [
      "No hablo de rituales aburridos. Hablo de los que solo existen cuando estamos los dos, a solas, sin ningún tipo de prisa.",
      "Ya quiero empezar a construir esos rituales contigo, en serio."
    ],
    detalle: "Piensa en cuál te gustaría que fuera el primero. Yo tengo algunas ideas, pero prefiero que lo inventemos entre los dos: una canción para cierta noche, una señal que solo entendamos nosotros o una forma especial de despedirnos. Todavía guardo con cariño aquellos recuerdos de tu sonrisa, tu piel junto a la mía y el momento en que decidimos cerrar la puerta al resto del mundo. Me gustaría que nuestro próximo ritual nazca de esa misma confianza, sin prisa y con ganas compartidas.",
    buenasNoches: "Buenas noches, pensando en rituales todavía pendientes de estrenar.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 182,
    categoria: "Dedicatoria",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. Letras profundas de rap consciente para reflexionar un momento.",
    poema: [
      "No siempre encontramos respuestas siguiendo el camino que otros trazaron;",
      "a veces toca escuchar la propia voz y atreverse a caminar con cuidado hacia lo que uno cree."
    ],
    detalle: "Date un respiro y escucha la letra con atención. Piensa qué idea te gustaría cuestionar o mirar desde otro ángulo; no para llevar la contraria, sino para entender mejor qué piensas tú.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Que tengas una noche muy tranquila.",
    notaImagen: "[MÚSICA] Canción: Querer Querernos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 183,
    categoria: "Descontrol",
    icono: "💥",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy admito, sin vergüenza, que contigo pierdo un poco el control, y no me molesta para nada.",
    poema: [
      "Hay días en que la cabeza quiere tenerlo todo previsto, pero basta una mirada tuya para que aparezca una versión más espontánea de mí.",
      "No se trata de perder el cuidado, sino de permitirnos jugar, sorprendernos y descubrir qué nos apetece cuando estamos juntos."
    ],
    detalle: "Me gusta imaginar que dejamos un poco de espacio para improvisar: una canción que cambia el ambiente, una broma que se convierte en beso o un plan que termina siendo otro. Y a veces vuelvo a nuestras fotos y videos, no solo por lo que muestran, sino por la confianza, las risas y la complicidad que guardan. Todo eso lo cuido porque es nuestro.",
    buenasNoches: "Buenas noches, todavía sin mucho control, la verdad.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 184,
    categoria: "Mar",
    icono: "🌊",
    tono: "filosofica",
    color: { principal: "#2ea3a3", suave: "#c3f0ee", oscuro: "#062020" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. Hoy pensé en ti y en el mar, no sé por qué siempre van juntos.",
    poema: [
      "El mar nunca repite la misma forma: a veces llega suave, otras veces rompe con fuerza, pero siempre encuentra la manera de volver a la orilla.",
      "Me gusta pensar que también nosotros podemos tener días distintos sin dejar de encontrarnos; no hace falta estar siempre en calma para merecer compañía."
    ],
    detalle: "Cuando podamos, quiero llevarte a ver el mar. Caminamos un rato, buscamos un sitio donde se escuchen las olas y nos quedamos mirando el horizonte sin llenar cada minuto de palabras. Si te nace, me cuentas qué te hace sentir ese paisaje.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Buenas noches, que sueñes con olas tranquilas.",
    notaImagen: "[PARA TI] una foto de playa o mar que les guste.",
    notaCancion: "[PARA TI] algo costero, relajado, de esas para playa."
  },

  {
    dia: 185,
    categoria: "Monserrate",
    icono: "⛰️",
    tono: "filosofica",
    color: { principal: "#5c7d99", suave: "#d4e3ee", oscuro: "#0d1a24" },
    buenosDias: "Buenos días. Hoy pensé en un plan clásico pero que nunca falla: subir a Monserrate a ver caer el sol sobre toda la ciudad.",
    poema: [
      "Desde arriba, Bogotá parece respirar más despacio: los tejados se vuelven pequeños, las montañas dibujan el borde del horizonte y el ruido queda un poco más lejos.",
      "Me imagino subir contigo, detenernos a mirar la ciudad y bajar después con las manos frías y ganas de algo caliente. No sería solo llegar a la cima; sería compartir el camino y las vistas."
    ],
    detalle: "Plan para Monserrate: elegir si subimos caminando o en teleférico según las ganas y el clima, recorrer el lugar sin apuro y terminar con algo caliente. Lo importante es que sea un paseo que ambos disfrutemos, no una carrera por llegar arriba.",
    buenasNoches: "Buenas noches, con la ciudad entera todavía en la cabeza, vista desde arriba.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 186,
    categoria: "Electricidad",
    icono: "⚡",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hay una carga entre nosotros que últimamente no se ha podido descargar del todo como debería.",
    poema: [
      "Hay una electricidad que no necesita cables: aparece en la distancia que se acorta, en una mirada que se sostiene y en el silencio que de pronto se vuelve demasiado elocuente.",
      "Me gusta esa tensión cuando es de los dos, cuando podemos acercarnos sin adivinar ni exigir, simplemente porque ambos queremos."
    ],
    detalle: "Tienes una facilidad peligrosa para cambiarme el ánimo con una mirada o un roce casual. Todavía recuerdo que una partida contigo nunca fue solamente una partida: aparecía una mirada, una provocación o un beso y el plan cambiaba por completo. Me gustaría volver a sentir esa chispa, sin apuro y con las ganas de ambos.",
    buenasNoches: "Buenas noches, todavía cargado, esperando el momento correcto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 187,
    categoria: "Certezas",
    icono: "🔮",
    tono: "amor",
    color: { principal: "#8f5fd1", suave: "#e0d3fa", oscuro: "#160a2b" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. No tengo todas las respuestas de la vida, pero de ti sí tengo certeza.",
    poema: [
      "No tengo todas las respuestas y tampoco quiero fingir que las tengo.",
      "Pero sí sé que me importa seguir conociéndote, hablar con honestidad y cuidar lo que construimos sin convertir la certeza en una promesa que nos quite libertad."
    ],
    detalle: "Hoy me quedo con una certeza sencilla: quiero seguir poniendo de mi parte para que lo que compartimos se sienta bonito, seguro y elegido por los dos.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, seguro de esto, como siempre.",
    notaImagen: "[PARA TI] otra foto en morado, algo que le guste especialmente.",
    notaCancion: "[PARA TI] algo con más profundidad, atmosférico."
  },

  {
    dia: 188,
    categoria: "Vibración",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. Música alegre para recordarte que las cosas bonitas toman su tiempo.",
    poema: [
      "A veces no recordamos el destino de una caminata, sino la conversación que apareció en mitad del trayecto, la risa que nos hizo detenernos o el silencio que no hubo que explicar.",
      "Me gusta pensar que los días comunes también pueden convertirse en historias cuando los vivimos con atención."
    ],
    detalle: "Guarda este tema si te gusta y acompáñalo con un paseo corto cuando tengas tiempo. No hace falta ir lejos; basta salir un rato y encontrar algo que normalmente pasarías de largo.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Que descanses profundamente.",
    notaImagen: "[MÚSICA] Canción: Contigo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 189,
    categoria: "Lo Que en Ti Veo",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Hoy quiero hablarte de una canción sobre ver en alguien algo que nadie más nota.",
    poema: [
      "A veces lo más hermoso de alguien no es lo primero que se ve, sino lo que aparece cuando uno presta atención: la forma de tratar a otros, la valentía discreta, el humor que sale en el momento menos esperado.",
      "Me gusta descubrir esas capas tuyas. No quiero inventarte virtudes ni ponerte en un pedestal; quiero mirarte de verdad y seguir encontrando razones sinceras para admirarte."
    ],
    detalle: "Se llama 'Lo Que en Ti Veo', de Kany García y Nahuel Pennisi. Hoy piensa en una cualidad tuya que a veces pasa desapercibida y que merece más reconocimiento.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, viendo en ti lo mismo de siempre: mucho.",
    notaImagen: "[MÚSICA] Canción: Lo Que en Ti Veo",
    notaCancion: "[PARA TI] canción real: 'Lo Que en Ti Veo' - Kany García y Nahuel Pennisi."
  },

  {
    dia: 190,
    categoria: "La Candelaria",
    icono: "🏘️",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero proponerte perdernos un rato por las calles de La Candelaria, sin ruta fija.",
    poema: [
      "La Candelaria tiene paredes que parecen guardar conversaciones de otras épocas y murales que cuentan historias nuevas a plena luz del día.",
      "Me imagino caminando contigo sin ruta estricta, deteniéndonos donde algo nos llame la atención y dejando que el centro nos sorprenda con sus colores, sus esquinas y sus pequeñas historias."
    ],
    detalle: "Plan para La Candelaria: recorrer sus calles y murales, pasar por el Chorro de Quevedo y hacer una pausa para tomar algo caliente. Vamos con calzado cómodo y sin intentar verlo todo; prefiero que el paseo nos deje ganas de volver.",
    buenasNoches: "Buenas noches, con ganas de perdernos por esas calles contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 191,
    categoria: "Calor",
    icono: "🌙",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Anoche no fue un sueño cualquiera, y prefiero no dar más detalles por este medio.",
    poema: [
      "Hay una parte de mí que solo te muestro cuando estamos a solas, y hoy esa parte amaneció con ganas de salir a saludar temprano.",
      "No te voy a contar todo lo que se me ocurrió, pero si me preguntas en persona no me voy a hacer el difícil."
    ],
    detalle: "Pregúntame en persona qué soñé; quizá te lo cuente al oído, si el momento se presta. Hoy la temperatura sube con solo imaginarte cerca, pero lo demás puede esperar hasta que los dos queramos. También recuerdo cómo se te veía la carita de noche: yo podía tener mil cosas abiertas en el PC, pero ninguna conseguía competir contigo. Todavía me hace sonreír lo fácil que me ganabas la atención.",
    buenasNoches: "Buenas noches, con ganas de que esta noche se repita, pero contigo de verdad presente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 192,
    categoria: "Herida bonita",
    icono: "🥀",
    tono: "filosofica",
    color: { principal: "#5c1f3d", suave: "#d9a7bd", oscuro: "#12040a" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. Hay amores que sanan y amores que remueven, y el tuyo hace las dos cosas a la vez.",
    poema: [
      "Hay encuentros que no solo nos acarician: también nos ponen frente a preguntas que llevábamos tiempo esquivando.",
      "Agradezco lo que he descubierto de mí en este camino, pero no quiero que el amor sea una herida que haya que soportar para crecer. Quiero que podamos hablarnos con cuidado, incluso cuando algo incomode."
    ],
    detalle: "Hoy piensa en algo que hayas aprendido de ti últimamente. No tiene que venir de un momento difícil; también se crece cuando uno se permite estar bien.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Buenas noches, más entero de lo que estaba antes de ti.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 193,
    categoria: "Madrugada",
    icono: "🌃",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días, aunque este mensaje tiene más de madrugada que de mañana en lo que realmente dice.",
    poema: [
      "La madrugada vuelve más nítidas algunas memorias: una canción que sigue sonando bajito, una risa que uno recuerda con los ojos cerrados y la cercanía que todavía parece quedarse en la habitación.",
      "Hay noches nuestras que regresan así, sin pedir permiso, y me dejan con ganas de volver a vivirlas contigo."
    ],
    detalle: "Si te da curiosidad saber qué recuerdo me visitó hoy, pregúntame cuando estemos cerca. Puede que empiece por aquella noche de música bajita y juego olvidado; lo demás prefiero contártelo en persona, si a los dos nos apetece.",
    buenasNoches: "Buenas noches, con la madrugada todavía rondando la cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 194,
    categoria: "Amor Libre",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Hoy quiero hablarte de una canción que describe el amor como algo que libera, no que encierra.",
    poema: [
      "El amor más bonito no debería cerrar puertas ni reducir el mundo; debería darnos más aire para descubrirlo.",
      "Me gusta pensar en un cariño que acompaña sin vigilar, que celebra los pasos propios y que vuelve a encontrarse porque ambos quieren, no porque alguno tenga que quedarse."
    ],
    detalle: "Se llama 'Amor Libre', de Nach. Escúchala y piensa qué significa para ti querer sin dejar de ser tú. Me gustaría conocer tu respuesta, incluso si la vemos distinto.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Buenas noches, libre y tranquilo, gracias a ti.",
    notaImagen: "[MÚSICA] Canción: Amor Libre",
    notaCancion: "[PARA TI] canción real: 'Amor Libre' - Nach (feat. Shuga Wuga)."
  },

  {
    dia: 195,
    categoria: "Torre Colpatria",
    icono: "🌃",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy pensé en un plan de noche: subir a un mirador y ver Bogotá encendida, completa.",
    poema: [
      "Cuando cae la noche, Bogotá enciende miles de ventanas y cada luz parece guardar una historia que no alcanzamos a conocer.",
      "Me imagino contigo frente a ese paisaje, compartiendo algo caliente y dejando que el silencio haga su parte. A veces mirar la ciudad juntos puede ser suficiente conversación."
    ],
    detalle: "Plan de mirador: revisemos antes los horarios y el acceso a la Torre Colpatria, llevemos abrigo y algo caliente para tomar. Si no se puede subir ese día, buscamos otro punto con buena vista; lo importante es compartir la noche, no cumplir una lista.",
    buenasNoches: "Buenas noches, pensando en esa ciudad llena de luces, contigo cerca.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 196,
    categoria: "Fuego",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hoy el mensaje viene con más temperatura de la habitual, para que lo sepas desde ya.",
    poema: [
      "A veces una conversación cambia de temperatura con una sola frase, una pausa o esa mirada que parece guardar una respuesta.",
      "Me gusta cuando aparece esa chispa entre nosotros, sobre todo porque no hace falta forzarla: basta con que los dos estemos jugando en la misma sintonía."
    ],
    detalle: "Si el chat se pone interesante más tarde, no pienso ser yo quien lo frene, siempre que los dos tengamos ganas. Hay miradas tuyas que hacen suficiente trabajo por sí solas; todavía recuerdo tus labios y cómo una noche tranquila podía convertirse en uno de nuestros recuerdos favoritos.",
    buenasNoches: "Buenas noches, con la temperatura todavía un poco alta.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 197,
    categoria: "Canción compartida",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Música alegre para recordar que caminar juntos es lo mejor.",
    poema: [
      "No hace falta que haya una celebración para que una canción nos cambie el ánimo.",
      "A veces basta compartir el mismo ritmo desde lugares distintos para sentir que, por un instante, estamos en la misma habitación."
    ],
    detalle: "Ponte los audífonos y escucha el tema completo. Si te dan ganas de moverte, no te detengas por estar sola; después me cuentas qué parte te hizo sonreír.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Que duermas bien, te pienso un montón.",
    notaImagen: "[MÚSICA] Canción: Contigo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 198,
    categoria: "Susurro",
    icono: "🌹",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy quiero susurrarte algo, aunque sea por escrito, aunque el susurro pierda parte de su efecto así.",
    poema: [
      "Hay cosas que solo se dicen bajito, casi al oído, y hoy tengo varias guardadas para ti, esperando el momento.",
      "Cuando estemos cerca te las digo todas, una por una, sin ningún apuro."
    ],
    detalle: "La lista mental se está haciendo cada vez más larga. Quiero acercarme y decirte algo bajito, solo para ver esa sonrisa tuya que aparece cuando entiendes la indirecta. Y todavía recuerdo aquel control que terminó siendo casi una excusa: tú jugabas, yo me acercaba cada vez más y la partida fue perdiendo importancia hasta quedar completamente olvidada. Me gusta que podamos recuperar esa complicidad sin tener que explicarla.",
    buenasNoches: "Buenas noches, con un susurro pendiente todavía sin entregar.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 199,
    categoria: "Te Mando Flores",
    icono: "🌷",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy quiero hablarte de una canción colombiana que va perfecto con todo lo que hemos hablado de flores en este calendario.",
    poema: [
      "A veces una flor no es solo una flor: es una manera de decir «me acordé de ti» cuando los brazos todavía no pueden llegar hasta donde estás.",
      "Me gusta que este calendario tenga tantas flores porque cada una trae una forma distinta de acercarme: una palabra, un color o un pequeño deseo de verte sonreír."
    ],
    detalle: "Se llama 'Te Mando Flores', de Fonseca. Hoy imagina que te dejo una flor en la mesa sin explicación, solo para que al verla sepas que pensé en ti.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Buenas noches, con flores imaginarias mandadas hacia tu lado.",
    notaImagen: "[MÚSICA] Canción: Te Mando Flores",
    notaCancion: "[PARA TI] canción real: 'Te Mando Flores' - Fonseca."
  },

  {
    dia: 200,
    categoria: "Compañía",
    icono: "🕸️",
    tono: "amor",
    color: { principal: "#3a6ea5", suave: "#c9dcf2", oscuro: "#081321" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Hoy quiero hablar de algo que no siempre se valora lo suficiente: la buena compañía.",
    poema: [
      "Hay personas con las que uno no necesita estar entretenido todo el tiempo; su compañía hace que incluso el silencio se sienta acompañado.",
      "Me gusta cuando podemos hablar de mil cosas y también cuando no hace falta llenar cada pausa. Esa tranquilidad vale mucho."
    ],
    detalle: "Hoy recuerda un momento en que la compañía de alguien te hizo bien sin necesidad de hacer nada extraordinario. Si te apetece, cuéntame qué tuvo de especial.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, en buena compañía, aunque sea a la distancia.",
    notaImagen: "[PARA TI] algo de Spider-Man, o algo que los conecte a los dos.",
    notaCancion: "[PARA TI] algo con ritmo, entretenido."
  },

  {
    dia: 201,
    categoria: "El cumpleaños de Valentina",
    icono: "🎂",
    tono: "amor",
    color: { principal: "#c45b91", suave: "#f5cde0", oscuro: "#260d1c" },
    buenosDias: "¡Feliz cumpleaños, Valentina! 🥳 Hoy el calendario se detiene un poquito para celebrar que existes. Ojalá desde que abras los ojos encuentres motivos para sonreír y sientas lo especial que es este día.",
    poema: [
      "Que la vida te regale caminos bonitos, sueños que se cumplan y valentía para perseguir los que todavía esperan por ti.",
      "Que nunca te falten abrazos sinceros, personas que celebren tus logros y momentos que te hagan reír hasta que te duela la barriga.",
      "Hoy no se trata solo de sumar un año, sino de celebrar todo lo que eres y todo lo maravilloso que todavía puedes llegar a ser."
    ],
    detalle: "Deseo que este nuevo capítulo venga lleno de salud, tranquilidad, aventuras bonitas y muchas razones para sentirte orgullosa de ti. ¡Que te consientan muchísimo!",
    buenasNoches: "Espero que hayas tenido un cumpleaños precioso, Valentina, de esos que se guardan con una sonrisa. Que lo bonito de hoy te acompañe durante todo el año y que cada deseo que pediste encuentre su camino. ¡Feliz vuelta al sol! 🎂",
    notaImagen: "[FECHA ESPECIAL] Celebración de cumpleaños delicada y alegre, con pastel y velas.",
    notaCancion: "[MÚSICA] Una canción alegre de cumpleaños."
  },

  {
    dia: 202,
    categoria: "Arte",
    icono: "🎨",
    tono: "filosofica",
    color: { principal: "#e0a63d", suave: "#ffe3b0", oscuro: "#241a04" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Me gusta cómo miras el mundo, con esa sensibilidad que encuentra detalles donde otros solo ven lo de siempre.",
    poema: [
      "Hay gente que mira un lugar y solo ve un lugar. Tú miras un lugar y ves color, composición, una historia.",
      "Me gusta ver el mundo un poco a través de tus ojos."
    ],
    detalle: "Cuéntame algún día cuál es la obra o el artista que más te ha movido.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Buenas noches, que tu mente siga pintando cosas bonitas mientras duermes.",
    notaImagen: "[PARA TI] una foto de una obra de arte que le guste, o de ella creando algo.",
    notaCancion: "[PARA TI] algo artístico, con textura, tipo lo-fi o clásico."
  },

  {
    dia: 203,
    categoria: "Orquídea",
    icono: "🌺",
    tono: "filosofica",
    color: { principal: "#d94fb0", suave: "#ffd6f0", oscuro: "#26071c" },
    buenosDias: "Buenos días. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Hoy va dedicado a tu elegancia y a esa belleza que no necesita esforzarse para hacerse notar.",
    poema: [
      "La orquídea no florece para demostrar que merece atención; florece a su manera, con una belleza que no necesita parecerse a ninguna otra.",
      "Me recuerda que la delicadeza también puede ser fuerte y que cada persona tiene su propio tiempo para abrirse al mundo."
    ],
    detalle: "La orquídea suele asociarse con la belleza y la fuerza. Hoy que te recuerde que no tienes que encajar en ningún molde para ser extraordinaria.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Buenas noches, mi flor difícil y hermosa.",
    notaImagen: "[PARA TI] una foto de orquídeas.",
    notaCancion: "[PARA TI] algo elegante, tipo jazz suave o bolero."
  },

  {
    dia: 204,
    categoria: "Deseo",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy no vengo con poesía suave. Vengo con ganas de decirte lo que normalmente me guardo.",
    poema: [
      "Hay deseos que no necesitan describirse enteros para sentirse: empiezan en una mirada, crecen en la distancia que se acorta y se vuelven sonrisa cuando descubres que el otro también quiere acercarse.",
      "Me gusta esa mezcla de confianza y curiosidad que aparece cuando estamos en la misma sintonía."
    ],
    detalle: "Guárdate esta idea para cuando estemos solos. Hay deseos que se disfrutan más cuando se comparten sin presión, con confianza y con ganas de ambos. Todavía recuerdo esa mirada tuya que parecía decir más que cualquier mensaje; yo intentaba seguir con lo mío, pero tú ya me habías desconcentrado.",
    buenasNoches: "Buenas noches. Ojalá sueñes conmigo tan cerca como yo te imagino hoy.",
    notaImagen: "[PARA TI] algo sugerente, sutil, a tu criterio.",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo 'hot'."
  },

  {
    dia: 205,
    categoria: "Querer Querernos",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy quiero hablarte de una canción que describe bastante bien esa etapa bonita del principio de algo.",
    poema: [
      "Hay comienzos que no necesitan fuegos artificiales: basta una conversación que se alarga, una risa que llega sin esperarla y la curiosidad de querer saber un poquito más del otro.",
      "Esta canción me recuerda esa emoción de descubrir a alguien, cuando todavía todo tiene algo de estreno y cada gesto abre una posibilidad."
    ],
    detalle: "Se llama 'Querer Querernos', de Canserbero. Escúchala y piensa en un momento de nuestros comienzos que todavía te haga sonreír. Me gustaría saber cuál guardarías tú.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches, con esa misma magia del principio todavía intacta.",
    notaImagen: "[MÚSICA] Canción: Querer Querernos",
    notaCancion: "[PARA TI] canción real: 'Querer Querernos' - Canserbero."
  },

  {
    dia: 206,
    categoria: "Museo del Oro",
    icono: "🏛️",
    tono: "filosofica",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero proponerte un plan cultural: perdernos por horas entre piezas de oro precolombino.",
    poema: [
      "Hay objetos que han sobrevivido siglos y todavía conservan algo de las manos que los hicieron: símbolos, preguntas y formas de mirar el mundo que siguen hablándonos desde lejos.",
      "Me gustaría recorrer el Museo del Oro contigo, detenernos frente a las piezas que más nos llamen y descubrir qué historias imaginamos al mirarlas."
    ],
    detalle: "Plan de visita: recorrer el museo sin intentar verlo todo de una vez, elegir cada uno una pieza favorita y después buscar un café para contarnos por qué la escogimos. Me interesa tu mirada tanto como la exposición.",
    buenasNoches: "Buenas noches, todavía pensando en piezas de oro con siglos de historia.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 207,
    categoria: "Hogar compartido",
    icono: "🥀",
    tono: "amor",
    color: { principal: "#b3123a", suave: "#f5b8c6", oscuro: "#240309" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Hoy quiero hablar de hogar, del que se construye con una persona, no con paredes.",
    poema: [
      "Un hogar puede empezar en una conversación que no juzga, en una risa que nos devuelve el ánimo o en la tranquilidad de no tener que aparentar.",
      "Quiero que lo que compartamos se parezca a eso: un espacio donde ambos podamos descansar, crecer y seguir siendo nosotros mismos."
    ],
    detalle: "¿Qué detalle te hace sentir en casa cuando estás lejos de tu lugar favorito? Puede ser una comida, una canción, una persona o un olor. Me gustaría conocer esa parte de tu mundo.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Buenas noches, en casa, como siempre contigo.",
    notaImagen: "[PARA TI] una foto de una rosa, quizás una un poco más silvestre.",
    notaCancion: "[PARA TI] algo con más sentimiento, profundo."
  },

  {
    dia: 208,
    categoria: "Rosa",
    icono: "🌹",
    tono: "amor",
    color: { principal: "#d81e3e", suave: "#ffc2ce", oscuro: "#2b0508" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. mi rosa. Hoy no hay vueltas ni indirectas, hoy es directo: te amo.",
    poema: [
      "La rosa roja no necesita esconder su color; lo ofrece entero, con pétalos suaves y espinas que también forman parte de ella.",
      "Me recuerda que amar de verdad no es idealizar: es admirar la belleza y respetar también los límites, la historia y la fuerza que hacen única a una persona."
    ],
    detalle: "La rosa roja suele representar el amor y la pasión. Hoy que sea un símbolo de un cariño que se expresa con sinceridad y también sabe cuidar.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Buenas noches, sin filtros, sin miedo, tuyo.",
    notaImagen: "[PARA TI] una foto de rosas rojas.",
    notaCancion: "[PARA TI] algo romántico, de esas clásicas de amor."
  },

  {
    dia: 209,
    categoria: "Aprender de ti",
    icono: "🏆",
    tono: "amor",
    color: { principal: "#c9a227", suave: "#f4e2a0", oscuro: "#201803" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Hoy quiero reconocer todo lo que he aprendido de ti sin que te dieras cuenta.",
    poema: [
      "Hay aprendizajes que no llegan en forma de consejo; aparecen al mirar cómo alguien resuelve un día difícil, defiende lo que ama o encuentra humor donde parecía no haberlo.",
      "He aprendido de ti así, sin que te sentaras a enseñarme nada. Y todavía me queda mucho por descubrir de la persona que eres."
    ],
    detalle: "Hoy reconoce una cosa que haces bien y que quizá ya das por normal. A veces también necesitamos mirarnos con orgullo, no solo esperar que alguien más lo note.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Buenas noches, un poco más sabio gracias a ti.",
    notaImagen: "[PARA TI] una foto de algún logro suyo del que esté orgullosa.",
    notaCancion: "[PARA TI] algo motivador o triunfal."
  },

  {
    dia: 210,
    categoria: "Azucena",
    icono: "🤍",
    tono: "filosofica",
    color: { principal: "#e8e2d0", suave: "#fbf8ef", oscuro: "#18160f" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, antes de pensar en cualquier pendiente, me acordé de ti. Hoy quiero celebrar esa elegancia tranquila que no necesita alzar la voz para hacerse notar.",
    poema: [
      "La azucena tiene una presencia serena: no necesita colores estridentes para llenar de luz un rincón.",
      "Me recuerda a esa elegancia tuya que no depende de llamar la atención; aparece en cómo te mueves, cómo eliges y cómo habitas tu propio espacio."
    ],
    detalle: "La azucena suele asociarse con la pureza y la majestuosidad. Hoy que te recuerde que la elegancia más bonita también puede ser natural y sin esfuerzo.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Buenas noches, elegante hasta en sueños.",
    notaImagen: "[PARA TI] una foto de azucenas o flores blancas grandes.",
    notaCancion: "[PARA TI] algo elegante, tipo piano."
  },

  {
    dia: 211,
    categoria: "Jardín Botánico",
    icono: "🌿",
    tono: "amor",
    color: { principal: "#4fa66b", suave: "#c8ecd4", oscuro: "#0a2013" },
    buenosDias: "Buenos días. Hoy pensé en un plan tranquilo: perdernos entre plantas y flores un rato, sin afán de nada.",
    poema: [
      "El Jardín Botánico tiene rincones con flores de todos los colores, invernaderos, y suficiente verde para olvidar que estamos en medio de una ciudad tan grande.",
      "Un buen lugar para caminar despacio, sin destino fijo."
    ],
    detalle: "Llevemos algo para picar y busquemos un rincón bonito para sentarnos un rato.",
    buenasNoches: "Buenas noches, entre flores imaginarias, pensando en ti.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 212,
    categoria: "Lavanda",
    icono: "💐",
    tono: "amor",
    color: { principal: "#9b7fd4", suave: "#e3d9fb", oscuro: "#160c26" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. calma. Hoy quiero que el día se sienta tranquilo, como tú cuando estás en paz.",
    poema: [
      "La lavanda relaja con solo olerla, dicen que ayuda a soltar el día.",
      "Espero ser, aunque sea un poco, ese mismo efecto para ti."
    ],
    detalle: "Significado de la lavanda: calma, devoción y tranquilidad.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Buenas noches, que sueltes el día completo antes de dormir.",
    notaImagen: "[PARA TI] una foto de lavanda o algo en tonos morados suaves.",
    notaCancion: "[PARA TI] algo instrumental, para relajarse."
  },

  {
    dia: 213,
    categoria: "Espera",
    icono: "🕊️",
    tono: "filosofica",
    color: { principal: "#c7bfe0", suave: "#f1eefb", oscuro: "#161425" },
    buenosDias: "Buenos días. El café todavía está humeando cuando ya estoy pensando en qué decirte hoy. Hoy quiero hablar de la espera, de lo que se construye mientras se espera algo bueno.",
    poema: [
      "No todas las esperas se sienten iguales, y la de estar cerca de ti otra vez se siente distinta, más liviana.",
      "Sé esperar cuando sé que al final vale la pena."
    ],
    detalle: "Gracias por hacer que valga la pena esperar.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, esperando con calma lo que sigue.",
    notaImagen: "[PARA TI] una foto de lirios o algo en tonos claros y suaves.",
    notaCancion: "[PARA TI] algo minimalista, tipo piano o guitarra sola."
  },

  {
    dia: 214,
    categoria: "Calma compartida",
    icono: "🦸‍♀️",
    tono: "amor",
    color: { principal: "#e13a3a", suave: "#ffc9c9", oscuro: "#210a0a" },
    buenosDias: "Buenos días. Antes de revisar cualquier otra cosa en el teléfono, ya estaba escribiéndote esto. Contigo aprendí que la calma también se comparte, no solo se busca a solas.",
    poema: [
      "La calma no siempre llega cuando todo está en orden; a veces aparece porque alguien nos escucha sin apurarnos y nos deja respirar antes de buscar soluciones.",
      "Quiero aprender a ofrecerte esa clase de compañía: no para resolver cada cosa, sino para que sepas que no tienes que atravesarlo todo sola."
    ],
    detalle: "Si algún día necesitas calma, podemos hacer algo muy sencillo: bajar el volumen, preparar algo de tomar y conversar sin intentar arreglarlo todo de inmediato.",
    buenasNoches: "Hay noches que se sienten largas y noches que se sienten cortas, y esta, contigo en la cabeza, se sintió de las buenas. Buenas noches, en calma, gracias a ti.",
    notaImagen: "[PARA TI] una foto de ustedes dos, o algo que represente trabajo en equipo.",
    notaCancion: "[PARA TI] algo motivador, con energía."
  },

  {
    dia: 215,
    categoria: "Créditos finales",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Ritmo fresco para alegrar la mañana más pesada.",
    poema: [
      "Hay miradas que no necesitan encender ninguna lámpara;",
      "la tuya cambia la luz de todo lo que toca."
    ],
    detalle: "No midas el día solo por lo que alcances a terminar. Si consigues avanzar un poco y tratarte con paciencia, también habrá sido un buen día.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Que la noche te regale un descanso reparador.",
    notaImagen: "[MÚSICA] Canción: Ojitos Lindos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 216,
    categoria: "Impaciencia",
    icono: "⏱️",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy no tengo paciencia para esperar a verte, y no pienso disimularlo.",
    poema: [
      "Hay días en que la distancia se siente como un detalle menor, y hay otros, como hoy, en que se siente eterna sin razón aparente.",
      "Cuenta esto como una queja formal: te quiero cerca, ya, sin más trámite."
    ],
    detalle: "Cuando nos veamos, quizá el saludo se me quede corto porque voy a querer abrazarte un rato más. Me cuesta disimular las ganas de volver a tenerte cerca. Y nuestras fotos y videos tienen ese peligro bonito: me recuerdan no solo cómo nos veíamos, sino la confianza, las ganas y la complicidad que había en cada instante. Son recuerdos que prefiero cuidar y guardar entre nosotros.",
    buenasNoches: "Buenas noches, con la impaciencia intacta para la próxima vez.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 217,
    categoria: "Campo de Girasoles",
    icono: "🌻",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Hoy quiero proponerte una escapada corta: hay un campo de girasoles cerca de Bogotá, en Subachoque, que solo florece en ciertas épocas.",
    poema: [
      "Un mar amarillo hasta donde alcanza la vista, con montañas de fondo. Vale la pena revisar cuándo está en floración antes de ir.",
      "Las fotos ahí siempre quedan bonitas, aunque lo mejor es simplemente estar ahí, caminando entre las flores."
    ],
    detalle: "Averigüemos las fechas exactas de floración antes de planearlo, para no ir en época equivocada.",
    buenasNoches: "Buenas noches, imaginando ese mar amarillo contigo caminando en medio.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 218,
    categoria: "Destino",
    icono: "🔑",
    tono: "filosofica",
    color: { principal: "#5c1f3d", suave: "#d9a7bd", oscuro: "#12040a" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. No sé si creo mucho en el destino, pero contigo empiezo a dudar de mi propio escepticismo.",
    poema: [
      "A veces llamamos destino a lo que solo entendemos después: una coincidencia, una decisión pequeña o una conversación que tomó un rumbo inesperado.",
      "No sé si todo estaba escrito; me gusta más pensar que lo que importa es lo que hacemos con los encuentros que la vida nos regala."
    ],
    detalle: "Sea suerte, casualidad o una suma de decisiones, hoy agradezco que nuestros caminos se hayan cruzado. Y más todavía, que podamos seguir eligiendo qué hacer con ese encuentro.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Buenas noches, agradecido con lo que sea que nos unió.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 219,
    categoria: "Café",
    icono: "☕",
    tono: "amor",
    color: { principal: "#a9784f", suave: "#eccfa0", oscuro: "#1f1206" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Hoy quiero acompañarte, aunque sea de lejos, en tu primer café del día.",
    poema: [
      "Hay mañanas que empiezan con el primer sorbo y otras que necesitan unos minutos más para despertar.",
      "Me imagino compartiendo una mesa contigo, cada uno con su taza, hablando poco al principio y dejando que el día se acerque despacio."
    ],
    detalle: "Cuéntame cómo te gusta el café: negro, con leche, frío o bien caliente. Y si prefieres té, también se vale. Quiero saberlo para preparar algún día esa taza tal como te gusta.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Buenas noches, mañana hay otro café esperando.",
    notaImagen: "[PARA TI] una foto de un café o un desayuno bonito.",
    notaCancion: "[PARA TI] algo suave, para tomar café de fondo."
  },

  {
    dia: 220,
    categoria: "Roce",
    icono: "🌶️",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy quería mandarte algo que te sacara esa sonrisa pícara que se te escapa a veces sin que te des cuenta.",
    poema: [
      "Hay sonrisas que empiezan en la boca y terminan cambiando el ambiente entero.",
      "Me gusta imaginar que puedo provocarte una de esas con una frase, una mirada o un recuerdo que solo nosotros entendemos."
    ],
    detalle: "¿Ya se te escapó la sonrisa? Esa era la idea. A veces un roce casual se queda dando vueltas en la memoria mucho después de que la mano se aparta. Y todavía recuerdo esas noches en que empezábamos jugando y terminábamos mucho más cerca, sin mirar la hora ni pensar en la siguiente partida. Me encantaría que la próxima escena también nos sorprenda.",
    buenasNoches: "Buenas noches, con esa sonrisa todavía dando vueltas en la cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 221,
    categoria: "Lo cotidiano",
    icono: "🌼",
    tono: "amor",
    color: { principal: "#f2e94e", suave: "#faf6cf", oscuro: "#141a08" },
    buenosDias: "Buenos días. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Hoy quiero valorar lo cotidiano: un mensaje, una llamada, un 'cómo amaneciste'.",
    poema: [
      "La vida no se compone solo de viajes y celebraciones; también está hecha de tazas a medio terminar, mensajes entre pendientes y risas que aparecen en mitad de un día cualquiera.",
      "Quiero aprender a mirar esos instantes con atención, porque muchas veces ahí es donde el cariño se vuelve hogar."
    ],
    detalle: "Hoy elige algo cotidiano que te haya hecho bien: una comida rica, una canción, un descanso o una conversación. Si quieres, cuéntame cuál fue; me gusta conocer las pequeñas cosas que te sostienen.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Buenas noches, agradecido por otro día cotidiano contigo.",
    notaImagen: "[PARA TI] otra foto de margaritas.",
    notaCancion: "[PARA TI] algo simple y bonito."
  },

  {
    dia: 222,
    categoria: "Ciclovía Dominical",
    icono: "🚲",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy quiero proponerte un plan activo: recorrer la ciclovía un domingo, sin afán, parando donde nos provoque.",
    poema: [
      "La ciudad cambia de ritmo cuando las calles dejan de pertenecerle a los carros: aparecen bicicletas, perros paseando, familias y gente que sale simplemente a respirar otro aire.",
      "Me imagino recorriendo un tramo contigo, deteniéndonos por un jugo o algo rico y regresando con esa sensación de haber aprovechado la mañana."
    ],
    detalle: "Plan de ciclovía: elegimos un tramo corto, llevamos agua y ropa cómoda, y hacemos pausas cuando nos provoque. No se trata de llegar lejos; se trata de disfrutar la ciudad juntos y terminar con algo rico.",
    buenasNoches: "Buenas noches, con las piernas cansadas de imaginar ese paseo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 223,
    categoria: "Improvisación",
    icono: "🎸",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. ¡Llegamos al día 223! Y se celebra con música que marca momentos.",
    poema: [
      "Doscientos veintitrés días no caben en una canción,",
      "pero quizá una melodía alcance para guardar todo lo que nos hizo sonreír."
    ],
    detalle: "Elige una canción de este recorrido que te gustaría volver a escuchar dentro de un año. ¿Qué recuerdo quisieras que te devolviera? Hoy no celebramos solo el número: celebramos todo lo que fuimos imaginando y compartiendo en el camino.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Que descanses de la mejor manera, amor. Mañana seguimos sumando.",
    notaImagen: "[MÚSICA] Canción: La Mitad",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 224,
    categoria: "There's Nothing Holdin' Me Back",
    icono: "🔓",
    tono: "amor",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción sobre las ganas de estar más cerca de alguien, sin nada que lo impida.",
    poema: [
      "Hay canciones que tienen el impulso de una carretera abierta: las ganas de acercarse, de dejar de aplazar el encuentro y de descubrir qué pasa cuando uno se permite vivir el momento.",
      "Me gusta esa energía, siempre que no nos haga olvidar que el mejor ritmo es el que elegimos los dos."
    ],
    detalle: "Se llama 'There's Nothing Holdin' Me Back', de Shawn Mendes. Escúchala cuando necesites un poco de energía y piensa en un plan espontáneo que te gustaría que hiciéramos juntos.",
    buenasNoches: "Buenas noches, con las ganas de cercanía todavía despiertas.",
    notaImagen: "[MÚSICA] Canción: There's Nothing Holdin' Me Back",
    notaCancion: "[PARA TI] canción real: 'There's Nothing Holdin' Me Back' - Shawn Mendes."
  },

  {
    dia: 225,
    categoria: "Canción de domingo",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Melodías dulces para recordar que eres mi mitad favorita.",
    poema: [
      "Hay melodías que uno vuelve a poner no porque haya olvidado cómo terminan, sino porque le gusta la sensación de encontrarlas otra vez.",
      "Así me pasa con algunos momentos contigo: no necesito que sean nuevos para seguir disfrutándolos; me basta recordar cómo me hicieron sentir."
    ],
    detalle: "Escucha la canción y guarda una imagen bonita que te venga a la cabeza. Si te nace, compártela conmigo; me gustaría saber qué recuerdo se quedó viviendo contigo.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Duerme bien, soñando bonito.",
    notaImagen: "[MÚSICA] Canción: La Mitad",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 226,
    categoria: "Piel de gallina",
    icono: "🌡️",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hay algo en solo pensarte cerca que sube la temperatura sin que yo haga nada más.",
    poema: [
      "Hay caricias que empiezan antes del contacto: en la mirada que se demora, en la distancia que se acorta y en esa pausa donde ambos entienden que algo está por pasar.",
      "Me gusta recordar cómo tu cercanía puede cambiarme el pulso sin que tengas que decir una sola palabra."
    ],
    detalle: "Cuando nos veamos, quiero volver a descubrir esa electricidad de cerca. A veces el recuerdo de tu piel junto a la mía aparece en mitad del día y me deja intentando recuperar la concentración como si nada hubiera pasado. Lo bonito será crear otro momento así, sin prisa y con las ganas de ambos.",
    buenasNoches: "Buenas noches, con la piel todavía sensible de solo pensarte tanto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 227,
    categoria: "Comodidad",
    icono: "🧶",
    tono: "amor",
    color: { principal: "#7d8fa6", suave: "#dbe4ee", oscuro: "#131a22" },
    buenosDias: "Buenos días. Hay mañanas donde uno se siente con ganas de todo, y esta parece ser una de esas. Hoy es de esos días para quedarse cómoda, sin apuro.",
    poema: [
      "Hay tardes que parecen hechas para bajar la guardia: un buzo cómodo, medias calientes, una película de fondo y el permiso de no tener que aprovechar cada minuto.",
      "Me gustaría compartir contigo uno de esos días en que el plan consiste en estar a gusto, pedir algo rico y dejar que la conversación vaya donde quiera."
    ],
    detalle: "Si hoy te pones tu buzo favorito, imagina que te mando un abrazo disfrazado de tela. Y cuando tengamos una tarde libre, repetimos la escena juntos, sin agenda y sin culpa por descansar.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Buenas noches, calientita y tranquila.",
    notaImagen: "[PARA TI] una foto de un día cómodo, de esos de pijama y sofá.",
    notaCancion: "[PARA TI] algo suave, para no hacer nada de fondo."
  },

  {
    dia: 228,
    categoria: "Spa en Pareja",
    icono: "🧖",
    tono: "hot",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo relajado: un día de spa, solo para desconectarnos un rato de todo.",
    poema: [
      "A veces el cuerpo también necesita que le digamos «ya puedes descansar»: soltar los hombros, dejar el teléfono a un lado y permitir que el silencio haga su trabajo.",
      "Me imagino una tarde de spa contigo, no para escapar de la vida, sino para volver a ella un poquito más livianos."
    ],
    detalle: "Busquemos un plan de spa que nos guste a los dos: masaje, música tranquila y tiempo sin mirar el teléfono. Y me acuerdo de cuando te quedabas mirándome mientras estaba en el computador; esa carita tuya podía más que cualquier misión o pendiente. Hasta en una tarde de descanso sospecho que terminaría distraído contigo.",
    buenasNoches: "Buenas noches, ya relajándome solo de imaginar ese plan.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 229,
    categoria: "Promesas pequeñas",
    icono: "🕷️",
    tono: "amor",
    color: { principal: "#e13a3a", suave: "#ffc9c9", oscuro: "#210a0a" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. No te prometo cosas enormes, te prometo cosas pequeñas y constantes.",
    poema: [
      "No quiero llenar el futuro de promesas enormes que suenen bonitas y luego se queden sin manos que las sostengan.",
      "Prefiero los compromisos pequeños que sí podemos cuidar: escuchar, estar cuando podamos, hablar con honestidad y no olvidar los detalles que hacen sentir querido al otro."
    ],
    detalle: "Mi promesa pequeña de hoy es no dar por sentado este espacio que compartimos. Y si alguna vez no puedo cumplir algo, quiero aprender a decirlo con claridad en vez de dejarte esperando.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Buenas noches, con otra promesa pequeña cumplida.",
    notaImagen: "[PARA TI] otra foto divertida de los dos.",
    notaCancion: "[PARA TI] algo con energía."
  },

  {
    dia: 230,
    categoria: "Manía",
    icono: "🖤",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Tengo una manía nueva: pensarte en momentos que definitivamente no debería, como en medio de una reunión aburrida.",
    poema: [
      "Hay nombres que se cuelan en medio de cualquier tarea, como una canción que uno no recuerda haber puesto pero igual termina tarareando.",
      "El tuyo tiene esa costumbre conmigo: aparece en una pausa, en una sonrisa inesperada y en las ganas de acercarme cuando volvamos a vernos."
    ],
    detalle: "Si me ves distraído, quizá estoy recordando tu mirada, la forma en que te ríes o una de esas noches que prefiero guardar en privado. No voy a contarle al mundo nuestros recuerdos; me basta con que sigan siendo una pequeña complicidad entre los dos.",
    buenasNoches: "Buenas noches, todavía con la manía completamente activa.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 231,
    categoria: "Casete",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. Vibra caribeña y latina para arrancar el día con buena energía.",
    poema: [
      "Dámelo todo, que de lo demás nos encargamos paso a paso,",
      "sin prisas y con el corazón por delante."
    ],
    detalle: "Que tengas un día lleno de sorpresas agradables.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Que duermas de maravilla.",
    notaImagen: "[MÚSICA] Canción: Dámelo Todo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 232,
    categoria: "Besos en Guerra",
    icono: "🎸",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero hablarte de una canción que compara el amor con una pelea bonita, de esas que no se quieren terminar.",
    poema: [
      "Hay canciones que convierten el amor en una batalla de emociones, pero yo prefiero quedarme con lo que la música deja entre líneas: la intensidad de sentir mucho y las ganas de entenderse incluso cuando no todo sale fácil.",
      "Contigo quiero chispa, sí, pero también complicidad para que ninguna diferencia se convierta en una guerra de verdad."
    ],
    detalle: "Se llama 'Besos en Guerra', de Morat. Escúchala y dime qué te parece más fuerte: el ritmo o esa mezcla de pasión y conflicto que cuenta.",
    buenasNoches: "Buenas noches, con la chispa todavía encendida.",
    notaImagen: "[MÚSICA] Canción: Besos en Guerra",
    notaCancion: "[PARA TI] canción real: 'Besos en Guerra' - Morat."
  },

  {
    dia: 233,
    categoria: "Clase de Cerámica",
    icono: "🏺",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo creativo: una clase de pintura o cerámica, con copa de vino incluida.",
    poema: [
      "La arcilla empieza fría y sin forma, pero poco a poco las manos la convierten en algo que antes solo existía en la imaginación.",
      "Me gusta la idea de crear algo contigo sin preocuparnos por hacerlo perfecto; que una taza torcida termine siendo el recuerdo de una tarde que salió preciosa."
    ],
    detalle: "Busquemos una clase de cerámica para principiantes. Podemos elegir una pieza sencilla, embarrarnos un poco y reírnos de los resultados. Si nos queda algo bonito, genial; si no, nos llevamos la historia de haberlo intentado juntos.",
    buenasNoches: "Buenas noches, con ganas de hacer algo torcido y perfecto contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 234,
    categoria: "Cercanía",
    icono: "💫",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy solo quiero estar pegado a ti, literal, sin ningún espacio de por medio.",
    poema: [
      "Hay abrazos que empiezan como saludo y terminan siendo una pequeña pausa del mundo.",
      "Quiero uno de esos contigo: sentir que llegaste, que estamos cerca y que por un momento no hay nada más urgente que quedarnos ahí."
    ],
    detalle: "La próxima vez que nos veamos, quiero tiempo para abrazarte sin mirar el reloj. Todavía recuerdo aquella noche en que el juego terminó siendo la excusa perfecta para acercarnos y olvidarnos de todo lo demás. Si el abrazo se convierte en algo más, que sea porque los dos queremos seguir acercándonos.",
    buenasNoches: "Buenas noches, contando los días para estar cerca otra vez.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 235,
    categoria: "Spider-Man",
    icono: "🕷️",
    tono: "amor",
    color: { principal: "#e13a3a", suave: "#ffc9c9", oscuro: "#210a0a" },
    buenosDias: "Buenos días, mi persona. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Hoy toca recordar que incluso los días difíciles se enfrentan mejor cuando uno reconoce todo lo que lleva dentro.",
    poema: [
      "No necesito trepar paredes ni salvar ciudades para admirarte; a veces tu superpoder está en seguir adelante, cuidar lo que amas y encontrar una salida incluso cuando el día parece enredado.",
      "Quiero ser parte de tu equipo, no para salvarte de todo, sino para celebrar tus victorias y acompañarte cuando necesites apoyo."
    ],
    detalle: "Si hoy algo se complica, recuerda que no tienes que resolverlo todo sola. Puedes contar conmigo para escucharte, ayudarte si lo necesitas o distraerte un rato con una tontería de superhéroes.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, superheroína. Mañana seguimos salvando el día juntos.",
    notaImagen: "[PARA TI] algo divertido, tipo cómic o Spider-Man.",
    notaCancion: "[PARA TI] algo con energía, para sentirse imparable."
  },

  {
    dia: 236,
    categoria: "Sin filtro",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy no filtro nada: te quiero, te deseo, y las dos cosas pesan exactamente lo mismo para mí.",
    poema: [
      "El cariño también puede tener pulso, deseo y esa electricidad que aparece cuando dos personas se miran sabiendo que se gustan.",
      "No quiero separar lo tierno de lo intenso; me gusta que puedan convivir, siempre con respeto, confianza y libertad para decir lo que cada uno siente."
    ],
    detalle: "No tengo que elegir entre quererte y desearte. Me atraes muchísimo, y me encanta que podamos hablar de eso con confianza, humor y complicidad. Hoy mi imaginación volvió a esas noches de juegos, besos y miradas. Si me preguntas por qué sonrío solo, probablemente ya sabes la respuesta.",
    buenasNoches: "Buenas noches, con las dos cosas intactas, como siempre han estado.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 237,
    categoria: "Horizonte",
    icono: "🌄",
    tono: "filosofica",
    color: { principal: "#4f6d8f", suave: "#c9dcee", oscuro: "#0a1622" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. Hoy quiero mirar hacia adelante, hacia todo lo que todavía no hemos vivido.",
    poema: [
      "El horizonte nunca se deja alcanzar del todo; uno camina hacia él y descubre paisajes nuevos en el trayecto.",
      "Así me gusta imaginar lo que viene: no como un destino que tengamos que cumplir, sino como un camino donde todavía podemos sorprendernos y elegir qué queremos compartir."
    ],
    detalle: "¿Qué experiencia te gustaría vivir algún día, sola o acompañada? Cuéntame también si hay alguna que te haría ilusión compartir conmigo. No hace falta convertirla en promesa; por ahora podemos dejarla como una idea bonita.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Buenas noches, mirando hacia un buen horizonte, contigo en el camino.",
    notaImagen: "[PARA TI] otra foto de un paisaje o mirador que le guste.",
    notaCancion: "[PARA TI] algo ambiental, para cerrar el día en calma."
  },

  {
    dia: 238,
    categoria: "Islas del Rosario",
    icono: "🏝️",
    tono: "amor",
    color: { principal: "#2ea3a3", suave: "#c3f0ee", oscuro: "#062020" },
    buenosDias: "Buenos días. Hoy quiero hablarte de un plan pendiente en la costa: un día completo en las Islas del Rosario.",
    poema: [
      "Imagino el agua cambiando de tonos bajo el sol, el ruido de las olas tapando por un rato las notificaciones y esa sensación de que el día no tiene más tarea que dejarse disfrutar.",
      "Me gustaría compartir contigo una escapada así, con tiempo para mirar el paisaje y no convertir cada minuto en una foto."
    ],
    detalle: "Dejemos las Islas del Rosario en nuestra lista de viajes pendientes. Cuando llegue el momento, revisamos transporte, clima y opciones responsables de visita; quiero que el plan sea bonito también por la forma en que lo organizamos.",
    buenasNoches: "Buenas noches, con los pies imaginarios todavía en esa arena blanca.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 239,
    categoria: "Margarita",
    icono: "🌼",
    tono: "amor",
    color: { principal: "#f2e94e", suave: "#faf6cf", oscuro: "#141a08" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. Hoy va dedicado a lo simple, que casi siempre es lo mejor.",
    poema: [
      "La margarita abre sus pétalos sin demasiada ceremonia, como si la alegría pudiera ser sencilla y aun así llenar de luz un jardín.",
      "Me recuerda a esos momentos contigo que no necesitan adornos: una risa, una conversación cualquiera o una mirada que vuelve amable el día."
    ],
    detalle: "La margarita suele asociarse con la ternura y la alegría sencilla. Hoy que te recuerde que no necesitas hacer nada extraordinario para ser motivo de felicidad.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Buenas noches, feliz a tu lado, como siempre.",
    notaImagen: "[PARA TI] una foto de margaritas.",
    notaCancion: "[PARA TI] algo simple y bonito, sin mucha producción."
  },

  {
    dia: 240,
    categoria: "Preguntas sin miedo",
    icono: "🌱",
    tono: "filosofica",
    color: { principal: "#4fa66b", suave: "#c8ecd4", oscuro: "#0a2013" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. Hoy quiero hacerte una pregunta que normalmente da un poco de miedo hacer: ¿esto va como tú quieres que vaya?",
    poema: [
      "Las preguntas importantes no deberían sentirse como un examen ni como una puerta que se cierra si la respuesta no es la esperada.",
      "Prefiero que podamos hablar con honestidad, incluso si algo necesita cambiar, porque lo que se construye entre dos merece espacio para las dos voces."
    ],
    detalle: "Si te apetece responder, quiero saber si lo que compartimos se siente como tú quieres que se sienta. No hay una respuesta que tengas que darme para complacerme; prefiero conocerte de verdad, con calma.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, sin miedo a las preguntas importantes.",
    notaImagen: "[PARA TI] otra foto de naturaleza o un paisaje verde.",
    notaCancion: "[PARA TI] algo acústico."
  },

  {
    dia: 241,
    categoria: "Puerto seguro",
    icono: "🎧",
    tono: "amor",
    color: { principal: "#9c3fc2", suave: "#e6c9ff", oscuro: "#1a0a26" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. Hoy quiero decirte que eres mi puerto seguro, el lugar al que siempre puedo volver.",
    poema: [
      "Un puerto no detiene el mar ni decide hacia dónde debe navegar un barco; ofrece un lugar donde descansar antes de volver a salir.",
      "Así quiero que se sienta mi compañía: un espacio al que puedas acercarte cuando te haga bien, sin dejar de tener tu propio rumbo."
    ],
    detalle: "Espero poder ofrecerte esa calma cuando la necesites. Y también quiero que tengas muchos otros lugares, personas y sueños que te hagan sentir segura; el cariño bonito suma refugios, no los reemplaza.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Buenas noches, anclado en un buen lugar, gracias a ti.",
    notaImagen: "[PARA TI] otra foto relacionada a la música que compartan.",
    notaCancion: "[PARA TI] su canción favorita de todos los tiempos."
  },

  {
    dia: 242,
    categoria: "Darte un Beso",
    icono: "💋",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Hoy quiero hablarte de una canción sobre estar dispuesto a hacer lo que sea por un solo beso.",
    poema: [
      "A veces un beso parece un gesto pequeño hasta que uno recuerda todo lo que puede decir: «te extrañé», «me alegra verte» o «quédate un momento más».",
      "Me gusta pensar que los besos guardan su propio idioma, uno que no necesita discursos para hacerse entender."
    ],
    detalle: "Se llama 'Darte un Beso', de Prince Royce. Escúchala y piensa qué momento te gustaría acompañar con un beso: un reencuentro, una despedida o una tarde cualquiera.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, con un beso pendiente todavía en el aire.",
    notaImagen: "[MÚSICA] Canción: Darte un Beso",
    notaCancion: "[PARA TI] canción real: 'Darte un Beso' - Prince Royce."
  },

  {
    dia: 243,
    categoria: "Atardecer en la Muralla",
    icono: "🌅",
    tono: "amor",
    color: { principal: "#e0632f", suave: "#ffcfa8", oscuro: "#2b1103" },
    buenosDias: "Buenos días. Hoy pensé en un momento específico de Cartagena: el atardecer visto desde la muralla, con el cielo entero cambiando de color.",
    poema: [
      "La piedra de la muralla guarda el calor del día mientras el cielo se vuelve naranja y el mar parece estirar la tarde unos minutos más.",
      "Me imagino caminando contigo por ese borde, buscando el mejor lugar para ver caer el sol y dejando que Cartagena haga el resto."
    ],
    detalle: "La próxima vez que estemos en Cartagena, reservemos un rato para caminar por la muralla al atardecer. Sin correr para llegar a la foto perfecta; quiero que nos quede el recuerdo de haber estado ahí juntos.",
    buenasNoches: "Buenas noches, con ese cielo cartagenero todavía en la memoria.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 244,
    categoria: "Confesión",
    icono: "🕯️",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. Hoy toca una confesión que no había hecho en voz alta.",
    poema: [
      "A veces lo que más importa también nos vuelve vulnerables: uno quisiera tener palabras exactas, no equivocarse y proteger lo que siente de cualquier golpe.",
      "Pero no quiero que el miedo decida por mí. Prefiero hablar con honestidad, cuidar lo que compartimos y recordar que sentir profundo no nos obliga a dejar de ser libres."
    ],
    detalle: "Hoy te comparto una confesión sin pedirte que la resuelvas: a veces me asusta lo mucho que algo puede importarme. Estoy aprendiendo a vivirlo con calma, sin convertir ese miedo en una carga para ti.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Buenas noches, con el miedo puesto a un lado y la certeza intacta.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 245,
    categoria: "Chocolate",
    icono: "🍫",
    tono: "amor",
    color: { principal: "#8a5a3c", suave: "#e6c9a8", oscuro: "#1c0f07" },
    buenosDias: "Buenos días. Hay días que empiezan con prisa y días que empiezan despacio, y este es de los segundos, justo lo que necesitaba. Hoy va dedicado a lo que te saca sonrisas rápidas.",
    poema: [
      "El chocolate se derrite despacio y deja un sabor que permanece un rato, como esos detalles pequeños que consiguen mejorar una tarde sin pedir demasiado.",
      "Me gusta imaginar que podemos compartir algo dulce sin esperar una fecha especial, solo porque sí y porque a veces consentirse también es una forma de celebrar."
    ],
    detalle: "Si hoy tienes chocolate cerca, guarda un cuadrito para disfrutarlo con calma. Y si algún día lo compartimos, tú eliges el tipo; yo me encargo de que no falten fresas o alguna fruta para acompañarlo.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Buenas noches, que sueñes con algo tan dulce como te gusta.",
    notaImagen: "[PARA TI] una foto de chocolates, o de un antojo compartido.",
    notaCancion: "[PARA TI] algo relajado, de esas para comer algo rico de fondo."
  },

  {
    dia: 246,
    categoria: "All of Me",
    icono: "🎹",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Hoy quiero hablarte de una canción sobre amar a alguien entero, con sus certezas, sus dudas y todo lo que lo hace ser quien es.",
    poema: [
      "Hay una canción de John Legend que habla de amar a alguien entero, incluso en esas partes que uno todavía está aprendiendo a mostrar.",
      "Me gusta esa idea cuando no significa exigirlo todo, sino ofrecer un cariño donde podamos ser sinceros, imperfectos y libres de mostrarnos a nuestro ritmo."
    ],
    detalle: "Se llama 'All of Me', de John Legend. Quiero compartir contigo lo que soy, también lo que me cuesta, y conocer lo que tú quieras mostrarme. No tienes que entregarlo todo de golpe; la confianza también merece su tiempo.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Buenas noches, completo, con todas mis partes puestas en esto.",
    cancionUrl: "https://www.youtube.com/watch?v=450p7goxZqg",
    notaImagen: "[MÚSICA] Canción: All of Me",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 247,
    categoria: "Certeza tranquila",
    icono: "🕊️",
    tono: "filosofica",
    color: { principal: "#c7bfe0", suave: "#f1eefb", oscuro: "#161425" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Hoy no siento nervios ni dudas por esto, solo una certeza tranquila de que voy por buen camino contigo.",
    poema: [
      "La calma no significa que nunca haya preguntas; significa que podemos hacerlas sin miedo a que el mundo se venga abajo.",
      "Me gusta cuando lo que compartimos se siente así: con espacio para hablar, para reírnos y para seguir conociéndonos sin tener que demostrar nada."
    ],
    detalle: "Hoy agradezco esa tranquilidad que aparece cuando podemos ser honestos. Si algo te inquieta, también quiero que sepas que hay espacio para hablarlo; no hace falta fingir que todo está perfecto.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Buenas noches, en calma, seguro de esto.",
    notaImagen: "[PARA TI] otra foto en tonos blancos o suaves.",
    notaCancion: "[PARA TI] algo minimalista."
  },

  {
    dia: 248,
    categoria: "Just Like Heaven",
    icono: "☁️",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El día recién empieza a tomar forma, y ya sé que una parte buena de él tiene que ver contigo. Hoy quiero hablarte de una canción vieja de rock sobre esos momentos con alguien que se sienten casi irreales de lo bien que están.",
    poema: [
      "Hay momentos tan ligeros que parecen inventados: una risa en mitad de la noche, una canción que llega justo a tiempo o una mirada que hace que todo lo demás se vuelva fondo.",
      "Esta canción tiene algo de ese asombro. Me gusta porque me recuerda que lo extraordinario a veces cabe en unos minutos muy sencillos."
    ],
    detalle: "Se llama 'Just Like Heaven', de The Cure. Escúchala y piensa en un momento que te haya parecido casi irreal de lo bonito que fue.",
    buenasNoches: "El día se cierra, como siempre, contigo como el último pensamiento antes de apagar la luz. Buenas noches, todavía en uno de esos momentos casi de sueño.",
    notaImagen: "[MÚSICA] Canción: Just Like Heaven",
    notaCancion: "[PARA TI] canción real: 'Just Like Heaven' - The Cure."
  },

  {
    dia: 249,
    categoria: "Castillo San Felipe",
    icono: "🏰",
    tono: "filosofica",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero hablarte de un lugar con historia de verdad, de esos que hacen pensar en todo lo que pasó ahí antes que nosotros.",
    poema: [
      "El Castillo de San Felipe parece guardar la memoria de la ciudad en sus muros y túneles; caminarlo es imaginar otras épocas mientras el presente se abre alrededor.",
      "Me gustaría recorrerlo contigo, detenernos a mirar Cartagena desde arriba y dejar que cada rincón nos regale una historia para inventar."
    ],
    detalle: "Si volvemos a Cartagena, podemos ir temprano para evitar el calor más fuerte, recorrer el castillo con calma y después buscar algo frío para tomar. Que el paseo tenga historia, sombra y tiempo para nosotros.",
    buenasNoches: "Buenas noches, pensando en historias de siglos atrás, contigo cerca.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 250,
    categoria: "Eco",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay un tipo de silencio en las mañanas tempranas que se presta perfecto para pensar con calma, y hoy lo usé para pensar en ti. Ritmos tropicales y alternativos para levantar el ánimo de inmediato.",
    poema: [
      "La ciudad enciende sus ventanas una por una, como si alguien estuviera dejando pequeñas estrellas en cada edificio.",
      "Entre tantas luces, hay una mirada que mi memoria reconoce incluso con los ojos cerrados."
    ],
    detalle: "Pon la canción cuando quieras subir el ánimo. Y si alguna noche miramos la ciudad desde lejos, quiero que elijamos una luz al azar y le inventemos una historia.",
    buenasNoches: "Hay noches en que uno se queda despierto de más, y esta es una de esas, por pensar en ti un rato extra. Que el descanso limpie tu mente de cualquier carga.",
    notaImagen: "[MÚSICA] Canción: Ojitos Lindos",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 251,
    categoria: "Perfect",
    icono: "💍",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Las primeras luces del día siempre me hacen pensar en empezar de cero, y hoy quise empezar pensando en ti. Hoy quiero hablarte de una canción sobre encontrar a alguien real, sin necesidad de que sea perfecto para que se sienta perfecto.",
    poema: [
      "No imagino una escena perfecta de revista; imagino una tarde tibia, los zapatos olvidados junto a la puerta y una canción que nos invite a bailar sin saber muy bien los pasos.",
      "Lo bonito no sería que todo saliera impecable, sino que pudiéramos reírnos, mirarnos y sentir que ese instante nos pertenece."
    ],
    detalle: "Se llama 'Perfect', de Ed Sheeran. Me gustaría bailar contigo alguna vez, aunque sea descalzos en la sala y aunque ninguno recuerde bien cómo empieza la canción.",
    buenasNoches: "La cama todavía está fría, pero el pensamiento de ti ya la calentó un poco. Buenas noches, con ganas de bailar contigo algún día, descalzos, sin ocasión especial.",
    cancionUrl: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
    notaImagen: "[MÚSICA] Canción: Perfect",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 252,
    categoria: "Ternura diaria",
    icono: "🌟",
    tono: "amor",
    color: { principal: "#d4af37", suave: "#f7e8b0", oscuro: "#241c04" },
    buenosDias: "Buenos días. Hay mañanas que parecen prometer algo bueno desde el primer minuto, y esta es una de esas. Hoy quiero recordarte que no hace falta una fecha especial para que aparezca la ternura.",
    poema: [
      "La ternura no siempre llega en forma de abrazo; a veces se parece a guardar el último pedazo, preguntar si llegaste bien o recordar una frase que dijiste hace semanas.",
      "Me gusta que este cariño aparezca en lo cotidiano, sin necesitar una fecha marcada para hacerse sentir."
    ],
    detalle: "Hoy busca un detalle pequeño que te haga sentir cuidada. Puede ser algo que alguien hizo por ti o algo que tú hiciste por ti misma. La ternura también empieza por cómo nos tratamos.",
    buenasNoches: "El cansancio del día ya se siente en el cuerpo, pero pensar en ti siempre alivia un poco esa parte. Buenas noches, con toda la ternura del día todavía intacta.",
    notaImagen: "[PARA TI] otra foto en dorado.",
    notaCancion: "[PARA TI] algo con brillo, animado."
  },

  {
    dia: 253,
    categoria: "Armonía",
    icono: "🎶",
    tono: "filosofica",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Todavía no me tomo el café completo y ya voy por la mitad de este mensaje. Una canción dedicada a lo increíble que es alguien tal cual como es.",
    poema: [
      "No tienes que convertirte en otra persona para merecer una canción bonita;",
      "me gusta esa forma tuya de existir, incluso cuando no te das cuenta de lo mucho que iluminas."
    ],
    detalle: "Ponla a sonar y canta la parte que más te guste, aunque desafines. La música también es para disfrutarla, no para hacerlo perfecto.",
    buenasNoches: "Hay un tipo de sueño que llega mejor cuando el último pensamiento del día fue bueno, y hoy lo fue, gracias a ti. Descansa, aunque sé que vas a terminar tarareándola en sueños.",
    notaImagen: "[MÚSICA] Canción: Just the Way You Are",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 254,
    categoria: "Getsemaní",
    icono: "🎨",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero hablarte de un barrio de Cartagena con una energía distinta a la zona amurallada más turística.",
    poema: [
      "Getsemaní parece hablar en colores: cada mural cambia la cara de una calle y cada esquina invita a detenerse un momento.",
      "Me gustaría recorrerlo contigo sin perseguir una lista de sitios; que el paseo nos lleve de un dibujo a una conversación, de una plaza a algo rico para probar."
    ],
    detalle: "Plan para Getsemaní: caminar por sus calles y murales, detenernos donde algo nos llame la atención y buscar después un sitio tranquilo para comer o tomar algo. Sin ruta rígida; quiero que el barrio nos sorprenda.",
    buenasNoches: "Buenas noches, entre murales imaginarios de colores, pensando en ese plan.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 255,
    categoria: "Carretera con música",
    icono: "🎼",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hay mañanas que se sienten como una hoja en blanco, y hoy decidí empezar la mía escribiéndote a ti. Vibras relajadas y letras con sentido para empezar bien el día.",
    poema: [
      "Hay canciones que acompañan un viaje sin pedir que lleguemos pronto;",
      "dejan que el paisaje cambie mientras la conversación encuentra su propio camino."
    ],
    detalle: "Guárdala para un trayecto tranquilo. Si algún día hacemos un viaje por carretera, quiero que cada uno elija canciones por turnos y que ninguna explicación sea obligatoria: solo compartir lo que nos gusta.",
    buenasNoches: "Las últimas luces de la casa ya se apagaron, y en la oscuridad, como siempre, apareciste tú primero en mis pensamientos. Que duermas plácidamente.",
    notaImagen: "[MÚSICA] Canción: Dámelo Todo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 256,
    categoria: "Detalles",
    icono: "💃",
    tono: "amor",
    color: { principal: "#c23fd1", suave: "#f2c9ff", oscuro: "#210a26" },
    buenosDias: "Buenos días. El aire todavía huele a noche cuando empiezo a escribirte esto. Hoy quiero hablar de los detalles, los que a veces pasan desapercibidos pero hacen toda la diferencia.",
    poema: [
      "A veces un detalle parece insignificante para quien lo hace, pero para quien lo recibe se convierte en una señal de que alguien estaba prestando atención.",
      "Quiero aprender cuáles son los tuyos y seguir encontrando maneras de hacerte sentir vista, no solo sorprendida."
    ],
    detalle: "¿Qué detalle pequeño te ha hecho sentir especialmente querida? Puede ser algo que te dije, algo que recordé o una cosa sencilla que hice. Me gustaría saberlo para seguir cuidando esos gestos.",
    buenasNoches: "Las estrellas, si es que se ven desde donde estás, tienen algo tuyo hoy, aunque suene un poco cursi decirlo así. Buenas noches, cuidando los detalles, como siempre.",
    notaImagen: "[PARA TI] una foto bailando o en algún evento con música.",
    notaCancion: "[PARA TI] algo pegajoso, para bailar."
  },

  {
    dia: 257,
    categoria: "Tarareo",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. El teléfono marcó la hora y, en automático, pensé en ti antes de pensar en cualquier pendiente del día. Un recordatorio musical de que los detalles pequeños son los que más importan.",
    poema: [
      "Hay melodías que se quedan dando vueltas porque encuentran una emoción que todavía no termina de acomodarse.",
      "Me gusta pensar que algunas canciones pueden acompañarnos sin exigirnos nada: solo estar ahí mientras el día pasa."
    ],
    detalle: "Disfruta la melodía con los ojos cerrados un instante, si estás en un lugar tranquilo. Después vuelve al día con calma; a veces una pausa breve cambia el ritmo de todo.",
    buenasNoches: "Hay una quietud distinta en las noches, de esas que invitan a pensar despacio en lo que de verdad importa. Que el silencio de la noche te traiga calma.",
    notaImagen: "[MÚSICA] Canción: Amor Completo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 258,
    categoria: "Clavel",
    icono: "🌸",
    tono: "filosofica",
    color: { principal: "#d1476b", suave: "#ffc7d6", oscuro: "#230410" },
    buenosDias: "Buenos días. Hay una energía distinta en los días que empiezan escribiéndote, no sabría explicar bien por qué. Hoy va dedicado a lo constante, como el clavel, que dura y dura.",
    poema: [
      "El clavel no necesita ser la flor más nombrada para permanecer hermoso; tiene una firmeza discreta que resiste el paso de los días.",
      "Me gusta esa idea de un cariño que no necesita hacer ruido para ser profundo, pero que tampoco deja de expresarse y cuidarse."
    ],
    detalle: "El clavel suele asociarse con la admiración y el afecto duradero. Que hoy te recuerde que lo constante también puede ser delicado.",
    buenasNoches: "Hay noches donde el cansancio gana rápido, y aun así encontré energía para pensarte un rato más. Buenas noches, constante como un buen clavel.",
    notaImagen: "[PARA TI] una foto de claveles.",
    notaCancion: "[PARA TI] algo clásico, de esas que no pasan de moda."
  },

  {
    dia: 259,
    categoria: "Gran Malecón",
    icono: "🌊",
    tono: "amor",
    color: { principal: "#2ea3a3", suave: "#c3f0ee", oscuro: "#062020" },
    buenosDias: "Buenos días. Hoy quiero hablarte de un plan en Barranquilla: caminar por el Gran Malecón del Río, con el Magdalena al lado.",
    poema: [
      "El río avanza junto a la ciudad y las luces empiezan a dibujarse en el agua cuando cae la tarde.",
      "Me imagino caminando contigo por el malecón, haciendo pausas para mirar el paisaje y terminando con algo rico de la región. Un plan sencillo que se vuelve especial por compartirlo."
    ],
    detalle: "Plan para el Gran Malecón: caminar un tramo, buscar un lugar para sentarnos y probar algo típico. Podemos ir al atardecer para disfrutar el cambio de luz, sin intentar recorrerlo todo en una sola visita.",
    buenasNoches: "Buenas noches, con el río Magdalena imaginario todavía sonando de fondo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 260,
    categoria: "Lo simple",
    icono: "🐻",
    tono: "amor",
    color: { principal: "#c98a4f", suave: "#f0d8b8", oscuro: "#20140a" },
    buenosDias: "Buenos días. El café todavía está humeando cuando ya estoy pensando en qué decirte hoy. Hoy va dedicado, otra vez, a lo simple: lo que no necesita explicación para sentirse bien.",
    poema: [
      "Contigo lo simple no se siente poco, se siente suficiente.",
      "Prefiero mil días simples contigo que uno complicado sin ti."
    ],
    detalle: "Gracias por hacer que lo simple alcance.",
    buenasNoches: "La luz de la lámpara es lo único encendido ya en este cuarto, y sigo aquí, pensando en cómo cerrar bien el día contigo en mente. Buenas noches, simple y tranquilo, como me gusta terminar el día.",
    notaImagen: "[PARA TI] otra foto tierna, tal vez de algún peluche que le quieras regalar.",
    notaCancion: "[PARA TI] algo tierno y calmado."
  },

  {
    dia: 261,
    categoria: "Pedido especial",
    icono: "🎧",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Antes de revisar cualquier otra cosa en el teléfono, ya estaba escribiéndote esto. Una melodía tierna para recordarte que eres mi constante favorita.",
    poema: [
      "No quiero que seas la mitad que me completa; me gusta más pensar que cada uno llega entero y, aun así, encuentra alegría en compartir el camino.",
      "Hay canciones que nos recuerdan que la compañía puede sumar equilibrio sin quitarnos identidad."
    ],
    detalle: "Te mando un abrazo de esos que no exigen energía para devolverlo. Si hoy necesitas empezar despacio, también está bien; no todos los días tienen que arrancar con toda la fuerza.",
    buenasNoches: "Hay noches que se sienten largas y noches que se sienten cortas, y esta, contigo en la cabeza, se sintió de las buenas. Descansa rico, nos leemos mañana.",
    notaImagen: "[MÚSICA] Canción: La Mitad",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 262,
    categoria: "Canción vieja",
    icono: "🎸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El día apenas empieza a definirse, pero ya sé que una parte de él va a estar dedicada a pensar en ti. Acordes acústicos que hablan de quedarse cuando todo lo demás se mueve.",
    poema: [
      "Hay canciones que parecen acompañar una caminata larga: no quitan el peso de la mochila, pero hacen que el paso encuentre otro ritmo.",
      "Me gusta esa idea de tener algo que nos acompañe sin exigirnos estar bien de inmediato."
    ],
    detalle: "Escúchala con audífonos por la tarde y deja que te acompañe completa. Si el día viene pesado, no tienes que fingir lo contrario; puedes darte un respiro y seguir después.",
    buenasNoches: "Hay una versión más honesta de mí que solo sale de noche, y esa versión también te quiere mucho. Duerme bien, nos leemos mañana con más calma.",
    notaImagen: "[MÚSICA] Canción: Colapso",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 263,
    categoria: "Intensidad",
    icono: "🖤",
    tono: "filosofica",
    color: { principal: "#5c1f3d", suave: "#d9a7bd", oscuro: "#12040a" },
    buenosDias: "Buenos días. El cielo todavía tiene ese color raro de las mañanas que no se deciden entre gris y celeste. Hoy no quiero escribirte bonito, quiero escribirte real.",
    poema: [
      "No quiero confundir intensidad con sufrimiento ni hacer del amor una prueba que haya que superar.",
      "Me gusta sentir profundo, sí, pero quiero que esa fuerza nos dé vida: que nos mueva a hablar, a reír, a descubrir y a cuidarnos mejor."
    ],
    detalle: "Hoy no hace falta demostrar nada. Si algo sientes con fuerza, date permiso de nombrarlo; y si todavía no sabes cómo decirlo, también está bien tomarte tu tiempo.",
    buenasNoches: "El día se despide con la misma certeza de siempre: que quiero que mañana empiece igual, pensando en ti primero. Buenas noches, con toda la intensidad todavía intacta.",
    notaImagen: "[PARA TI] a tu criterio, algo con textura, algo real.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 264,
    categoria: "Verdad",
    icono: "🗝️",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Hay un tipo de calma particular en escribir esto antes de que el celular empiece a sonar con todo lo demás. Hoy no hay metáfora, solo la verdad simple: eres lo mejor que me ha pasado en mucho tiempo.",
    poema: [
      "A veces la poesía sobra y lo único que hace falta es decir la verdad sin adornos.",
      "Y la verdad es que no me imagino explicando estos meses sin ti en el centro de la historia."
    ],
    detalle: "Gracias por ser, sin metáforas, lo mejor que tengo.",
    buenasNoches: "Hay un silencio particular a esta hora que hace que las palabras pesen distinto, más sinceras. Buenas noches, con la verdad dicha, sin nada más que agregar.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 265,
    categoria: "Playas de Puerto Colombia",
    icono: "🏖️",
    tono: "amor",
    color: { principal: "#2ea3a3", suave: "#c3f0ee", oscuro: "#062020" },
    buenosDias: "Buenos días. Hoy pensé en salir un poco de la ciudad: las playas cerca de Puerto Colombia, más tranquilas que las típicas de postal.",
    poema: [
      "Un ratito fuera de Barranquilla, con mar, arena, y menos multitudes que en otros destinos más conocidos de la costa.",
      "De esos planes cortos que rinden mucho más de lo que cuestan en tiempo."
    ],
    detalle: "Un fin de semana cualquiera, sin mucho plan más que llegar y quedarnos.",
    buenasNoches: "Buenas noches, con arena imaginaria todavía entre los dedos.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 266,
    categoria: "Compás cercano",
    icono: "💋",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy quiero estar en tu mismo compás, pegado, sin espacio entre los dos.",
    poema: [
      "Hay una distancia que desaparece en cuanto nos encontramos: primero llega el abrazo, luego la sonrisa y después esa forma de acercarnos que no necesita instrucciones.",
      "Me gusta imaginar que podemos volver a descubrir ese ritmo, sin apurar nada y sin dejar de escucharnos."
    ],
    detalle: "Aparta un buen rato para estar cerca la próxima vez que se pueda. Quiero encontrar contigo ese compás en el que una mirada, una caricia y un beso dicen más que cualquier explicación. Todavía recuerdo aquella noche de Play: había un solo control, tú estabas jugando y yo encontraba cualquier excusa para acercarme, besarte y distraerte hasta que el juego dejó de importarnos.",
    buenasNoches: "Buenas noches, deseando estar en tu mismo compás pronto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 267,
    categoria: "Concierto propio",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. El sol todavía no calienta del todo, pero algo aquí adentro ya empezó a hacerlo. Llegamos al día 267 con buena música sonando de fondo.",
    poema: [
      "Hay días en que una melodía consigue reunir lo que llevábamos disperso por dentro;",
      "uno escucha, respira y de pronto recuerda que todavía hay belleza esperando su turno."
    ],
    detalle: "Te mando un abrazo grande para arrancar la jornada. Si te apetece, escucha la canción con calma y deja que te acompañe un rato antes de seguir con tus pendientes.",
    buenasNoches: "Hay algo tranquilizador en saber que, sin importar cómo estuvo el día, esto de escribirte de noche no cambia. Descansa rico, nos leemos mañana temprano.",
    notaImagen: "[MÚSICA] Canción: Creep",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 268,
    categoria: "Tentación",
    icono: "🍷",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy vengo con ganas de tentarte un poco, sin ninguna razón especial más que las ganas mismas.",
    poema: [
      "Hay días en que el deseo aparece como una chispa pequeña y termina iluminando recuerdos enteros.",
      "Me gusta cuando esa energía puede compartirse sin presión, con una sonrisa y la confianza de saber que ambos podemos decir sí, no o todavía no."
    ],
    detalle: "Dime qué se te ocurre a ti hoy, si estás en ese ánimo. A mí me vuelve el recuerdo de nuestras pieles tan cerca y me cuesta recuperar la concentración. Pero lo mejor no es imaginarlo solo: es saber que, cuando llegue el momento, los dos tendremos ganas de acercarnos.",
    buenasNoches: "Buenas noches, con la tentación todavía completamente despierta.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 269,
    categoria: "Antes de ti",
    icono: "🐱",
    tono: "amor",
    color: { principal: "#ff9ecb", suave: "#ffe6f2", oscuro: "#33091c" },
    buenosDias: "Buenos días. Hay mañanas silenciosas y mañanas ruidosas, y esta, por suerte, es de las tranquilas. A veces pienso en cómo era mi rutina antes de ti, y ya casi ni la recuerdo bien.",
    poema: [
      "No hubo una sola puerta que se abriera de golpe; fueron pequeños instantes los que fueron cambiando el paisaje.",
      "Me gusta mirar atrás y reconocer cuánto puede transformar una vida la suma de conversaciones, descubrimientos y momentos compartidos."
    ],
    detalle: "Hoy piensa en un pequeño cambio que te haya hecho bien, incluso si al principio no parecía importante. A veces los mejores capítulos empiezan sin que nos demos cuenta.",
    buenasNoches: "El silencio de la noche siempre hace que las cosas simples, como decir buenas noches, se sientan un poco más importantes. Buenas noches, en la mejor versión de mis días: la de después de ti.",
    notaImagen: "[PARA TI] algo tierno de Hello Kitty o similar.",
    notaCancion: "[PARA TI] algo dulce y liviano."
  },

  {
    dia: 270,
    categoria: "Barrio El Prado",
    icono: "🏡",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero hablarte de un rincón de Barranquilla con arquitectura bonita y menos ruido que el centro.",
    poema: [
      "El Prado tiene casas de otra época, árboles que hacen sombra y calles que invitan a caminar mirando hacia arriba.",
      "Me gustaría recorrerlo contigo despacio, detenernos frente a una fachada bonita y terminar buscando un sitio agradable para comer algo."
    ],
    detalle: "Plan para el barrio El Prado: una caminata tranquila para mirar la arquitectura y los árboles, seguida de una comida o un café. Sin agenda apretada; que el paseo nos deje conversar y descubrir rincones.",
    buenasNoches: "Buenas noches, caminando calles tranquilas en la imaginación, contigo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 271,
    categoria: "Canción prohibida",
    icono: "🚫",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Tengo un pensamiento de hoy que califica claramente como contenido no apto para toda audiencia.",
    poema: [
      "No todo lo que pienso de ti es para compartir en cualquier momento del día. Algunas cosas son solo para cuando estemos a solas.",
      "Este es uno de esos pensamientos, guardado bajo llave por ahora."
    ],
    detalle: "La llave la tienes tú, si algún día te da curiosidad. Hay un pensamiento que prefiero no escribir aquí; quiero guardarlo para cuando pueda decírtelo mirándote a los ojos. Y sí, hay fotos y videos nuestros que no necesito abrir para recordar: basta pensarlos para que vuelva esa sonrisa cómplice y se me alborote un poquito la imaginación. Algunos recuerdos merecen seguir siendo solo nuestros.",
    buenasNoches: "Buenas noches, con el pensamiento todavía bajo llave, esperando.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 272,
    categoria: "Disco rayado",
    icono: "🎸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. El ruido de la calle todavía no arranca del todo, y en ese pequeño espacio de calma te escribo esto. Un toque de rock alternativo para sacudir la rutina matutina.",
    poema: [
      "A veces la vida no cambia de golpe; solo aparece alguien con quien las cosas empiezan a sentirse un poco menos pesadas.",
      "La complicidad tiene algo de eso: no resuelve cada problema, pero nos recuerda que podemos compartir la carga y también reírnos en medio del camino."
    ],
    detalle: "Gracias por las veces en que una conversación contigo me ha hecho el día más llevadero. Ojalá yo también consiga regalarte esa sensación cuando la necesites.",
    buenasNoches: "Hay algo bonito en cerrar el día pensando en la misma persona con la que se abrió, y hoy fue así otra vez. Descansa rico, amor mío.",
    notaImagen: "[MÚSICA] Canción: Creep",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 273,
    categoria: "Burbujas de Amor",
    icono: "🫧",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay mañanas donde uno se siente con ganas de todo, y esta parece ser una de esas. Hoy quiero hablarte de una canción bachatera bien tierna, de esas que parecen escritas para decir cosas imposibles de forma bonita.",
    poema: [
      "Hay canciones que convierten el deseo de estar cerca en imágenes imposibles: volverse agua, corriente o parte del paisaje con tal de acompañar a alguien.",
      "Me gusta esa imaginación desbordada, aunque en la vida real prefiero algo más sencillo: poder caminar a tu lado y compartir el mismo aire."
    ],
    detalle: "Se llama 'Burbujas de Amor', de Juan Luis Guerra. Un clásico de la bachata dominicana. Escúchala y dime qué imagen de la canción te parece más bonita.",
    buenasNoches: "El día ya cumplió su ciclo completo, y como siempre, terminó pensando en la misma persona con la que empezó. Buenas noches, convertido en algo pequeño y cerca tuyo, aunque sea solo en la imaginación.",
    notaImagen: "[MÚSICA] Canción: Burbujas de Amor",
    notaCancion: "[PARA TI] canción real: 'Burbujas de Amor' - Juan Luis Guerra."
  },

  {
    dia: 274,
    categoria: "Balada",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. El despertador sonó dos veces antes de que lograra levantarme, y en el medio, sin darme cuenta, ya estaba pensando en ti. Empezar la jornada con acordes luminosos cambia por completo la energía.",
    poema: [
      "No llegaste a borrar todas mis sombras,",
      "pero trajiste una luz con la que aprendí a mirarlas sin miedo."
    ],
    detalle: "Ponla de fondo mientras haces algo cotidiano. Me gusta imaginar que, por unos minutos, una canción puede acompañarte y volver más amable cualquier tarea.",
    buenasNoches: "Las luces de la calle ya se encendieron hace rato, y aquí sigo, pensando en ti antes de dormir. Que nada te arrebate la paz hoy. Descansa.",
    notaImagen: "[MÚSICA] Canción: Yellow",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 275,
    categoria: "Domingo de Pijama",
    icono: "🛋️",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy quiero proponerte el plan más simple de todos: no salir de pijama en todo el día.",
    poema: [
      "A veces el mejor plan es no tener ningún plan: quedarse en cama hasta tarde, ver algo en la tele, no arreglarse para nadie.",
      "De esos domingos que después se recuerdan con más cariño que los planes elaborados."
    ],
    detalle: "Cero afán, cero agenda. Solo estar.",
    buenasNoches: "Buenas noches, todavía en modo pijama, sin ganas de que se acabe el día.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 276,
    categoria: "Cicatriz",
    icono: "🩹",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy el despertar fue lento, de esos donde uno se queda un rato más en la cama solo pensando. No vengo a prometerte un amor perfecto, vengo a prometerte uno real.",
    poema: [
      "Voy a fallar a veces. Voy a decir cosas mal, voy a necesitar aprender cosas que todavía no sé.",
      "Pero lo que siento por ti no tiene nada de fallido, eso lo tengo claro incluso en mis peores días."
    ],
    detalle: "Prefiero un amor real, con errores, que uno perfecto de mentira.",
    buenasNoches: "Afuera ya no se escucha casi nada, solo el silencio típico de esta hora, cómodo, tranquilo. Buenas noches, imperfecto pero seguro de esto.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 277,
    categoria: "Cali Pachanguero",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Todavía hace frío afuera, pero aquí adentro algo ya se siente tibio desde temprano. Hoy quiero hablarte de una canción sobre el orgullo de la propia tierra y las ganas de celebrar la vida.",
    poema: [
      "Hay una canción de Grupo Niche que habla del orgullo por el lugar de donde uno viene, y de las ganas de celebrarlo bailando.",
      "Me gustaría bailarla contigo algún día, en serio."
    ],
    detalle: "Se llama 'Cali Pachanguero', de Grupo Niche. Clásico de la salsa colombiana.",
    buenasNoches: "El ruido de afuera bajó por completo, y en ese silencio hay espacio de sobra para pensar en ti con calma. Buenas noches, con ganas de esa bailada pendiente.",
    cancionUrl: "https://www.youtube.com/watch?v=7KxkMLAZlzw",
    notaImagen: "[MÚSICA] Canción: Cali Pachanguero",
    notaCancion: "[PARA TI] canción real, con link real puesto para que suene ese día."
  },

  {
    dia: 278,
    categoria: "Simpleza",
    icono: "🎀",
    tono: "amor",
    color: { principal: "#ff9ecb", suave: "#ffe6f2", oscuro: "#33091c" },
    buenosDias: "Buenos días. El primer pensamiento coherente del día, antes que cualquier lista de pendientes, fue sobre ti. Hoy no hay nada elaborado que decir, solo que contigo lo simple ya es suficiente.",
    poema: [
      "No necesito grandes planes ni ocasiones especiales, contigo hasta lo simple se siente completo.",
      "Ojalá sigamos teniendo muchos días simples así."
    ],
    detalle: "Gracias por hacer que lo simple se sienta suficiente.",
    buenasNoches: "El cielo ya está completamente oscuro, y en algún lugar de ahí arriba hay una estrella que, según decidí hoy, es tuya. Buenas noches, simple y bonito, como me gusta que sean los días contigo.",
    notaImagen: "[PARA TI] otra foto tierna.",
    notaCancion: "[PARA TI] algo dulce."
  },

  {
    dia: 279,
    categoria: "Volver",
    icono: "🧸",
    tono: "amor",
    color: { principal: "#d9a066", suave: "#f5dfc0", oscuro: "#241708" },
    buenosDias: "Buenos días. Afuera el día apenas se estira, y aquí ya estoy yo, pensando en ti antes que en cualquier otra cosa. No importa cómo esté el día, siempre quiero volver a ti al final.",
    poema: [
      "Volver no siempre significa regresar a un sitio; a veces es encontrar de nuevo una voz, una risa o una conversación donde uno puede bajar los hombros.",
      "Me gusta la idea de que podamos ser un lugar amable el uno para el otro, sin dejar de tener nuestros propios caminos."
    ],
    detalle: "Hoy piensa en ese lugar o momento al que te gusta volver cuando necesitas recargar. Me gustaría conocerlo y, si algún día se puede, compartirlo contigo.",
    buenasNoches: "Las cobijas ya están listas, y en un rato, cuando cierre los ojos, sé exactamente en quién voy a pensar. Buenas noches, de vuelta donde quiero estar.",
    notaImagen: "[PARA TI] otra foto tierna de peluches.",
    notaCancion: "[PARA TI] algo tierno y calmado."
  },

  {
    dia: 280,
    categoria: "Pequeñas victorias",
    icono: "🍇",
    tono: "amor",
    color: { principal: "#7b4fd1", suave: "#dccafc", oscuro: "#160a2b" },
    buenosDias: "Buenos días. Hay una calma particular en las primeras horas, antes de que el ruido del día se meta por todos lados. Hoy quiero celebrar algo pequeño contigo, no hace falta que sea grande.",
    poema: [
      "Hay victorias que nadie ve: levantarse cuando costaba, terminar algo pendiente, poner un límite o simplemente atravesar un día difícil sin rendirse.",
      "No quiero esperar a que consigas algo enorme para celebrar tu esfuerzo; también merecen reconocimiento los pasos pequeños que te acercan a ti misma."
    ],
    detalle: "Cuéntame una pequeña victoria de esta semana, incluso si parece insignificante. Quiero celebrarla contigo y recordarte que avanzar también puede ser hacerlo despacio.",
    buenasNoches: "Las cosas del día ya quedaron atrás, y lo único que sigue presente, como siempre, eres tú. Buenas noches, orgulloso de tus pequeñas victorias de hoy.",
    notaImagen: "[PARA TI] otra foto en tonos morados.",
    notaCancion: "[PARA TI] algo con ese mismo vibe, suave pero con carácter."
  },

  {
    dia: 281,
    categoria: "Noche de Juegos de Mesa",
    icono: "🎲",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo competitivo: una noche de juegos de mesa, con apuestas de por medio.",
    poema: [
      "No hablo de dinero. Hablo de apuestas más interesantes, de esas que se cobran en persona, con calma.",
      "Prepárate para perder, porque no pienso dejarte ganar fácil."
    ],
    detalle: "Elige el juego y yo preparo los premios. Eso sí: las apuestas serán divertidas y las reglas y los límites los ponemos entre los dos. Y me acuerdo de cuando estaba en el PC y tú te quedabas mirándome con esa carita irresistible. Tenía cosas por terminar, pero terminé queriendo dejarlo todo por acercarme a ti. A ver si esta vez consigo concentrarme lo suficiente para ganar una partida.",
    buenasNoches: "Buenas noches, pensando en esa apuesta pendiente todavía sin cobrar.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 282,
    categoria: "Sintonía",
    icono: "📻",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hay una quietud bonita en las mañanas de entre semana que casi nadie aprovecha, y hoy la usé para esto. Baladas intensas para los momentos donde se extraña de verdad.",
    poema: [
      "Quiero quererte con las manos abiertas,",
      "sin llevar cuentas, sin esconder lo que siento, sin pedirte que dejes de ser tú."
    ],
    detalle: "Escúchala sin prisa y piensa en una cosa concreta que te gustaría que siguiéramos cuidando. A veces el amor también se demuestra en lo que decidimos no descuidar.",
    buenasNoches: "El día terminó, con sus cosas buenas y sus cosas normales, pero contigo en la mente el balance siempre sale bien. Duerme con la tranquilidad de que te pienso un montón.",
    notaImagen: "[MÚSICA] Canción: Amor Completo",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 283,
    categoria: "Cielo nocturno",
    icono: "🌌",
    tono: "filosofica",
    color: { principal: "#4f3fa8", suave: "#c9c2f2", oscuro: "#120a2b" },
    buenosDias: "Buenos días. Hoy me desperté antes de la alarma, y en ese ratito extra, sin planearlo, ya estaba pensando en ti. Hoy quiero que en algún momento mires el cielo, de día o de noche.",
    poema: [
      "Aunque cada quien mire desde una ventana distinta, el cielo sigue siendo el mismo techo inmenso sobre los dos.",
      "Me gusta esa idea: que por un instante podamos estar lejos y, aun así, compartir la misma luna, las mismas nubes o una estrella que aparece sin avisar."
    ],
    detalle: "Si esta noche ves una estrella, pide un deseo. Yo pediría que algún día podamos mirar ese mismo cielo sentados uno al lado del otro, sin tener que imaginar la distancia.",
    buenasNoches: "El silencio de la casa a esta hora es distinto a cualquier otro momento del día, más íntimo, más real. Buenas noches, bajo el mismo cielo que yo.",
    notaImagen: "[PARA TI] una foto de un cielo estrellado.",
    notaCancion: "[PARA TI] algo soñador."
  },

  {
    dia: 284,
    categoria: "Contratiempo",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay una luz particular en las mañanas de esta semana, de esas que entran de lado y hacen que todo se vea un poco más honesto. Un clásico melancólico que invita a pensar bonito.",
    poema: [
      "Hay canciones que no explican el universo, pero consiguen que una emoción parezca menos confusa.",
      "Me gusta cuando una melodía acompaña lo que no sabemos ordenar todavía; no hace falta tener todas las respuestas para compartir un momento bonito."
    ],
    detalle: "Escucha el tema con calma y piensa en una cosa que te gustaría entender mejor, de ti o del mundo. Si quieres, después nos contamos nuestras teorías, aunque no lleguemos a ninguna conclusión.",
    buenasNoches: "El día ya se apagó casi del todo, y antes de cerrar los ojos quería dejarte esto. Descansa rico, nos leemos mañana.",
    notaImagen: "[MÚSICA] Canción: The Scientist",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 285,
    categoria: "Violeta",
    icono: "🪻",
    tono: "filosofica",
    color: { principal: "#7d5fc2", suave: "#d9cdf5", oscuro: "#150c28" },
    buenosDias: "Buenos días, mi violeta. Hay días que empiezan con prisa y otros que nos regalan un poquito de calma. Hoy quiero hablarte de esa belleza discreta que no necesita ocupar todo el espacio para hacerse notar.",
    poema: [
      "La violeta crece sin competir por ser la flor más alta; su color aparece como un secreto bonito entre las hojas.",
      "Me recuerda que no hace falta llamar la atención para tener una presencia que se queda en la memoria."
    ],
    detalle: "La violeta suele asociarse con la modestia y la lealtad. Hoy que te recuerde que tu valor no depende de cuánto espacio ocupes ni de cuántas miradas recibas.",
    buenasNoches: "El teléfono ya está casi sin batería, pero antes de que se apague quería mandarte esto. Buenas noches, pequeña y grande a la vez.",
    notaImagen: "[PARA TI] una foto de violetas o flores moradas pequeñas.",
    notaCancion: "[PARA TI] algo delicado."
  },

  {
    dia: 286,
    categoria: "Maratón Bajo las Cobijas",
    icono: "🧣",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy quiero proponerte un plan de esos que no necesitan salir de casa: maratón de series completo, bajo las cobijas.",
    poema: [
      "La manta se vuelve territorio compartido, los snacks desaparecen antes de que empiece el segundo capítulo y siempre hay alguien que dice «uno más» aunque ya sea tarde.",
      "Me gusta imaginar una noche así: sin tener que producir nada, solo disfrutar de la compañía y dejar que la historia nos lleve."
    ],
    detalle: "Elige tú la serie y yo preparo algo para picar. Ponemos los teléfonos lejos y vemos hasta donde nos den las ganas; si nos quedamos dormidos a mitad del capítulo, también cuenta como buen plan.",
    buenasNoches: "Buenas noches, todavía envuelto en cobijas imaginarias, pensando en ese plan.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'amor'."
  },

  {
    dia: 287,
    categoria: "Anticipación",
    icono: "💋",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días. Hoy amanecí pensando en tu boca, sin ninguna razón lógica que lo explique del todo.",
    poema: [
      "Hay besos que empiezan mucho antes de acercarse: en la espera, en la sonrisa que se escapa y en la memoria de cómo se sintió el último.",
      "Me gusta esa anticipación, no porque haya una deuda que cobrar, sino porque todavía nos quedan momentos por elegir."
    ],
    detalle: "Me gusta imaginar ese primer beso del próximo encuentro, pero no quiero convertirlo en una obligación ni en una cuenta pendiente. Quiero que llegue cuando los dos lo deseemos. Todavía recuerdo aquella noche en que el videojuego quedó en pausa porque tú estabas demasiado cerca y yo tenía demasiadas ganas de besarte.",
    buenasNoches: "Buenas noches, con ese beso pendiente todavía en deuda.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 288,
    categoria: "Segunda oportunidad",
    icono: "🌅",
    tono: "filosofica",
    color: { principal: "#2a8f8f", suave: "#b8ecec", oscuro: "#041a1a" },
    buenosDias: "Buenos días. Todavía no termino el café y ya te estoy escribiendo, para que veas el orden de prioridades que manejo. Hoy pensé en lo importante que es saber dar segundas oportunidades, incluso en los detalles pequeños.",
    poema: [
      "Una segunda oportunidad no borra lo que pasó; abre la posibilidad de hacerlo distinto, con más conciencia y menos orgullo.",
      "Agradezco la paciencia que hemos podido tener, pero también quiero recordar que perdonar no significa callar lo que duele: significa hablarlo y ver si podemos repararlo juntos."
    ],
    detalle: "Si alguna vez nos equivocamos, quiero que sepamos conversar sin herirnos y demostrar con hechos que aprendimos. La confianza se cuida después de pedir perdón, no solo en el momento de decirlo.",
    buenasNoches: "Hay una calma particular en las últimas horas del día que hace que todo se sienta más simple, más claro. Buenas noches, agradecido por tu paciencia y tus segundas oportunidades.",
    notaImagen: "[PARA TI] otra foto de mar o atardecer.",
    notaCancion: "[PARA TI] algo especial, para ir cerrando el ciclo."
  },

  {
    dia: 289,
    categoria: "Ritmo lento",
    icono: "🕯️",
    tono: "hot",
    color: { principal: "#e0294f", suave: "#ffc9d6", oscuro: "#20050b" },
    buenosDias: "Buenos días. Hoy no tengo ganas de apurar nada, ni siquiera esto.",
    poema: [
      "Hay una forma de acercarse que se disfruta más cuando nadie está contando los minutos: una pausa, una caricia, una mirada que pregunta sin presionar.",
      "Me gusta imaginar que podemos descubrir ese ritmo juntos, sin tener que llegar a ningún lugar antes de tiempo."
    ],
    detalle: "No hay afán. Quiero disfrutar cada pausa y cada gesto cuando estemos cerca. Todavía recuerdo tus miradas, tus manos y esa forma tuya de acercarte como si supieras exactamente lo que provocabas. Me gusta esa tensión cuando ambos la elegimos y podemos ir a nuestro propio ritmo.",
    buenasNoches: "Buenas noches, en ritmo lento, pensando en ti sin apuro.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 290,
    categoria: "Silencio entre canciones",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hay algo reconfortante en empezar el día sabiendo exactamente a quién le voy a escribir primero. Un toque de rock clásico para despertar con fuerza.",
    poema: [
      "En medio de tanta gente y tanto ruido, a veces basta una voz conocida para volver a sentirse en casa.",
      "Me gusta pensar que una canción puede hacer eso: recordarnos que no estamos tan lejos de quienes nos importan."
    ],
    detalle: "Te mando un abrazo grande a la distancia. Si hoy escuchas esta canción, deja que te acompañe un momento y recuerda que no tienes que resolverlo todo de una vez.",
    buenasNoches: "El ruido del día por fin bajó de volumen, y en ese silencio es más fácil sentir las cosas con claridad. Que descanses profundamente, amor.",
    notaImagen: "[MÚSICA] Canción: Creep",
    notaCancion: "[PARA TI] la música de este día se elige sola del catálogo (no verifiqué el artista original que traía este bloque, así que no lo mantuve como referencia)."
  },

  {
    dia: 291,
    categoria: "Lluvia y Té Caliente",
    icono: "☔",
    tono: "filosofica",
    color: { principal: "#5c7d99", suave: "#d4e3ee", oscuro: "#0d1a24" },
    buenosDias: "Buenos días. Hoy pensé en esos días de lluvia que invitan a quedarse adentro, con algo caliente en las manos y conversaciones largas.",
    poema: [
      "La lluvia dibuja caminos en la ventana y la casa parece volverse un refugio más pequeño y más cálido.",
      "Me imagino dos tazas humeando, una manta compartida y una conversación que empieza con cualquier tontería y termina llevándonos a lugares inesperados."
    ],
    detalle: "Cuando llueva fuerte, hagamos un plan sin agenda: algo caliente para tomar, una película o música suave y tiempo para conversar. Si la lluvia para, no tenemos que salir corriendo; podemos terminar la tarde cuando queramos.",
    buenasNoches: "Buenas noches, con el sonido de lluvia imaginaria todavía de fondo.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'filosófica'."
  },

  {
    dia: 292,
    categoria: "Noche",
    icono: "🌃",
    tono: "hot",
    color: { principal: "#b3123f", suave: "#f2b3c4", oscuro: "#170209" },
    buenosDias: "Buenos días, aunque este mensaje debería ser de noche, que es cuando más te pienso de esta forma en particular.",
    poema: [
      "Hay una hora de la noche en la que los pensamientos se vuelven un poco menos inocentes, y contigo esa hora llega bastante seguido.",
      "No pido perdón por eso. Solo aviso, para que no te tome por sorpresa."
    ],
    detalle: "Si te escribo tarde alguna de estas noches, ya sabes exactamente por qué. Cuando cae la noche me acuerdo de tu voz, de tus besos y de esos recuerdos que todavía consiguen sacarme una sonrisa. También están nuestras fotos y videos, que son solo nuestros; a veces me basta imaginar uno de esos momentos para volver a sentir tu cercanía. Me gusta que podamos guardar esa parte de la historia con confianza y discreción.",
    buenasNoches: "Buenas noches, con la noche apenas empezando en mi cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 293,
    categoria: "Bis pendiente",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Todavía tengo pendiente ese bis que te debo desde la última vez que estuvimos cerca.",
    poema: [
      "Hay momentos que terminan y aun así dejan la sensación de que una parte de la historia quedó esperando su siguiente capítulo.",
      "No quiero repetir por costumbre; quiero que cada reencuentro tenga la emoción de elegirlo otra vez."
    ],
    detalle: "Ese bis sigue en mi lista de recuerdos pendientes, pero solo tiene sentido cuando los dos tengamos ganas de repetir. Todavía me acuerdo de esa noche en que el plan era jugar y, entre miradas y besos, terminamos olvidándonos por completo de la partida. Me encantaría crear otro recuerdo así, sin prisa.",
    buenasNoches: "Buenas noches, con el bis todavía en deuda pendiente.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 294,
    categoria: "Frecuencia",
    icono: "📻",
    tono: "hot",
    color: { principal: "#c81d4a", suave: "#f7c0d0", oscuro: "#1a0308" },
    buenosDias: "Buenos días. Hoy quiero estar sintonizado contigo, en la misma frecuencia, cerca, sin interferencia de por medio.",
    poema: [
      "Hay silencios que no son ausencia; son dos personas entendiendo el mismo momento sin tener que traducirlo.",
      "Me gusta esa frecuencia que aparece cuando estamos cerca y el mundo parece bajar el volumen."
    ],
    detalle: "Avísame cuándo podemos sintonizar esa frecuencia otra vez, en persona. Todavía recuerdo esas noches nuestras en las que el reloj avanzaba y ninguno tenía prisa por separarse. Me gustaría volver a encontrar ese ritmo contigo, sin apurar la noche.",
    buenasNoches: "Buenas noches, buscando buena señal contigo, como siempre.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 295,
    categoria: "Track secreto",
    icono: "🔓",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Anoche encontré, sin buscarla, una canción que ahora asocio completamente contigo, y no es precisamente para escuchar en el bus.",
    poema: [
      "Hay músicas que uno guarda para momentos muy específicos, y esta se ganó ese lugar apenas la escuché una vez.",
      "No te digo cuál es todavía. Prefiero que la descubras conmigo, en el momento correcto."
    ],
    detalle: "Cuando estemos cerca, te la pongo. Ahí vas a entender por qué la guardé. Esta pista sonora es para escucharla juntos y dejar que la noche encuentre su propio ritmo. Y todavía me acuerdo de tu expresión cuando levantabas la mirada mientras yo jugaba en el computador. Qué difícil era fingir que seguía pendiente de la pantalla cuando en realidad quería acercarme a ti.",
    buenasNoches: "Buenas noches, con esa canción todavía sonando en mi cabeza.",
    notaImagen: "[PARA TI] a tu criterio.",
    notaCancion: "[PARA TI] automática, catálogo 'hot'."
  },

  {
    dia: 296,
    categoria: "Nosotros",
    icono: "🎉",
    tono: "amor",
    color: { principal: "#ff5d8f", suave: "#ffd7e6", oscuro: "#2a0f1c" },
    buenosDias: "Buenos días. Hoy llegamos al día 296, y me gustaría que por un momento miráramos todo lo que cabe detrás de ese número: ideas, canciones, recuerdos, planes y muchas horas imaginando cómo hacerte sonreír.",
    poema: [
      "Empezamos con un Snoopy y una pequeña intención: dejarte algo bonito cada día.",
      "Con el tiempo, esa intención se llenó de poemas, juegos, canciones, planes, recuerdos y palabras que a veces me costó encontrar, pero que siempre quise escribir con cariño.",
      "No quiero que este recorrido se mida por cuántas tarjetas abriste, sino por la emoción que alguna consiguió dejarte. Y todavía quedan páginas por descubrir."
    ],
    detalle: "Gracias por acompañar este tramo. Si tuvieras que guardar una sola tarjeta de las primeras 296, ¿cuál elegirías y qué te hizo sentir? Me gustaría conocer tu recuerdo favorito de este primer capítulo.",
    buenasNoches: "Buenas noches. Hoy no cierro una cuenta: celebro todo el cariño, la imaginación y la dedicación que fueron tomando forma en este pequeño universo. Mañana todavía nos espera otra historia.",
    notaImagen: "[PARA TI] tu foto favorita de los dos, para cerrar este primer tramo con algo especial.",
    notaCancion: "[PARA TI] la canción que sientas que representa esta etapa de ustedes."
  }
,

  {
    dia: 297,
    categoria: "Café compartido",
    icono: "☕",
    tono: "amor",
    color: { principal: "#a9784f", suave: "#f1dfcf", oscuro: "#21130c" },
    buenosDias: "Buenos días. Hoy no quería hablarte de grandes promesas. Quería imaginar algo mucho más sencillo: tú frente a mí, dos tazas calientes, el sueño todavía pegado a los ojos y esa conversación que empieza sin saber a qué hora va a terminar.",
    poema: [
      "Hay intimidades que no necesitan una fecha especial: compartir el primer sorbo, mirarnos todavía despeinados y sonreír porque sí.",
      "Si algún día me preguntas qué quiero de una mañana perfecta, probablemente empiece por tenerte enfrente."
    ],
    detalle: "Plan: preparen dos cafés o chocolates, apaguen las notificaciones durante veinte minutos y háganse tres preguntas que nunca se hayan hecho.",
    buenasNoches: "Buenas noches. Me quedo con esa imagen de los dos en una mesa pequeña, hablando de cualquier cosa mientras el mundo espera afuera. Hay futuros que se sienten bonitos precisamente porque son sencillos.",
    notaImagen: "[PARA TI] dos tazas, una mesa junto a una ventana y luz de mañana.",
    notaCancion: "[MÚSICA] Just The Way You Are — Bruno Mars, o una balada equivalente del catálogo."
  },

  {
    dia: 298,
    categoria: "Cartas que no se envían",
    icono: "✉️",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero proponerte algo raro: escribir una carta que no tenga que leer nadie. Solo ustedes dos, cada uno desde su lado, contando qué parte del otro espera conservar incluso cuando pasen muchos años.",
    poema: [
      "Escribe aquello que quizá nunca dices porque en persona se queda atrapado entre la vergüenza y la costumbre.",
      "No hace falta que sea perfecta; algunas verdades pierden belleza cuando intentamos escribirlas demasiado bonito."
    ],
    detalle: "Actividad: diez minutos, papel y cero correcciones. Al terminar pueden leerla o guardarla para abrirla dentro de un año.",
    buenasNoches: "Buenas noches. Ojalá hoy hayas dejado sobre el papel una parte de ti que normalmente escondes detrás de un 'todo bien'. A veces amar también es atreverse a ser leído de verdad.",
    notaImagen: "[PARA TI] un sobre escrito a mano sobre una cama o escritorio.",
    notaCancion: "[MÚSICA] River Flows in You — Yiruma."
  },

  {
    dia: 299,
    categoria: "La playlist imposible",
    icono: "🎧",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy tenemos una misión absurda y preciosa: construir una playlist de diez canciones donde cada canción tenga que representar una parte distinta de nosotros.",
    poema: [
      "Una para cómo empezó todo, otra para una pelea que sobrevivimos, otra para una noche que todavía recuerdas, otra para lo que sueñas que venga.",
      "Al final no tendremos solo música; tendremos una especie de álbum secreto de nuestra historia."
    ],
    detalle: "Regla: cada uno elige cinco canciones y explica una sola frase sobre por qué la eligió.",
    buenasNoches: "Buenas noches. Si hoy terminamos una playlist que cuenta nuestra historia sin necesidad de explicarla, entonces hicimos algo más importante de lo que parecía al despertar.",
    notaImagen: "[PARA TI] una pantalla con una playlist compartida y audífonos.",
    notaCancion: "[MÚSICA] usar una de las canciones elegidas por ustedes; idealmente alternar español e inglés."
  },

  {
    dia: 300,
    categoria: "Tres recuerdos",
    icono: "📷",
    tono: "amor",
    color: { principal: "#d1467f", suave: "#ffc9dd", oscuro: "#26060f" },
    buenosDias: "Buenos días. Día 300. En lugar de hacer una celebración enorme, quiero que hoy nos detengamos en tres recuerdos que todavía consiguen cambiarte la cara cuando aparecen en la conversación.",
    poema: [
      "Uno puede recordar una fecha y olvidar el resto, pero hay momentos que el cuerpo guarda completos: una risa, una mirada, una frase dicha en el momento exacto.",
      "Hoy quiero volver a esos lugares contigo, aunque sea solamente con la memoria."
    ],
    detalle: "Mándense tres fotos o describan tres recuerdos sin decir la fecha. El otro tiene que adivinar cuál es cuál.",
    buenasNoches: "Buenas noches. Tres recuerdos parecen pocos hasta que uno empieza a contarlos. Qué bonito que después de 300 días todavía tengamos tantos de dónde escoger.",
    notaImagen: "[PARA TI] collage de tres fotos reales de ustedes.",
    notaCancion: "[MÚSICA] Te Mando Flores — Fonseca."
  },

  {
    dia: 301,
    categoria: "Cena a cuatro manos",
    icono: "🍝",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hoy la cita ocurre en la cocina. No importa si uno corta demasiado grande y el otro se roba ingredientes: quiero que la comida salga de las cuatro manos, no de una sola persona trabajando mientras la otra mira.",
    poema: [
      "Cocinar juntos tiene algo bonito porque obliga a coordinarse, probar, improvisar y reírse cuando algo sale distinto a la receta.",
      "Al final, la comida puede quedar perfecta o no; lo importante es que la noche tenga una historia que contar."
    ],
    detalle: "Plan: pasta sencilla con tomate, ajo y albahaca. Uno prepara la salsa y el otro la pasta; luego cambian de tarea y prueban juntos.",
    buenasNoches: "Buenas noches. Me gusta la idea de terminar con platos en el fregadero y una cocina que huele a algo que hicimos juntos. Hay planes que parecen pequeños hasta que se convierten en recuerdos.",
    notaImagen: "[PARA TI] dos personas cocinando pasta en una cocina cálida.",
    notaCancion: "[MÚSICA] una playlist de salsa romántica;"
  },

  {
    dia: 302,
    categoria: "Origami de dos",
    icono: "🪽",
    tono: "filosofica",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hoy quiero que hagamos algo inútil en el mejor sentido: doblar una hoja hasta convertirla en una figura que no necesitábamos, pero que dentro de unos meses nos va a recordar esta noche.",
    poema: [
      "Doblar papel parece sencillo hasta que una esquina se resiste y los dos terminan riéndose de una instrucción que nadie entendió.",
      "Me gusta esa clase de tiempo: el que no produce nada urgente y, precisamente por eso, produce memoria."
    ],
    detalle: "Actividad: hagan dos grullas de origami. Cada uno escribe una palabra dentro de la suya antes de cerrarla.",
    buenasNoches: "Buenas noches. Que tu grulla quede cerca de la cama y la mía cerca de la mesa. Dos papeles pequeños para recordar que también sabemos construir cosas juntos.",
    notaImagen: "[PARA TI] dos grullas de papel sobre una mesa.",
    notaCancion: "[MÚSICA] Nuvole Bianche — Ludovico Einaudi."
  },

  {
    dia: 303,
    categoria: "Mirarte",
    icono: "🪞",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy voy a admitir algo sin darle demasiadas vueltas: me gusta mirarte. No solamente cuando estás arreglada; también cuando estás distraída, cuando te miras al espejo, cuando todavía no sabes que te estoy observando con una sonrisa.",
    poema: [
      "Hay algo peligroso en acostumbrarse a la belleza de alguien, porque uno empieza a creer que verla todos los días la vuelve normal.",
      "Contigo me pasa al revés: mientras más te conozco, más detalles encuentro que me distraen."
    ],
    detalle: "Mensaje sugerente: si algún día te arreglas frente al espejo, acuérdate de que hay alguien que podría quedarse mirándote mucho más tiempo del prudente. Hay fotos tuyas que me hacen detenerme un segundo más de la cuenta. Y sí, también guardo con cariño esos recuerdos que son solo nuestros. Y te confieso algo: Hay recuerdos que se quedan guardados con más detalle que cualquier partida: tu sonrisa, tu piel junto a la mía y ese momento en que decidimos cerrar la puerta al resto del mundo.",
    buenasNoches: "Buenas noches. Me quedo con una imagen tuya frente al espejo y esa sensación de querer acercarme solo para comprobar si de cerca eres todavía más bonita. Sí, probablemente lo eres.",
    notaImagen: "[PARA TI] espejo, luz tenue, perfume o detalle elegante; sin desnudez explícita.",
    notaCancion: "[MÚSICA] Often — The Weeknd."
  },

  {
    dia: 304,
    categoria: "Preguntas difíciles",
    icono: "❓",
    tono: "amor",
    color: { principal: "#3f5fd1", suave: "#c9d3fa", oscuro: "#0a1030" },
    buenosDias: "Buenos días. Hoy no quiero preguntarte qué comida te gusta ni cuál es tu color favorito. Quiero entrar un poquito más adentro: qué miedo te gustaría dejar atrás, qué versión de ti quieres conocer y qué esperas que nunca cambie entre nosotros.",
    poema: [
      "Conocer a alguien no es memorizar sus gustos; es aprender dónde se le quiebra la voz y qué sueños le dan vergüenza contar.",
      "Quiero seguir descubriendo esas partes tuyas que no aparecen en una conversación rápida."
    ],
    detalle: "Juego: cada uno escribe tres preguntas profundas. Se responden sin interrumpir y sin convertir las respuestas en discusión.",
    buenasNoches: "Buenas noches. Gracias por dejarme entrar un poco más en tu mundo hoy. Quiero conocer incluso las partes que todavía no sabes cómo explicar.",
    notaImagen: "[PARA TI] dos hojas con preguntas escritas a mano.",
    notaCancion: "[MÚSICA] Good News — Mac Miller."
  },

  {
    dia: 305,
    categoria: "Desayuno improvisado",
    icono: "🥞",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Hoy quiero que el desayuno sea una excusa para no tener prisa. Pan, fruta, huevos, pancakes o lo que haya; la regla es sentarse juntos y no mirar el teléfono durante los primeros quince minutos.",
    poema: [
      "Hay mañanas que merecen cubiertos desordenados, migas sobre la mesa y una conversación que se alarga porque nadie está intentando llegar a ninguna parte.",
      "Si algún día tenemos una mañana así, quiero acordarme de lo bien que se sentía no necesitar nada más."
    ],
    detalle: "Idea: pancakes sencillos con banano y canela; cada uno decora el plato del otro.",
    buenasNoches: "Buenas noches. Hay días que se recuerdan por un acontecimiento enorme y otros por un desayuno tonto que nos hizo reír. Prefiero tener muchos de los segundos contigo.",
    notaImagen: "[PARA TI] desayuno para dos junto a una ventana.",
    notaCancion: "[MÚSICA] Just The Way You Are — Bruno Mars."
  },

  {
    dia: 306,
    categoria: "Película para abrazarse",
    icono: "🎬",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy la recomendación es de esas que justifican apagar las luces, preparar algo para picar y dejar que una historia haga el resto: una película romántica que podamos comentar sin miedo a decir 'qué cursi'.",
    poema: [
      "No quiero una película perfecta; quiero una que nos haga mirarnos en algún momento y pensar que algunas escenas se parecen un poquito a nosotros.",
      "Y si termina siendo demasiado sentimental, peor para nosotros: tendremos que abrazarnos durante los créditos."
    ],
    detalle: "Recomendación: 'About Time'. Después, cada uno diga qué momento de la película querría vivir contigo.",
    buenasNoches: "Buenas noches. Algunas películas terminan cuando aparecen los créditos; otras se quedan un rato más porque uno empieza a imaginar su propia versión de la historia.",
    notaImagen: "[PARA TI] sofá, manta y luces bajas.",
    notaCancion: "[MÚSICA] A Thousand Years — Christina Perri."
  },

  {
    dia: 307,
    categoria: "El juego de los cinco minutos",
    icono: "⏱️",
    tono: "amor",
    color: { principal: "#d94fb0", suave: "#ffd6f0", oscuro: "#26071c" },
    buenosDias: "Buenos días. Hoy tenemos un juego ridículamente sencillo: cinco minutos para dibujarnos mutuamente sin levantar el lápiz del papel. No importa si terminamos pareciendo extraterrestres.",
    poema: [
      "El dibujo no tiene que parecerse a la persona; tiene que parecerse a cómo la ves.",
      "Y quizá ahí esté la parte bonita: descubrir qué detalles nota el otro cuando mira."
    ],
    detalle: "Pongan un temporizador de cinco minutos y dibujen el retrato del otro. Al final, firmen el dibujo como si fuera una obra de museo.",
    buenasNoches: "Buenas noches. Espero que hoy te hayas reído de mi dibujo y, aunque sea un poquito, de la forma en que te miro. No sé dibujarte, pero sí sé mirarte con cariño.",
    notaImagen: "[PARA TI] dos dibujos imperfectos de pareja.",
    notaCancion: "[MÚSICA] algo alegre de Café Tacvba o Morat."
  },

  {
    dia: 308,
    categoria: "El lugar favorito",
    icono: "📍",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hoy quiero preguntarte por un lugar que quizá no sea turístico, bonito ni especial para nadie más. Ese lugar al que volverías porque allí pasó algo que todavía te acompaña.",
    poema: [
      "Los lugares no guardan recuerdos por sí solos; somos nosotros quienes dejamos una parte de la vida pegada a sus paredes, sus calles o sus ventanas.",
      "Quiero conocer esos lugares tuyos, incluso los que solo existen en tu memoria."
    ],
    detalle: "Compartan una ubicación en el mapa que tenga un recuerdo importante y cuenten la historia detrás.",
    buenasNoches: "Buenas noches. Hoy viajé contigo sin moverme demasiado: bastó escuchar dónde fuiste, qué sentiste y por qué ese lugar todavía significa algo.",
    notaImagen: "[PARA TI] mapa con dos puntos marcados.",
    notaCancion: "[MÚSICA] Yellow — Coldplay."
  },

  {
    dia: 309,
    categoria: "Pizza de nosotros",
    icono: "🍕",
    tono: "amor",
    color: { principal: "#c22b2b", suave: "#f3b3b3", oscuro: "#1a0505" },
    buenosDias: "Buenos días. Hoy vamos a diseñar una pizza que tenga una parte de cada uno. No hace falta que tenga sentido culinario; quiero saber qué ingredientes pondrías de tu lado y cuáles dejarías para el mío.",
    poema: [
      "Hay relaciones que se parecen a una receta exacta y otras que funcionan porque cada uno aporta algo distinto.",
      "Nosotros me gustan más como esas pizzas con demasiadas cosas, pero que por alguna razón terminan sabiendo bien."
    ],
    detalle: "Plan: hagan una pizza mitad y mitad. Cada persona debe elegir un ingrediente sorpresa para la mitad del otro.",
    buenasNoches: "Buenas noches. Si hoy hubo harina en la mesa, salsa en los dedos y alguna discusión absurda sobre queso, entonces fue una buena noche.",
    notaImagen: "[PARA TI] pizza casera dividida en dos mitades diferentes.",
    notaCancion: "[MÚSICA] Vivir Mi Vida — Marc Anthony."
  },

  {
    dia: 310,
    categoria: "Lo que admiro",
    icono: "🌙",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy no quiero decir solamente que eres bonita. Quiero hablar de esas cosas tuyas que quizá tú misma no consideras especiales y que yo sí veo.",
    poema: [
      "Admiro cómo reaccionas cuando algo te importa, la forma en que cuidas ciertos detalles y esa manera tuya de seguir incluso cuando estás cansada.",
      "Hay belleza que se ve en una foto y otra que solo aparece después de conocer a alguien. La tuya tiene de las dos."
    ],
    detalle: "Reto: cada uno debe decir cinco cosas del otro que no tengan nada que ver con apariencia física.",
    buenasNoches: "Buenas noches. Hoy te miro con una gratitud distinta: no solamente por ser mi pareja, sino por la persona que eres cuando nadie está intentando impresionarme.",
    notaImagen: "[PARA TI] retrato natural, sin posar demasiado.",
    notaCancion: "[MÚSICA] Lo Que en Ti Veo — Andrés Cepeda."
  },

  {
    dia: 311,
    categoria: "Noche de preguntas rápidas",
    icono: "⚡",
    tono: "amor",
    color: { principal: "#ff9ecb", suave: "#ffe6f2", oscuro: "#33091c" },
    buenosDias: "Buenos días. Hoy quiero jugar a responder sin pensar demasiado. Playa o montaña. Madrugar o trasnochar. Beso largo o abrazo largo. Viaje improvisado o plan perfecto.",
    poema: [
      "Las respuestas rápidas tienen algo divertido porque a veces dejan escapar preferencias que nunca aparecen en una conversación seria.",
      "Y si alguna respuesta nos sorprende, mejor: todavía tenemos cosas que descubrir."
    ],
    detalle: "Hagan veinte preguntas rápidas. Prohibido decir 'me da igual' más de dos veces.",
    buenasNoches: "Buenas noches. Hoy descubrimos pequeñas cosas y probablemente discutimos por alguna elección absurda. Me encanta que contigo hasta eso pueda ser una cita.",
    notaImagen: "[PARA TI] tarjetas con preguntas rápidas.",
    notaCancion: "[MÚSICA] una canción pop alegre elegida entre los dos."
  },

  {
    dia: 312,
    categoria: "Cerca del oído",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy me dieron ganas de decirte algo que probablemente suena mejor cerca que escrito: me encanta la idea de tenerte a pocos centímetros, hablar bajito y ver cómo intentas seguir una conversación mientras yo no dejo de mirarte.",
    poema: [
      "Hay una distancia exacta que deja de sentirse cómoda cuando te deseo cerca: la suficiente para escucharte respirar, demasiado lejos para no querer acortarla.",
      "Y sí, me gusta imaginar ese momento más de lo que debería admitir a esta hora."
    ],
    detalle: "Mensaje sugerente: cuando estemos juntos, quiero un rato sin teléfonos, sin ruido y con esa clase de cercanía que hace que las palabras empiecen a sobrar. Si te acercas así, voy a olvidar el discurso que tenía preparado. Mejor dicho: probablemente ni quiera recuperarlo. No ayuda que además recuerde esto: A veces vuelvo mentalmente a nuestros videos y fotografías, no por la imagen solamente, sino por todo lo que está detrás: la confianza, las risas y la complicidad.",
    buenasNoches: "Buenas noches. Hoy me voy a dormir con una idea muy concreta: tú cerca, mi voz bajita y ninguna prisa por separarnos.",
    notaImagen: "[PARA TI] luz cálida, dos siluetas cercanas; sin desnudez explícita.",
    notaCancion: "[MÚSICA] Wicked Games — The Weeknd."
  },

  {
    dia: 313,
    categoria: "Libro subrayado",
    icono: "📖",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero regalarte una recomendación para leer despacio: un libro que no tengas que terminar rápido, sino dejar que te encuentre en distintas partes de la vida.",
    poema: [
      "Un buen libro no siempre responde algo; a veces solo encuentra la pregunta que llevabas meses evitando.",
      "Y me gusta pensar que una pareja también puede ser eso: alguien con quien uno aprende a hacerse mejores preguntas."
    ],
    detalle: "Recomendación: 'Los días del abandono' de Elena Ferrante si quieres una lectura intensa sobre identidad y vínculos; no es una historia romántica cómoda, y precisamente por eso puede dar conversación.",
    buenasNoches: "Buenas noches. Ojalá algún día tengamos un libro lleno de páginas dobladas, frases subrayadas y conversaciones que empezaron por una historia ajena y terminaron hablando de nosotros.",
    notaImagen: "[PARA TI] libro abierto con lápiz y una taza al lado.",
    notaCancion: "[MÚSICA] Experience — Ludovico Einaudi."
  },

  {
    dia: 314,
    categoria: "Noche sin pantallas",
    icono: "🕯️",
    tono: "amor",
    color: { principal: "#d4af37", suave: "#f7e8b0", oscuro: "#241c04" },
    buenosDias: "Buenos días. Hoy quiero proponerte una cita extraña para esta época: una hora sin pantallas. Una lámpara, música bajita, algo de comer y nosotros hablando como si no existiera nada más.",
    poema: [
      "Quizá al principio busquemos el teléfono por costumbre. Después llegará ese silencio cómodo en el que ya no hace falta llenarlo todo.",
      "Hay una intimidad muy particular en descubrir que todavía sabemos entretenernos mirándonos."
    ],
    detalle: "Dejen los celulares lejos durante una hora. Pueden jugar cartas, cocinar, dibujar o simplemente conversar.",
    buenasNoches: "Buenas noches. Una hora parece poco hasta que nadie mira la pantalla y empiezas a notar la cantidad de cosas que pasan cuando realmente estás presente.",
    notaImagen: "[PARA TI] lámpara cálida, velas y dos vasos sobre una mesa.",
    notaCancion: "[MÚSICA] At Last — Etta James."
  },

  {
    dia: 315,
    categoria: "Mi versión favorita de ti",
    icono: "💗",
    tono: "amor",
    color: { principal: "#ff6fa8", suave: "#ffd7e6", oscuro: "#3a0f24" },
    buenosDias: "Buenos días. Tengo muchas versiones favoritas de ti: cuando te arreglas, cuando te ríes hasta perder la compostura, cuando estás concentrada, cuando tienes sueño y todavía intentas seguir hablando conmigo.",
    poema: [
      "No quiero quedarme con una sola versión porque sería como querer a una fotografía.",
      "Quiero todas: la brillante, la cansada, la seria, la ridícula, la que sabe exactamente lo que quiere y la que todavía está descubriéndolo."
    ],
    detalle: "Cada uno debe elegir una versión del otro que adore y contar por qué. No vale repetir 'porque eres linda'.",
    buenasNoches: "Buenas noches. Hoy me quedo pensando en todas esas pequeñas versiones tuyas que he tenido la suerte de conocer. Qué bonito no tener que elegir solo una.",
    notaImagen: "[PARA TI] varias fotos espontáneas, no necesariamente posadas.",
    notaCancion: "[MÚSICA] Perfecta — Camilo."
  },

  {
    dia: 316,
    categoria: "Noche de karaoke",
    icono: "🎤",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy quiero que cantemos mal. Muy mal. Elegimos una canción que el otro conozca, ponemos la letra en pantalla y nos comprometemos a no tener vergüenza durante tres minutos.",
    poema: [
      "Hay una libertad extraña en hacer el ridículo con alguien que te quiere igual después.",
      "Quizá por eso las mejores citas no son las que salen perfectas, sino las que terminan en carcajadas."
    ],
    detalle: "Karaoke por turnos: una canción que te encanta, una que le encanta al otro y una que ninguno sabe cantar bien.",
    buenasNoches: "Buenas noches. Si hoy terminamos afónicos, desafinados y felices, entonces cumplimos perfectamente la misión.",
    notaImagen: "[PARA TI] dos micrófonos improvisados y luces de colores.",
    notaCancion: "[MÚSICA] Vivir Mi Vida — Marc Anthony o Cali Pachanguero — Grupo Niche."
  },

  {
    dia: 317,
    categoria: "Cielo de madrugada",
    icono: "🌌",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hay conversaciones que solo aparecen cuando todo está oscuro y nadie tiene prisa. Hoy quiero reservar una para hablar de dónde nos gustaría estar dentro de cinco años, sin convertirlo en una promesa rígida.",
    poema: [
      "El futuro no tiene que parecerse exactamente a lo que imaginamos para ser bonito.",
      "Solo necesito que, cuando lo miremos desde lejos, todavía haya una parte de nosotros que diga: qué bueno que seguimos aquí."
    ],
    detalle: "Actividad: hagan una lista de cinco cosas que quieren vivir juntos, sin poner fechas ni dinero de por medio.",
    buenasNoches: "Buenas noches. Me gusta imaginar que, dentro de muchos años, todavía tendremos conversaciones nocturnas sobre todo lo que nos falta por conocer.",
    notaImagen: "[PARA TI] cielo estrellado o ventana de noche.",
    notaCancion: "[MÚSICA] Clair de Lune — Debussy."
  },

  {
    dia: 318,
    categoria: "Helado casero",
    icono: "🍓",
    tono: "amor",
    color: { principal: "#d1467f", suave: "#ffc9dd", oscuro: "#26060f" },
    buenosDias: "Buenos días. Hoy quiero una cita que empiece con algo frío y termine con dos personas riéndose de cómo quedó el experimento. Helado casero, frutas y una cucharita para compartir.",
    poema: [
      "Las recetas más bonitas no siempre son las más complicadas; a veces solo necesitan algo dulce, una cocina y alguien con quien ensuciar un poco la mesa.",
      "Me gusta que nuestras mejores historias puedan empezar con cosas tan pequeñas."
    ],
    detalle: "Idea: helado de banano congelado triturado con cacao o fresas; cada uno inventa un topping para el otro.",
    buenasNoches: "Buenas noches. Si hoy terminamos compartiendo el último bocado de un postre que hicimos juntos, entonces el día tuvo exactamente el tipo de final que quería.",
    notaImagen: "[PARA TI] dos cucharas sobre un postre casero.",
    notaCancion: "[MÚSICA] Favorito — Camilo."
  },

  {
    dia: 319,
    categoria: "El álbum de nuestra historia",
    icono: "💿",
    tono: "amor",
    color: { principal: "#6b8f9e", suave: "#c9e2ea", oscuro: "#0a1a20" },
    buenosDias: "Buenos días. Hoy quiero que hagamos algo que dentro de diez años va a valer mucho más que ahora: ordenar nuestras fotos favoritas y elegir solo doce.",
    poema: [
      "Doce imágenes para contar una historia completa. No las más bonitas, sino las que todavía tienen sonido, olor, una frase o una sensación pegada.",
      "Porque una foto puede guardar un instante; nosotros le ponemos la historia."
    ],
    detalle: "Elijan una foto por cada mes reciente o por cada etapa importante. Escriban debajo una sola frase que explique por qué sobrevivió a la selección.",
    buenasNoches: "Buenas noches. Hoy convertimos recuerdos sueltos en una historia. Y qué suerte que esa historia todavía tenga páginas nuevas por llenar.",
    notaImagen: "[PARA TI] collage de doce fotos.",
    notaCancion: "[MÚSICA] Make You Feel My Love — Adele."
  },

  {
    dia: 320,
    categoria: "La puerta cerrada",
    icono: "🔐",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hoy me apetece una idea sencilla y un poco peligrosa: una tarde en la que cerremos la puerta, dejemos el teléfono lejos y decidamos que durante un rato no existe ninguna obligación.",
    poema: [
      "No necesito que pase nada extraordinario para querer tenerte cerca.",
      "A veces el deseo empieza precisamente ahí: en saber que tenemos un espacio solo nuestro y que nadie nos está esperando."
    ],
    detalle: "Mensaje sugerente: quiero una tarde de cercanía, besos, miradas largas y esa clase de silencio que solo aparece cuando ya no hace falta hablar tanto. Me gusta imaginar una tarde solo para nosotros, con la puerta cerrada, los teléfonos lejos y libertad para decidir qué nos apetece. Y por si fuera poco, Una partida contigo nunca fue solamente una partida. Siempre aparecía una mirada, una provocación o un beso que cambiaba por completo el plan.",
    buenasNoches: "Buenas noches. Hoy me quedo con ganas de esa puerta cerrada, de la luz baja y de tenerte suficientemente cerca como para olvidarme de mirar la hora.",
    notaImagen: "[PARA TI] puerta entreabierta y luz cálida; sugerente, no explícito.",
    notaCancion: "[MÚSICA] Propuesta Indecente — Romeo Santos."
  },

  {
    dia: 321,
    categoria: "Reto de memoria",
    icono: "🧠",
    tono: "amor",
    color: { principal: "#3f8fd1", suave: "#c9e2fa", oscuro: "#081b2b" },
    buenosDias: "Buenos días. Hoy quiero comprobar cuánto nos hemos estado mirando de verdad. Cada uno escribe cinco detalles físicos o gestos pequeños del otro que recuerde sin mirar ninguna foto.",
    poema: [
      "Recordar el color de una prenda es fácil; recordar cómo cambia tu expresión justo antes de reírte requiere haber estado presente.",
      "Quiero aprender esos detalles tuyos hasta que se vuelvan parte de mi memoria cotidiana."
    ],
    detalle: "Comparen las listas y descubran qué cosas observó uno que el otro ni siquiera sabía que hacía.",
    buenasNoches: "Buenas noches. Me gusta pensar que amarte también significa aprenderte lentamente, detalle por detalle, sin sentir que alguna vez termino de conocerte.",
    notaImagen: "[PARA TI] libreta con dos listas escritas a mano.",
    notaCancion: "[MÚSICA] Something — The Beatles."
  },

  {
    dia: 322,
    categoria: "Paseo sin destino",
    icono: "🚶",
    tono: "filosofica",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hoy no quiero proponerte un lugar. Quiero proponerte caminar sin destino durante un rato y elegir juntos dónde doblar en cada esquina.",
    poema: [
      "Hay algo liberador en no saber exactamente dónde vas a terminar.",
      "Quizá las mejores historias de una pareja también funcionan así: no porque todo esté planeado, sino porque ambos siguen eligiendo la siguiente esquina."
    ],
    detalle: "Regla del paseo: cada uno decide un giro alternadamente. Al final, compren o preparen algo pequeño para comer y comenten qué descubrieron.",
    buenasNoches: "Buenas noches. Hoy no necesitábamos un destino; necesitábamos caminar al mismo ritmo. A veces eso basta.",
    notaImagen: "[PARA TI] dos sombras caminando al atardecer.",
    notaCancion: "[MÚSICA] Burbujas de Amor — Juan Luis Guerra."
  },

  {
    dia: 323,
    categoria: "Serie de domingo",
    icono: "📺",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero una serie que se convierta en territorio compartido: una que ninguno pueda seguir sin el otro porque necesitamos comentar cada episodio juntos.",
    poema: [
      "Compartir una serie parece una tontería hasta que una frase del personaje se convierte en un chiste interno que seguimos usando meses después.",
      "Quiero más de esas pequeñas cosas que solo nosotros entendemos."
    ],
    detalle: "Recomendación: 'Normal People' si quieren una historia íntima y emocional; véanla despacio y hablen de lo que les haga sentir.",
    buenasNoches: "Buenas noches. Que tengamos muchas historias de ficción que terminen convirtiéndose en pequeñas historias nuestras.",
    notaImagen: "[PARA TI] sofá, manta y una pantalla pausada.",
    notaCancion: "[MÚSICA] Yellow — Coldplay."
  },

  {
    dia: 324,
    categoria: "Beso pendiente",
    icono: "💋",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy solo quiero dejar una provocación pequeña: tengo un beso pendiente contigo y sospecho que no va a ser precisamente rápido.",
    poema: [
      "Hay besos que son saludo y hay otros que hacen que uno olvide por unos segundos qué iba a decir.",
      "El mío contigo tiene una tendencia peligrosa a pertenecer a la segunda categoría."
    ],
    detalle: "Mensaje sugerente: cuando nos veamos, no me reclames si me quedo un segundo de más cerca de ti. Ya estás avisada. Ese beso pendiente ya tiene demasiadas horas de espera. Cuando llegue, quiero que sea porque los dos lo estábamos deseando. Y te confieso algo: Me acuerdo de cómo se te veía la carita de noche. Yo podía tener mil cosas abiertas en el PC, pero ninguna conseguía competir contigo.",
    buenasNoches: "Buenas noches. Me voy a dormir con ese beso pendiente rondándome la cabeza. No sé cuándo nos veremos, pero ya sé exactamente dónde quiero que empiece.",
    notaImagen: "[PARA TI] labios y luz cálida, sin contenido explícito.",
    notaCancion: "[MÚSICA] Bellacoso — Residente & Bad Bunny."
  },

  {
    dia: 325,
    categoria: "Receta de colores",
    icono: "🥗",
    tono: "amor",
    color: { principal: "#7aa85c", suave: "#dcebcf", oscuro: "#14200e" },
    buenosDias: "Buenos días. Hoy la cocina se convierte en una paleta. Quiero que armemos una ensalada o bowl donde cada uno elija ingredientes por un color distinto.",
    poema: [
      "Me gusta cuando una comida deja de ser solamente comida y se convierte en una actividad compartida.",
      "Dos personas eligiendo cosas diferentes y descubriendo que juntas hacen algo más bonito."
    ],
    detalle: "Idea: bowl de frutas o ensalada multicolor. Cada uno elige tres ingredientes sin decirle al otro cuáles son.",
    buenasNoches: "Buenas noches. Hoy terminamos comiendo algo que ninguno habría preparado exactamente igual por separado. Esa mezcla también me gusta para nosotros.",
    notaImagen: "[PARA TI] bowl colorido preparado entre dos.",
    notaCancion: "[MÚSICA] Volví a Nacer — Carlos Vives."
  },

  {
    dia: 326,
    categoria: "Lo que quiero aprender contigo",
    icono: "🧩",
    tono: "filosofica",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Hoy quiero hacer una lista que no tenga destinos ni compras ni cosas enormes: quiero saber qué te gustaría aprender conmigo.",
    poema: [
      "Bailar mal, cocinar algo nuevo, aprender una canción, hacer cerámica, hablar otro idioma, armar un mueble sin discutir demasiado.",
      "No importa qué sea. Me interesa la versión de nosotros que aparece cuando ninguno sabe muy bien lo que está haciendo."
    ],
    detalle: "Cada uno escribe cinco cosas que quisiera aprender juntos. Elijan una y pónganle fecha.",
    buenasNoches: "Buenas noches. Ojalá nos queden muchísimas cosas por aprender, porque significaría que todavía tenemos muchas primeras veces compartidas.",
    notaImagen: "[PARA TI] dos personas aprendiendo una manualidad.",
    notaCancion: "[MÚSICA] Experience — Ludovico Einaudi."
  },

  {
    dia: 327,
    categoria: "Domingo de manta",
    icono: "🧸",
    tono: "amor",
    color: { principal: "#ff9ecb", suave: "#ffe6f2", oscuro: "#33091c" },
    buenosDias: "Buenos días. Hoy no hace falta hacer nada impresionante. Quiero una manta, algo caliente para tomar, una película que podamos pausar para hablar y la posibilidad de quedarnos quietos sin sentir culpa.",
    poema: [
      "El descanso compartido también es una forma de intimidad.",
      "Hay personas con las que uno necesita entretenerse y personas con las que también sabe simplemente estar. Tú eres de las segundas."
    ],
    detalle: "Plan: manta + bebida caliente + película elegida al azar entre tres opciones + siesta opcional.",
    buenasNoches: "Buenas noches. Qué suerte encontrar a alguien con quien el silencio no se siente como vacío.",
    notaImagen: "[PARA TI] manta, dos tazas y una película pausada.",
    notaCancion: "[MÚSICA] At Last — Etta James."
  },

  {
    dia: 328,
    categoria: "Poema a medias",
    icono: "🖋️",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero escribir un poema contigo. Yo pongo la primera línea, tú la segunda, yo la tercera, y seguimos hasta que salga algo que ninguno habría escrito solo.",
    poema: [
      "No quiero controlar el resultado; quiero ver qué pasa cuando una emoción pasa de una persona a otra y cambia un poco en el camino.",
      "Quizá terminemos con algo hermoso. Quizá terminemos riéndonos. Las dos opciones me gustan."
    ],
    detalle: "Empiecen con: 'Hoy te pensé antes de que saliera el sol…' y alternen una línea cada uno.",
    buenasNoches: "Buenas noches. Hoy no te escribí un poema terminado; te propuse construir uno conmigo. Me gusta más así.",
    notaImagen: "[PARA TI] dos bolígrafos y una hoja con versos alternados.",
    notaCancion: "[MÚSICA] Comptine d'un autre été — Yann Tiersen."
  },

  {
    dia: 329,
    categoria: "Perfume",
    icono: "🌹",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Hay cosas que la memoria no guarda con palabras. Un perfume, por ejemplo, puede devolver a alguien a una habitación completa en menos de un segundo. El tuyo tiene ese poder conmigo.",
    poema: [
      "Quizá por eso me gusta tanto estar cerca de ti: porque no solo te veo; también te reconozco por detalles que nadie más podría explicar.",
      "Hay una clase de deseo que empieza mucho antes del contacto, en la anticipación de saber que esa persona está cerca."
    ],
    detalle: "Mensaje sugerente: algún día ponte tu perfume favorito y acércate sin decirme nada. Quiero ver cuánto tardo en sonreír. Tu perfume se me queda en la memoria; a veces basta recordarlo para imaginarte entrando y acercándote a mí. No ayuda que además recuerde esto: Hay noches que se me repiten en la cabeza: la música bajita, el juego olvidado, tus besos y esa sensación de que no hacía falta estar en ningún otro lugar.",
    buenasNoches: "Buenas noches. Hoy me quedo pensando en esa mezcla de memoria y deseo que puede provocar un simple aroma. Tú tienes demasiados detalles capaces de distraerme.",
    notaImagen: "[PARA TI] frasco de perfume y luz cálida; elegante, no explícito.",
    notaCancion: "[MÚSICA] Often — The Weeknd."
  },

  {
    dia: 330,
    categoria: "Doce deseos",
    icono: "✨",
    tono: "amor",
    color: { principal: "#d4af37", suave: "#f7e8b0", oscuro: "#241c04" },
    buenosDias: "Buenos días. Hoy cada uno tiene que pedir doce deseos para la relación. No valen objetos. Solo experiencias, emociones, aprendizajes o momentos.",
    poema: [
      "Quiero deseos que puedan convertirse en recuerdos: una madrugada hablando, un viaje improvisado, una comida que aprendimos juntos, una canción que termine siendo nuestra.",
      "El amor también necesita imaginación para seguir creciendo."
    ],
    detalle: "Escriban seis deseos cada uno y guárdenlos. Revisen la lista dentro de seis meses.",
    buenasNoches: "Buenas noches. Hoy no prometimos que todo pasará exactamente como lo imaginamos. Solo nos permitimos imaginarlo juntos, y eso ya me parece precioso.",
    notaImagen: "[PARA TI] doce papelitos con deseos en un frasco.",
    notaCancion: "[MÚSICA] A Thousand Years — Christina Perri."
  },

  {
    dia: 331,
    categoria: "Salsa lenta",
    icono: "💃",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy no quiero una salsa para bailar rápido. Quiero una canción lenta, un espacio pequeño y la excusa de aprender a movernos juntos aunque ninguno sea exactamente un profesional.",
    poema: [
      "Bailar cerca tiene una conversación que no usa palabras: un paso, una pausa, una mano que guía y otra que decide quedarse.",
      "Me gusta imaginar que algún día podremos reconocernos también por ese ritmo."
    ],
    detalle: "Pongan una salsa lenta y bailen una canción completa sin corregirse. Solo sigan el ritmo que encuentren.",
    buenasNoches: "Buenas noches. Si hoy aprendimos un paso nuevo o simplemente nos pisamos los pies, igual cuenta. La parte importante era estar cerca.",
    notaImagen: "[PARA TI] pareja bailando salsa en una sala pequeña.",
    notaCancion: "[MÚSICA] Cali Pachanguero — Grupo Niche, o una salsa romántica de Frankie Ruiz/Jerry Rivera."
  },

  {
    dia: 332,
    categoria: "Cinco años de aquel encuentro",
    icono: "🤍",
    tono: "amor",
    color: { principal: "#9a6b9f", suave: "#e7d3e9", oscuro: "#1b1020" },
    buenosDias: "Buenos días. Hoy no es una fecha cualquiera: un 31 de octubre de hace cinco años nuestros caminos se cruzaron. Cinco años desde aquel día en que, sin saberlo, empezó un recuerdo que todavía merece ser celebrado.",
    poema: [
      "A veces la vida escribe sus historias sin avisar: pone a dos personas en el mismo lugar y deja que el tiempo haga lo suyo.",
      "Han pasado cinco años desde que nos conocimos, y hoy quiero guardar un momento para agradecer aquel encuentro, las conversaciones, las risas y todo lo que el tiempo ha ido dejando.",
      "Qué bonito que una fecha pueda llevarnos de vuelta al comienzo y recordarnos que algunos encuentros, por sencillos que parezcan, terminan teniendo un lugar especial."
    ],
    detalle: "31 de octubre de 2022 — 31 de octubre de 2027. Cinco años desde que nos conocimos. Una fecha para mirar atrás con cariño y sonreír por la historia que comenzó aquel día.",
    buenasNoches: "Que hoy quede guardado como un recuerdo bonito. Feliz aniversario de aquel día en que nos conocimos. Cinco años después, me sigue pareciendo especial que nuestros caminos se hayan cruzado. 🤍",
    notaImagen: "[FECHA ESPECIAL] Recuerdo de un 31 de octubre, luces cálidas de otoño y dos caminos que se encuentran.",
    notaCancion: "[MÚSICA] Una canción significativa para recordar aquel encuentro."
  },

  {
    dia: 333,
    categoria: "Noche de postres",
    icono: "🍫",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hoy la cena puede ser cualquier cosa; el verdadero protagonista será el postre. Quiero una noche dedicada a probar cosas dulces y decidir cuál merece repetirse.",
    poema: [
      "Hay placeres que no necesitan una explicación profunda. A veces una fresa con chocolate y una risa son exactamente lo que hacía falta.",
      "No todo tiene que enseñarnos algo; algunas noches solo tienen que hacernos felices."
    ],
    detalle: "Idea: tabla de frutas, chocolate derretido, galletas y dos toppings sorpresa. Cada uno prepara el bocado favorito del otro.",
    buenasNoches: "Buenas noches. Hoy la vida se sintió pequeña en el mejor sentido: algo dulce, una conversación y tú. A veces eso es suficiente.",
    notaImagen: "[PARA TI] fresas con chocolate y dos cucharitas.",
    notaCancion: "[MÚSICA] Favorito — Camilo."
  },

  {
    dia: 334,
    categoria: "La canción que te dedicaría",
    icono: "🎶",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero que elijas una canción que no necesariamente sea romántica, pero que por alguna razón te haga pensar en mí. Yo haré lo mismo contigo.",
    poema: [
      "A veces una canción se convierte en recuerdo sin pedir permiso.",
      "No porque describa exactamente una historia, sino porque estaba sonando cuando una persona nos importaba demasiado."
    ],
    detalle: "Compartan una canción y expliquen el recuerdo que la acompaña sin copiar ninguna letra.",
    buenasNoches: "Buenas noches. Hoy una canción tuvo tu nombre sin necesitar decirlo. Me gusta cuando la música hace ese trabajo silencioso.",
    notaImagen: "[PARA TI] dos audífonos compartidos.",
    notaCancion: "[MÚSICA] elección libre de ambos; el objetivo es construir una nueva asociación."
  },

  {
    dia: 335,
    categoria: "Domingo de mercado",
    icono: "🛒",
    tono: "amor",
    color: { principal: "#7aa85c", suave: "#dcebcf", oscuro: "#14200e" },
    buenosDias: "Buenos días. Hoy el plan es elegir juntos ingredientes sin llevar una receta definida. Solo tres colores, dos frutas, algo crujiente y algo que ninguno haya probado antes.",
    poema: [
      "Me gustan los planes que empiezan con una bolsa vacía y terminan en una mesa llena.",
      "Elegir juntos también es una forma de construir: pequeñas decisiones que después se convierten en una experiencia compartida."
    ],
    detalle: "Después de elegir los ingredientes, inventen una merienda y pónganle un nombre ridículo como si fuera un plato de restaurante.",
    buenasNoches: "Buenas noches. Hoy cocinamos sin saber exactamente qué estábamos haciendo y terminamos con algo que solo nosotros sabremos reproducir.",
    notaImagen: "[PARA TI] frutas, panes y verduras sobre una mesa.",
    notaCancion: "[MÚSICA] Volví a Nacer — Carlos Vives."
  },

  {
    dia: 336,
    categoria: "La foto que no borraríamos",
    icono: "📸",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero elegir una foto que no borraríamos aunque cambiáramos de teléfono diez veces. No tiene que ser la más bonita; tiene que ser la que guarda algo que no queremos perder.",
    poema: [
      "Las mejores fotos no siempre son las que salen perfectas. A veces alguien está desenfocado, el cielo está gris o la cámara tiembla.",
      "Pero si al verla podemos volver a ese momento, entonces hizo su trabajo."
    ],
    detalle: "Elijan una foto cada uno y cuenten qué estaba pasando cinco minutos antes de que fuera tomada.",
    buenasNoches: "Buenas noches. Qué raro y bonito que una imagen tan pequeña pueda abrir una puerta completa hacia un día que ya pasó.",
    notaImagen: "[PARA TI] una foto espontánea, no necesariamente perfecta.",
    notaCancion: "[MÚSICA] Te Mando Flores — Fonseca."
  },

  {
    dia: 337,
    categoria: "Noches de miradas",
    icono: "👀",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy quiero hablar de algo que me parece más íntimo de lo que parece: mirarte cuando tú sabes que te estoy mirando y ninguno de los dos rompe el momento.",
    poema: [
      "Hay miradas que preguntan y miradas que responden.",
      "La tuya a veces me deja exactamente en ese punto donde una conversación podría seguir, pero ninguno tiene muchas ganas de usar palabras."
    ],
    detalle: "Mensaje sugerente: cuando estemos juntos, quiero una de esas pausas largas en las que solo nos miramos y sonreímos antes de acercarnos. Hay miradas que son una invitación discreta. La tuya tiene la mala costumbre de hacerme olvidar cualquier plan. Y por si fuera poco, No te imaginas lo poco que rindo cuando me acuerdo de tus labios y de cómo una noche tranquila podía convertirse en uno de nuestros recuerdos favoritos.",
    buenasNoches: "Buenas noches. Me voy a dormir pensando en esa mirada tuya que dura un segundo más de lo necesario. Sí, ese segundo me gusta demasiado.",
    notaImagen: "[PARA TI] dos personas mirándose con luz tenue; sugerente, sin desnudez.",
    notaCancion: "[MÚSICA] Wicked Games — The Weeknd."
  },

  {
    dia: 338,
    categoria: "El libro de nosotros",
    icono: "📚",
    tono: "amor",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy quiero que inventemos títulos para capítulos de nuestra historia. No hace falta escribirlos todavía; solo ponerles nombre a las etapas que ya vivimos.",
    poema: [
      "Una relación también puede leerse hacia atrás: el capítulo que parecía pequeño termina siendo el que explica todo lo que vino después.",
      "Quiero que tengamos suficientes capítulos para olvidar cuál fue el primero que nos hizo pensar que esto iba en serio."
    ],
    detalle: "Escriban diez títulos de capítulos. Pueden ser graciosos, dramáticos, cursis o completamente absurdos.",
    buenasNoches: "Buenas noches. Hoy no escribimos la historia completa. Solo pusimos algunos títulos y dejamos páginas en blanco. Me gusta que todavía quede tanto por contar.",
    notaImagen: "[PARA TI] cuaderno con títulos de capítulos escritos a mano.",
    notaCancion: "[MÚSICA] All of Me — John Legend."
  },

  {
    dia: 339,
    categoria: "Cocinar a ciegas",
    icono: "🙈",
    tono: "amor",
    color: { principal: "#d1467f", suave: "#ffc9dd", oscuro: "#26060f" },
    buenosDias: "Buenos días. Hoy quiero confiarte una misión absurda: uno de los dos tiene los ojos cerrados y el otro tiene que guiarlo para preparar algo sencillo sin tocar los ingredientes equivocados.",
    poema: [
      "Confiar también puede ser reírse mientras alguien intenta encontrar una cuchara con los ojos cerrados.",
      "La confianza no siempre aparece en momentos solemnes; muchas veces se construye en pequeñas tonterías compartidas."
    ],
    detalle: "Hagan algo seguro y sencillo, como armar un sándwich o decorar un postre. Nada de cuchillos ni fuego con los ojos vendados.",
    buenasNoches: "Buenas noches. Hoy la confianza tuvo forma de una cocina desordenada y muchas risas. Me gusta esa versión de nosotros.",
    notaImagen: "[PARA TI] dos personas decorando un postre, una con los ojos cerrados.",
    notaCancion: "[MÚSICA] Como Me Encanta — Kevin Kaarl."
  },

  {
    dia: 340,
    categoria: "Un día sin plan",
    icono: "☁️",
    tono: "filosofica",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hoy quiero quitarle la obligación a la cita de ser una cita. Nos levantamos, elegimos algo para comer, salimos si queremos, nos quedamos si queremos y vemos qué pasa.",
    poema: [
      "Hay días que se sienten más vivos cuando dejamos de exigirles que sean memorables.",
      "Quizá el recuerdo termine siendo precisamente este: que por unas horas no tuvimos que impresionar a nadie."
    ],
    detalle: "Regla única: no hacer una lista de actividades. Solo decidir la siguiente cosa cuando termine la anterior.",
    buenasNoches: "Buenas noches. Hoy no cumplimos un itinerario y, sin embargo, el día se sintió completo. Me gusta mucho esa clase de libertad contigo.",
    notaImagen: "[PARA TI] una ventana abierta y una cama desordenada de domingo.",
    notaCancion: "[MÚSICA] River Flows in You — Yiruma."
  },

  {
    dia: 341,
    categoria: "Tu risa",
    icono: "😂",
    tono: "amor",
    color: { principal: "#f2b705", suave: "#fff0b3", oscuro: "#251c02" },
    buenosDias: "Buenos días. Hoy el tema eres tú riéndote. Esa risa que empieza de una forma y termina completamente distinta porque ya perdiste el control.",
    poema: [
      "Hay personas que iluminan una habitación entrando; tú tienes otra manera: haces que la habitación se sienta más viva cuando te ríes.",
      "Y admito que a veces digo cosas solo para conseguir esa risa una vez más."
    ],
    detalle: "Reto: cada uno debe enviar al otro algo que sepa que probablemente le va a sacar una risa hoy.",
    buenasNoches: "Buenas noches. Si hoy conseguí escucharte reír aunque fuera una vez, siento que el día tuvo una pequeña victoria.",
    notaImagen: "[PARA TI] foto espontánea riéndose.",
    notaCancion: "[MÚSICA] Vivir Mi Vida — Marc Anthony."
  },

  {
    dia: 342,
    categoria: "Noche de estrellas",
    icono: "⭐",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hoy quiero que miremos el cielo aunque sea desde una ventana. No para pedirle nada, sino para recordar que nuestras preocupaciones son pequeñas y que aun así nuestras historias importan.",
    poema: [
      "Dos personas pueden mirar la misma estrella desde lugares distintos y seguir compartiendo el mismo pensamiento.",
      "A veces la distancia no elimina la cercanía; solo la obliga a encontrar otras formas."
    ],
    detalle: "Busquen una constelación y lean juntos un poco sobre ella. Después inventen una constelación que represente algo de ustedes.",
    buenasNoches: "Buenas noches. Que hoy haya una estrella imaginaria guardando un secreto de los dos. Mañana seguimos.",
    notaImagen: "[PARA TI] cielo estrellado visto desde una ventana.",
    notaCancion: "[MÚSICA] Yellow — Coldplay."
  },

  {
    dia: 343,
    categoria: "Bachata en la sala",
    icono: "🎵",
    tono: "amor",
    color: { principal: "#9e8fc9", suave: "#e2d9f7", oscuro: "#160f26" },
    buenosDias: "Buenos días. Hoy quiero convertir la sala en una pista pequeña. Una bachata, una canción completa y la misión de no separarnos demasiado mientras dure.",
    poema: [
      "La música hace que el cuerpo diga cosas que la cabeza todavía no sabe explicar.",
      "Quizá por eso bailar contigo siempre me parece un poco más íntimo que simplemente escuchar una canción."
    ],
    detalle: "Pongan una bachata lenta y aprendan juntos un paso sencillo. No corrijan demasiado; déjense llevar.",
    buenasNoches: "Buenas noches. Si hoy aprendimos a seguir el mismo ritmo, aunque haya sido torpemente, ya hicimos algo bonito.",
    notaImagen: "[PARA TI] pareja bailando bachata en casa.",
    notaCancion: "[MÚSICA] Darte un Beso — Prince Royce."
  },

  {
    dia: 344,
    categoria: "La pregunta del futuro",
    icono: "🔭",
    tono: "amor",
    color: { principal: "#3f5fd1", suave: "#c9d3fa", oscuro: "#0a1030" },
    buenosDias: "Buenos días. Si dentro de diez años alguien nos preguntara cuál fue una de las cosas más bonitas que hicimos juntos, ¿qué te gustaría poder contarle?",
    poema: [
      "No quiero imaginar solo casas, viajes o fotografías.",
      "Quiero imaginar una colección de momentos que nos hagan decir: tuvimos una vida llena de pequeñas aventuras."
    ],
    detalle: "Cada uno inventa tres recuerdos futuros que le gustaría tener. No se pueden repetir.",
    buenasNoches: "Buenas noches. Hoy hablamos de recuerdos que todavía no existen. Me gusta que podamos imaginarlos sin saber exactamente cómo llegarán.",
    notaImagen: "[PARA TI] dos personas mirando un horizonte.",
    notaCancion: "[MÚSICA] A Thousand Years — Christina Perri."
  },

  {
    dia: 345,
    categoria: "La cena del otro",
    icono: "🍲",
    tono: "amor",
    color: { principal: "#a9713f", suave: "#ecd2ae", oscuro: "#20130a" },
    buenosDias: "Buenos días. Hoy cada uno cocina para el otro, pero hay una regla: quien recibe no puede criticar nada hasta haber probado el último bocado.",
    poema: [
      "Cuidar a alguien también puede verse como preguntar qué le apetece y recordar cómo le gusta.",
      "No hace falta una receta complicada para decir 'pensé en ti mientras preparaba esto'."
    ],
    detalle: "Idea: pasta pomodoro, arroz salteado, tacos caseros o una tortilla. Elige la receta que más se parezca a la persona que vas a alimentar.",
    buenasNoches: "Buenas noches. Hoy alguien cocinó pensando en mí y yo cociné pensando en alguien. Me gusta esa simetría sencilla del cariño.",
    notaImagen: "[PARA TI] dos platos diferentes preparados por cada miembro de la pareja.",
    notaCancion: "[MÚSICA] Volvamos a Ser Novios — Silvestre Dangond."
  },

  {
    dia: 346,
    categoria: "Ven aquí",
    icono: "🔥",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy no voy a esconderlo detrás de una metáfora: me encantas. Me encanta tu forma de moverte, la manera en que te ves cuando estás tranquila y esa sensación de querer acercarme cuando te tengo enfrente.",
    poema: [
      "Hay deseos que no necesitan convertirse en una escena para sentirse intensos.",
      "A veces basta pensar en tu cuerpo cerca del mío, en tu mirada y en ese segundo antes de tocarnos, para que el resto del día cambie de temperatura."
    ],
    detalle: "Mensaje sugerente: si hoy me dices 'ven', probablemente no necesites repetirlo dos veces. Si me dices «ven», quiero que sea para acercarme, besarte y descubrir juntos qué ganas tenemos ese día. Y te confieso algo: Aquel control terminó siendo casi una excusa: tú jugabas, yo me acercaba cada vez más y la partida fue perdiendo importancia hasta quedar completamente olvidada.",
    buenasNoches: "Buenas noches. Me voy a dormir con ganas de tenerte cerca, de esas ganas que no hacen ruido pero se quedan dando vueltas hasta que cierro los ojos.",
    notaImagen: "[PARA TI] silueta de pareja muy cercana, luz tenue, sin desnudez.",
    notaCancion: "[MÚSICA] Propuesta Indecente — Romeo Santos."
  },

  {
    dia: 347,
    categoria: "Caja de recuerdos",
    icono: "📦",
    tono: "filosofica",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy quiero empezar una caja de recuerdos: una entrada, una nota, una fotografía, una pulsera, una servilleta con una fecha, cualquier cosa pequeña que tenga una historia.",
    poema: [
      "Las cosas que guardamos rara vez son valiosas por sí mismas.",
      "Lo que importa es que un día alguien las sostuvo y pensó: esto no quiero olvidarlo."
    ],
    detalle: "Cada uno elige un objeto pequeño que represente un momento de ustedes y escribe detrás por qué lo guardaría.",
    buenasNoches: "Buenas noches. Hoy no acumulamos cosas; acumulamos significado. Y eso me parece mucho más bonito.",
    notaImagen: "[PARA TI] caja de madera con pequeños recuerdos.",
    notaCancion: "[MÚSICA] River Flows in You — Yiruma."
  },

  {
    dia: 348,
    categoria: "La receta secreta",
    icono: "🍓",
    tono: "amor",
    color: { principal: "#d1467f", suave: "#ffc9dd", oscuro: "#26060f" },
    buenosDias: "Buenos días. Hoy quiero inventar una receta que tenga nombre propio. Puede ser un postre, una bebida o una combinación completamente absurda. Lo importante es que solo nosotros sepamos cómo se prepara.",
    poema: [
      "Las parejas terminan creando pequeños idiomas privados: palabras, gestos, bromas y sabores que no significan lo mismo para nadie más.",
      "Me gusta la idea de cocinar uno de esos idiomas juntos."
    ],
    detalle: "Inventen un postre sencillo con tres ingredientes que ambos elijan. Pónganle un nombre que tenga sentido solo para ustedes.",
    buenasNoches: "Buenas noches. Hoy creamos otra pequeña cosa que solo nosotros entendemos. Me encanta esa colección secreta que estamos construyendo.",
    notaImagen: "[PARA TI] postre casero con una nota que diga el nombre inventado.",
    notaCancion: "[MÚSICA] Favorito — Camilo."
  },

  {
    dia: 349,
    categoria: "Una tarde de museo",
    icono: "🖼️",
    tono: "filosofica",
    color: { principal: "#3f8fd1", suave: "#c9e2fa", oscuro: "#081b2b" },
    buenosDias: "Buenos días. Hoy quiero una cita en la que no tengamos que hablar todo el tiempo: caminar entre obras, detenernos frente a una que nos guste y preguntarnos qué ve el otro que nosotros no vemos.",
    poema: [
      "Dos personas pueden mirar el mismo cuadro y vivir historias completamente distintas dentro de él.",
      "Quizá amar también tenga algo de eso: aprender a mirar desde el mundo del otro sin dejar de tener el propio."
    ],
    detalle: "Si no pueden ir a un museo, hagan una visita virtual y elijan cinco obras. Cada uno escoge una favorita sin revelar cuál hasta el final.",
    buenasNoches: "Buenas noches. Hoy no necesitábamos estar de acuerdo en lo que era bonito. Me gustó descubrir qué cosas te detienen cuando miras el mundo.",
    notaImagen: "[PARA TI] pareja frente a una obra de arte.",
    notaCancion: "[MÚSICA] Nuvole Bianche — Ludovico Einaudi."
  },

  {
    dia: 350,
    categoria: "Cincuenta preguntas",
    icono: "💬",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero cincuenta preguntas pequeñas. No para hacer un interrogatorio, sino para descubrir detalles que normalmente se pierden entre las conversaciones de todos los días.",
    poema: [
      "¿Qué olor te recuerda a casa? ¿Qué canción te da vergüenza admitir que te encanta? ¿Qué cosa te gustaría hacer una vez antes de cumplir cierta edad?",
      "Las respuestas no tienen que ser profundas; a veces una tontería revela una parte preciosa de alguien."
    ],
    detalle: "Pueden usar preguntas propias o una lista de preguntas para parejas y responder cinco por día hasta terminar las cincuenta.",
    buenasNoches: "Buenas noches. Después de cincuenta preguntas quizá conozca algunas respuestas nuevas, pero seguro me quedarán otras cincuenta ganas de seguir preguntándote cosas.",
    notaImagen: "[PARA TI] tarjetas de preguntas sobre una mesa.",
    notaCancion: "[MÚSICA] playlist variada de ambos."
  },

  {
    dia: 351,
    categoria: "Una flor por una razón",
    icono: "🌷",
    tono: "amor",
    color: { principal: "#d94fb0", suave: "#ffd6f0", oscuro: "#26071c" },
    buenosDias: "Buenos días. Hoy quiero elegir una flor que represente algo de ti, pero no por su significado típico. Quiero inventarle uno propio basándome en una característica tuya.",
    poema: [
      "Una flor puede significar amor, paciencia o deseo según un libro; pero nosotros podemos decidir que una flor significa 'la forma en que te ríes cuando intentas no hacerlo'.",
      "Los significados más bonitos son los que construyen dos personas."
    ],
    detalle: "Elijan una flor cada uno y creen un significado privado para ella. Guárdenlo como una pequeña contraseña emocional.",
    buenasNoches: "Buenas noches. Desde hoy esa flor tiene otro significado para mí. Ya no será solamente una flor; será una parte de nuestra historia.",
    notaImagen: "[PARA TI] dos flores diferentes con pequeñas notas.",
    notaCancion: "[MÚSICA] Te Mando Flores — Fonseca."
  },

  {
    dia: 352,
    categoria: "Maratón de cortos",
    icono: "🎞️",
    tono: "amor",
    color: { principal: "#c98f9e", suave: "#f7d9e2", oscuro: "#26101a" },
    buenosDias: "Buenos días. Hoy no necesitamos una película de dos horas. Quiero tres cortometrajes de géneros distintos y una conversación después de cada uno.",
    poema: [
      "Una historia de diez minutos puede quedarse contigo más que una de dos horas si encuentra exactamente el lugar donde estabas sensible.",
      "Quiero saber qué historias te encuentran a ti."
    ],
    detalle: "Elijan uno romántico, uno divertido y uno extraño. Después de cada uno, cada persona dice una sola cosa que le gustó.",
    buenasNoches: "Buenas noches. Hoy vimos historias pequeñas y terminamos hablando de nosotros. Ese es exactamente el tipo de plan que me gusta.",
    notaImagen: "[PARA TI] proyector casero con tres títulos escritos en papel.",
    notaCancion: "[MÚSICA] Something — The Beatles."
  },

  {
    dia: 353,
    categoria: "La llamada larga",
    icono: "📞",
    tono: "amor",
    color: { principal: "#6fb1e0", suave: "#d6ecfb", oscuro: "#071522" },
    buenosDias: "Buenos días. Hoy no hace falta tener tema. Quiero una llamada que empiece con '¿qué haces?' y termine mucho después, cuando alguno de los dos se dé cuenta de que ya debería estar durmiendo.",
    poema: [
      "Hay conversaciones que no tienen un punto importante y aun así son importantes.",
      "Porque no estamos buscando información; estamos buscando compañía."
    ],
    detalle: "Regla: no preparar preguntas. Solo llamar y dejar que la conversación se mueva sola.",
    buenasNoches: "Buenas noches. Me gustan esas llamadas en las que al final ninguno recuerda cómo empezó la conversación. Significa que nos quedamos por nosotros, no por el tema.",
    notaImagen: "[PARA TI] pantalla de llamada con dos tazas cerca.",
    notaCancion: "[MÚSICA] pa quererte — Rels B."
  },

  {
    dia: 354,
    categoria: "El regalo invisible",
    icono: "🎁",
    tono: "filosofica",
    color: { principal: "#6b2142", suave: "#e3b8c9", oscuro: "#180509" },
    buenosDias: "Buenos días. Hoy no quiero regalarte algo que puedas guardar en una repisa. Quiero regalarte una promesa de comportamiento: una cosa concreta que voy a intentar hacer mejor por ti.",
    poema: [
      "Los regalos que duran más no siempre vienen envueltos.",
      "A veces son cambios pequeños: escuchar mejor, preguntar antes de asumir, tener paciencia cuando sería más fácil cerrarse."
    ],
    detalle: "Cada uno escribe una conducta que quiere cuidar más en la relación y la convierte en un compromiso pequeño y realista.",
    buenasNoches: "Buenas noches. Hoy el regalo no cabía en una caja. Ojalá se note en la forma en que te trato mañana.",
    notaImagen: "[PARA TI] una cinta alrededor de una nota escrita a mano.",
    notaCancion: "[MÚSICA] Perfect — Ed Sheeran."
  },

  {
    dia: 355,
    categoria: "Noches de deseo",
    icono: "🌶️",
    tono: "hot",
    color: { principal: "#d1163f", suave: "#f7bccb", oscuro: "#1c0409" },
    buenosDias: "Buenos días. Hoy voy a ser un poco menos inocente: me gusta imaginarte cerca cuando el día ya terminó, cuando estás más relajada y no tienes que hacer nada para impresionar a nadie.",
    poema: [
      "Me gusta tu cuerpo, sí, pero todavía más me gusta cómo se siente el deseo cuando está mezclado con confianza.",
      "Esa mezcla de querer acercarme y saber que puedo hacerlo despacio, sin convertir el momento en una carrera, me parece mucho más intensa."
    ],
    detalle: "Mensaje sugerente: una noche con luz baja, música suave, besos largos y la libertad de parar cuando cualquiera quiera. La intimidad también es confianza. También me gusta volver a nuestros recuerdos privados: esas fotos y videos que nos sacan una sonrisa y nos recuerdan nuestra complicidad. No ayuda que además recuerde esto: Todavía me acuerdo de esa mirada tuya que parecía decir más que cualquier mensaje. Yo intentaba seguir con lo mío, pero tú ya me habías desconcentrado.",
    buenasNoches: "Buenas noches. Hoy me voy a dormir con ganas de verte y con esa imaginación peligrosa que aparece cuando uno quiere a alguien y además le atrae muchísimo.",
    notaImagen: "[PARA TI] ambiente íntimo con luz cálida y sombras; sin desnudez.",
    notaCancion: "[MÚSICA] Often — The Weeknd."
  },

  {
    dia: 356,
    categoria: "Álbum de voz",
    icono: "🎙️",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. Hoy quiero guardar tu voz. No una grabación perfecta, sino mensajes cortos: una historia de infancia, una cosa que te haga reír, algo que esperas del futuro.",
    poema: [
      "La voz también es memoria.",
      "Algún día una grabación de treinta segundos puede devolvernos exactamente a esta etapa de la vida, con la forma en que hablábamos y nos reíamos ahora."
    ],
    detalle: "Graben tres audios cada uno y guárdenlos en una carpeta con la fecha. No hace falta publicarlos ni compartirlos con nadie.",
    buenasNoches: "Buenas noches. Hoy guardamos un pedacito de nosotros que no depende de una foto. Me encanta la idea de que el futuro pueda escucharnos como somos ahora.",
    notaImagen: "[PARA TI] icono de nota de voz y una fecha.",
    notaCancion: "[MÚSICA] voz de ustedes como protagonista; música de fondo opcional."
  },

  {
    dia: 357,
    categoria: "Búsqueda del tesoro",
    icono: "🗺️",
    tono: "amor",
    color: { principal: "#7aa85c", suave: "#dcebcf", oscuro: "#14200e" },
    buenosDias: "Buenos días. Hoy quiero esconder tres pistas para que el otro encuentre un pequeño detalle. No tiene que ser un regalo; puede ser una nota, una foto o un mensaje que solo tenga sentido al llegar a la última pista.",
    poema: [
      "Jugar a buscar algo es una forma sencilla de devolverle sorpresa a una relación.",
      "No porque necesitemos grandes misterios, sino porque a veces está bien sentir curiosidad por lo que la otra persona preparó."
    ],
    detalle: "Tres pistas: una visible, una escondida y una que dependa de un recuerdo compartido.",
    buenasNoches: "Buenas noches. Hoy volvimos a jugar. Me gusta que una relación adulta todavía tenga espacio para pequeñas tonterías que nos hacen ilusión.",
    notaImagen: "[PARA TI] tres papelitos con flechas y corazones.",
    notaCancion: "[MÚSICA] una canción alegre que ambos conozcan."
  },

  {
    dia: 358,
    categoria: "La historia detrás",
    icono: "🎼",
    tono: "filosofica",
    color: { principal: "#3a1f5c", suave: "#c9b8e6", oscuro: "#0c0716" },
    buenosDias: "Buenos días. Hoy quiero elegir una canción no por su letra, sino por su historia: quién la escribió, qué estaba pasando alrededor y por qué terminó existiendo.",
    poema: [
      "A veces conocer el origen de una canción cambia la forma en que la escuchamos.",
      "La música deja de ser solo sonido y se convierte en una pequeña ventana hacia la vida de otra persona."
    ],
    detalle: "Elijan una canción del catálogo y busquen la historia de su creación. Después cuenten qué parte de esa historia les llamó más la atención.",
    buenasNoches: "Buenas noches. Hoy una canción tuvo una vida antes de llegar a nuestros oídos. Me gusta pensar que nosotros también estamos escribiendo la historia de las canciones que algún día nos recordarán.",
    notaImagen: "[PARA TI] portada de una canción y una pequeña ficha sobre su historia.",
    notaCancion: "[MÚSICA] investigar contexto de la canción elegida; no copiar letras."
  },

  {
    dia: 359,
    categoria: "Noche de tacos",
    icono: "🌮",
    tono: "amor",
    color: { principal: "#c22b2b", suave: "#f3b3b3", oscuro: "#1a0505" },
    buenosDias: "Buenos días. Hoy quiero una cena donde cada uno arme el taco del otro. La única regla es que tiene que incluir algo que sabes que le gusta y algo que normalmente no elegiría.",
    poema: [
      "Conocer a alguien también es recordar pequeños gustos: cuánto picante tolera, qué textura evita, qué salsa siempre busca primero.",
      "La comida se vuelve otra manera de decir 'te conozco'."
    ],
    detalle: "Monten una mesa de tacos con tortillas, proteína o frijoles, aguacate, cebolla, tomate, queso y dos salsas. Cada uno arma el taco del otro.",
    buenasNoches: "Buenas noches. Hoy te alimenté con una mezcla de cosas que sé que te gustan y una sorpresa que quizá no esperabas. Me gusta aprenderte incluso en la mesa.",
    notaImagen: "[PARA TI] mesa de tacos para dos.",
    notaCancion: "[MÚSICA] Cali Pachanguero — Grupo Niche."
  },

  {
    dia: 360,
    categoria: "Un año en palabras",
    icono: "📅",
    tono: "amor",
    color: { principal: "#d4af37", suave: "#f7e8b0", oscuro: "#241c04" },
    buenosDias: "Buenos días. Estamos llegando al final de este calendario y quiero hacer algo diferente: resumir todo lo que hemos vivido no con fechas, sino con palabras.",
    poema: [
      "Elige diez palabras que describan lo que hemos sido: quizá risa, paciencia, distancia, deseo, hogar, música, aprendizaje, calma, locura, futuro.",
      "No tienen que ser perfectas. Solo tienen que ser nuestras."
    ],
    detalle: "Cada uno escribe diez palabras y luego intentan construir una frase usando todas.",
    buenasNoches: "Buenas noches. Después de tantos días, todavía me parece increíble que diez palabras puedan quedarse cortas para describir todo lo que cabe entre dos personas.",
    notaImagen: "[PARA TI] diez palabras escritas alrededor de una foto de ustedes.",
    notaCancion: "[MÚSICA] All of Me — John Legend."
  },

  {
    dia: 361,
    categoria: "Lo que todavía no sabes",
    icono: "🔒",
    tono: "amor",
    color: { principal: "#4a1830", suave: "#d9a7bd", oscuro: "#120206" },
    buenosDias: "Buenos días. Aunque llevemos muchísimo tiempo conociéndonos, todavía hay cosas que no sabes de mí y probablemente otras que yo todavía no sé de ti.",
    poema: [
      "No quiero que conocernos sea una carrera hacia el final.",
      "Quiero que siempre quede una puerta pequeña sin abrir, no por distancia, sino porque todavía nos quedan años para descubrir qué hay detrás."
    ],
    detalle: "Cada uno comparte tres cosas que nunca haya contado al otro: pueden ser recuerdos, gustos, miedos pequeños o sueños raros.",
    buenasNoches: "Buenas noches. Qué bonito saber que todavía puedo sorprenderte sin dejar de ser la persona que ya conoces.",
    notaImagen: "[PARA TI] una puerta entreabierta con luz al fondo.",
    notaCancion: "[MÚSICA] Eres — Café Tacvba."
  },

  {
    dia: 362,
    categoria: "La promesa pequeña",
    icono: "🤍",
    tono: "amor",
    color: { principal: "#c9a267", suave: "#f2e0bd", oscuro: "#221805" },
    buenosDias: "Buenos días. No quiero terminar este recorrido con una promesa enorme. Quiero una pequeña: seguir prestando atención a ti.",
    poema: [
      "A los cambios de humor, a las cosas que te emocionan, a lo que te preocupa, a la forma en que te gusta que te quieran.",
      "Porque el amor no solo se declara; también se observa, se aprende y se practica."
    ],
    detalle: "Cada uno completa: 'Quiero seguir aprendiendo de ti que…' y guarda la respuesta.",
    buenasNoches: "Buenas noches. Si algo quiero llevarme de todos estos días es esto: seguir mirándote con curiosidad, incluso cuando ya crea conocerte de memoria.",
    notaImagen: "[PARA TI] una nota pequeña doblada y guardada en un libro.",
    notaCancion: "[MÚSICA] At Last — Etta James."
  },

  {
    dia: 363,
    categoria: "La última cita del calendario",
    icono: "🌹",
    tono: "amor",
    color: { principal: "#d81e3e", suave: "#ffc2ce", oscuro: "#2b0508" },
    buenosDias: "Buenos días. Hoy quiero que la cita no dependa de nada sofisticado. Tú eliges la comida, yo elijo la música y entre los dos decidimos qué historia queremos ver o qué juego queremos jugar.",
    poema: [
      "Después de tantos días, la idea que más me gusta sigue siendo la misma: compartir tiempo contigo.",
      "Cambian las recetas, las canciones y los planes. La parte importante sigue sentándose enfrente de mí."
    ],
    detalle: "Hagan una cita completamente diseñada por el otro. Quien recibe no puede pedir cambios hasta que termine la noche.",
    buenasNoches: "Buenas noches. Si mañana todo volviera a empezar, todavía elegiría otra noche contigo. Supongo que eso es lo que intenté decir durante todo este calendario.",
    notaImagen: "[PARA TI] mesa para dos con una rosa.",
    notaCancion: "[MÚSICA] la canción favorita de ella, elegida por ella."
  },

  {
    dia: 364,
    categoria: "Un día antes",
    icono: "🌙",
    tono: "hot",
    color: { principal: "#a10e35", suave: "#f0aabd", oscuro: "#140208" },
    buenosDias: "Buenos días. Falta un solo día para cerrar este primer año de mensajes, y todavía tengo ganas de decirte algo que no cabe bien en una despedida: me sigues gustando. Muchísimo.",
    poema: [
      "Me gusta tu forma de ser, tu voz, tu risa y sí, también me encanta tu cuerpo y la manera en que me distraes cuando estás cerca.",
      "Después de tantos días, el deseo no desapareció entre las costumbres; aprendió a convivir con ellas y a hacerse más tranquilo, más seguro, más nuestro."
    ],
    detalle: "Mensaje sugerente: mañana será el cierre del calendario, pero no pienso dejar que eso sea el cierre de las ganas de seguir conquistándote. Después de todo este recorrido, todavía me dan ganas de sorprenderte, provocarte una sonrisa y hacer que vuelvas a sentir mariposas… y algo más. Y por si fuera poco, Nuestras fotos y videos tienen ese peligro bonito: me hacen recordar no solo cómo nos veíamos, sino las ganas y la complicidad que había en cada instante.",
    buenasNoches: "Buenas noches. Mañana termina una lista de días, no las ganas de buscarte, abrazarte, besarte y seguir descubriendo todo lo que todavía me atrae de ti.",
    notaImagen: "[PARA TI] luz nocturna, dos copas o dos vasos, ambiente íntimo y elegante.",
    notaCancion: "[MÚSICA] Propuesta Indecente — Romeo Santos."
  },

  {
    dia: 365,
    categoria: "No es el final",
    icono: "❤️",
    tono: "amor",
    color: { principal: "#ff5d8f", suave: "#ffd7e6", oscuro: "#2a0f1c" },
    buenosDias: "Buenos días. Hoy es el día 365. Un año entero de pequeñas ideas, canciones, poemas, recomendaciones, juegos, recetas, noches y maneras distintas de decirte una cosa bastante sencilla: te amo.",
    poema: [
      "Empezamos con una pantalla y una intención. Después llegaron las canciones, las flores, las películas, las preguntas, las comidas, los planes y todas esas pequeñas escenas que imaginamos juntos.",
      "Si algo aprendí escribiéndote durante un año es que el amor no necesita decir exactamente lo mismo todos los días; necesita encontrar nuevas formas de sentirse verdadero.",
      "Así que no quiero cerrar esto con una despedida. Quiero dejar una puerta abierta: mañana no habrá una tarjeta nueva esperando, pero sí habrá otra mañana para seguir eligiéndote."
    ],
    detalle: "Cierre: guarden juntos la canción que más represente este año, una foto favorita y una frase que quieran llevar al siguiente capítulo.",
    buenasNoches: "Buenas noches, mi amor. Hoy sí cierro el calendario. Pero no cierro la historia, ni las canciones, ni las conversaciones, ni las ganas de verte, ni esa costumbre que empezó hace 365 días y que espero que siga mucho después de que esta pantalla deje de contar los días.",
    notaImagen: "[PARA TI] la foto favorita de ustedes dos, con una pequeña fecha o nota escrita a mano.",
    notaCancion: "[PARA TI] canción final elegida por ustedes dos; que sea la que represente este año, no la que yo elija por ustedes."
  }
];

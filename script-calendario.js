/* =======================================================================
   SCRIPT-CALENDARIO.JS — el corazón (nunca mejor dicho) del calendario.
   No necesitas editar este archivo para cambiar contenido: eso se
   hace en contenido-calendario.js.
   ======================================================================= */

(function () {
  "use strict";

  const CLAVE_PROGRESO = "sorpresa_calendario_progreso_v3";
  /* -----------------------------------------------------------------
     SINCRONIZACIÓN COMPARTIDA — conserva el respaldo local.
     ----------------------------------------------------------------- */
  const SUPABASE_URL = "https://pvwxkobyyzgjqjcphwoi.supabase.co";
  const SUPABASE_KEY = "sb_publishable_iQLPANIsNe57UnOmFg1SVQ_4vjpD92_";
  const SPACE_SLUG = "valentina-400-dias";
  let cloudClient = null;
  let cloudProgressId = null;
  let cloudQueue = Promise.resolve();
  let supabaseClientPromise = null;
  let inicioCalendarioListo = false;

  async function obtenerClienteSupabase() {
    if (!supabaseClientPromise) {
      supabaseClientPromise = import("https://esm.sh/@supabase/supabase-js@2")
        .then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        }));
    }
    return supabaseClientPromise;
  }

  /* ACTIVIDADES PERSONALIZADAS */
  const ACTIVITY_SPACE_ID = "3d2aeb8b-c741-4dc6-9a4f-8cb71900c226";
  let activityClient = null;
  let activitiesByDay = new Map();
  let musicQuestionsByDay = new Map();
  let bookLinksByDay = new Map();

  let hotByDay = new Map();
  async function cargarSorpresasHot() {
    try { const {data,error}=await activityClient.functions.invoke("hot-video-access",{body:{action:"list"}});if(error)throw error;hotByDay=new Map((data?.items||[]).map(item=>[Number(item.day_number),item])); }
    catch(error){console.warn("No se pudieron cargar las sorpresas HOT:",error)}
  }
  function agregarBotonHot(dia,contenedor){
    const item=hotByDay.get(Number(dia));if(!item)return;
    const link=document.createElement("a");link.className="actividad-dia actividad-hot";
    link.href="arma-recuerdo.html?hot="+encodeURIComponent(item.id)+"&dia="+encodeURIComponent(item.day_number);
    const title=document.createElement("strong");title.textContent=item.already_viewed?"✦ Sorpresa HOT abierta":"✦ "+(item.title||"Una sorpresa para ti");
    const desc=document.createElement("span");desc.textContent=item.already_viewed?"Esta sorpresa ya fue descubierta.":(item.caption||"Reconstruye la imagen para descubrir lo que preparé.");
    link.append(title,desc);aplicarAmbienteBoton(link,([...CALENDARIO,...(typeof DIAS_EXTRA!=="undefined"?DIAS_EXTRA:[])]).find(d=>Number(d.dia)===Number(item.day_number)),"hot");contenedor.append(link);
  }

  async function cargarActividadesPersonalizadas() {
    try {
      activityClient = await obtenerClienteSupabase();
      const { data: { session } } = await activityClient.auth.getSession();
      if (!session) return;
      await cargarSorpresasHot();
      const { data: activities, error } = await activityClient.from("calendar_activities")
        .select("id,day_number,activity_type,title,description,puzzle_size,enabled")
        .eq("space_id", ACTIVITY_SPACE_ID).eq("enabled", true);
      if (error) throw error;
      activitiesByDay = new Map();(activities||[]).forEach(item=>{const day=Number(item.day_number);if(!activitiesByDay.has(day))activitiesByDay.set(day,[]);activitiesByDay.get(day).push(item)});
      const { data: dayQuestions, error: questionError } = await activityClient.from("music_game_questions").select("day_number,prompt").eq("space_id",ACTIVITY_SPACE_ID).eq("enabled",true).not("day_number","is",null);
      if(questionError)throw questionError;
      musicQuestionsByDay=new Map();(dayQuestions||[]).forEach(item=>{const day=Number(item.day_number);if(!musicQuestionsByDay.has(day))musicQuestionsByDay.set(day,[]);musicQuestionsByDay.get(day).push(item)});
      const { data: overrides, error: overrideError } = await activityClient.from("calendar_day_overrides")
        .select("day_number,content").eq("space_id", ACTIVITY_SPACE_ID);
      if (overrideError) throw overrideError;
      const allDays = [...CALENDARIO, ...(typeof DIAS_EXTRA !== "undefined" ? DIAS_EXTRA : [])];
      bookLinksByDay = new Map();
      (overrides || []).forEach(row => {
        const day = allDays.find(item => Number(item.dia) === Number(row.day_number));
        if (!day || !row.content || typeof row.content !== "object") return;
        const c = row.content;
        if (typeof c.bookId === "string" && c.bookId.trim()) bookLinksByDay.set(Number(row.day_number), { id: c.bookId.trim(), title: typeof c.bookTitle === "string" ? c.bookTitle : "Abrir libro" });
        ["categoria", "icono", "buenosDias", "detalle", "buenasNoches", "cancionUrl"].forEach(key => {
          if (typeof c[key] === "string" && c[key].trim()) day[key] = c[key].trim();
        });
        if (["amor", "filosofica", "hot"].includes(c.tono)) day.tono = c.tono;
        if (Array.isArray(c.poema) && c.poema.length && c.poema.every(p => typeof p === "string")) day.poema = c.poema;
        if (c.color && ["principal", "suave", "oscuro"].every(k => /^#[0-9a-f]{6}$/i.test(c.color[k] || ""))) day.color = c.color;
      });
      if (diaAbierto) {
        card.style.setProperty("--card-principal", diaAbierto.color.principal);
        card.style.setProperty("--card-suave", diaAbierto.color.suave);
        card.style.setProperty("--card-oscuro", diaAbierto.color.oscuro);
        elIcono.textContent = diaAbierto.icono;
        elChip.textContent = "Día " + diaAbierto.dia + " · " + diaAbierto.categoria;
        renderPaso();
      }
      const adminLink = document.getElementById("activityAdminLink");
      if (adminLink) {
        const { data: member } = await activityClient.from("space_members").select("role")
          .eq("space_id", ACTIVITY_SPACE_ID).eq("user_id", session.user.id).maybeSingle();
        if (member?.role === "owner") adminLink.hidden = false;
      }
    } catch (error) { console.warn("No se pudieron cargar las actividades personalizadas:", error); }
  }
  function agregarBotonActividad(dia, contenedor) {
    const items=activitiesByDay.get(Number(dia))||[];
    items.filter(activity=>activity.activity_type==="puzzle").forEach(activity=>{
      const button=document.createElement("a");button.className="actividad-dia actividad-puzzle";
      button.href="arma-recuerdo.html?actividad="+encodeURIComponent(activity.id)+"&dia="+encodeURIComponent(activity.day_number);
      const title=document.createElement("strong");title.textContent="✧ "+(activity.title||"Arma nuestro recuerdo");
      const description=document.createElement("span");description.textContent=activity.description||"He preparado un recuerdo para que lo reconstruyas pieza por pieza.";
      button.append(title,description);aplicarAmbienteBoton(button,([...CALENDARIO,...(typeof DIAS_EXTRA!=="undefined"?DIAS_EXTRA:[])]).find(d=>Number(d.dia)===Number(activity.day_number)),"puzzle");contenedor.appendChild(button);
    });
  }
  function aplicarAmbienteBoton(button, dia, kind) {
    const tone = dia?.tono || "";
    const palettes = {
      hot: ["#ff5b67", "#3a1018", "#ffb0b7"],
      amor: ["#e9a0c5", "#32182b", "#ffd2e8"],
      filosofica: ["#b9a2f3", "#211936", "#e1d5ff"]
    };
    const palette = palettes[kind === "hot" ? "hot" : tone] || [
      dia?.color?.principal || "#c9a7df",
      dia?.color?.oscuro || "#1a1024",
      dia?.color?.suave || "#f1e4fa"
    ];
    button.style.borderColor = palette[0] + "99";
    button.style.background = "linear-gradient(120deg," + palette[1] + ",#171321)";
    button.style.setProperty("--actividad-acento", palette[2]);
  }
  function agregarBotonLibro(dia, contenedor) {
    const book = bookLinksByDay.get(Number(dia));
    if (!book) return;
    const link = document.createElement("a");
    link.className = "actividad-dia actividad-libro";
    link.href = "biblioteca/index.html?book=" + encodeURIComponent(book.id);
    const title = document.createElement("strong");
    title.textContent = "📖 " + (book.title || "Abrir libro");
    const desc = document.createElement("span");
    desc.textContent = "Continuar leyendo directamente en la Biblioteca.";
    link.append(title, desc);
    const day = [...CALENDARIO, ...(typeof DIAS_EXTRA !== "undefined" ? DIAS_EXTRA : [])].find(item => Number(item.dia) === Number(dia));
    aplicarAmbienteBoton(link, day, "book");
    contenedor.append(link);
  }
  function agregarBotonQueSuena(dia,contenedor){
    const items=musicQuestionsByDay.get(Number(dia))||[];if(!items.length)return;
    const link=document.createElement("a");link.className="actividad-dia actividad-musica";link.href="que-suena.html?dia="+encodeURIComponent(dia);
    const title=document.createElement("strong");title.textContent="♫ Qué Suena · "+items.length+" pregunta"+(items.length===1?"":"s");
    const desc=document.createElement("span");desc.textContent="Un reto musical preparado para este día.";
    link.append(title,desc);aplicarAmbienteBoton(link,([...CALENDARIO,...(typeof DIAS_EXTRA!=="undefined"?DIAS_EXTRA:[])]).find(d=>Number(d.dia)===Number(dia)),"music");contenedor.append(link);
  }

  const hotStyle=document.createElement('style');hotStyle.textContent='.actividad-musica strong,.actividad-libro strong,.actividad-puzzle strong{color:var(--actividad-acento,#e1d5ff)!important}.actividad-hot{border-color:#ff5b6799;background:linear-gradient(120deg,#3a1018,#1b1018)}.actividad-hot strong{color:#ffb0b7!important}';document.head.append(hotStyle);
  function unirDias(...listas) {
    return [...new Set(listas.flat().map(Number).filter(n =>
      Number.isInteger(n) && n >= 1 && n <= TOTAL_DIAS
    ))].sort((a, b) => a - b);
  }

  async function escribirProgresoCloud(dias, reemplazar = false) {
    if (!cloudClient || !cloudProgressId) return;
    cloudQueue = cloudQueue.then(async () => {
      const { data: remoto, error: lecturaError } = await cloudClient
        .from("calendar_progress").select("completed_days")
        .eq("id", cloudProgressId).single();
      if (lecturaError) throw lecturaError;
      const diasRemotos = unirDias(remoto.completed_days || []);
      const finales = reemplazar ? unirDias(dias) : unirDias(diasRemotos, dias);
      const diasLocales = leerProgreso().completados;
      const cambioLocal = JSON.stringify(diasLocales) !== JSON.stringify(finales);
      if (cambioLocal) {
        localStorage.setItem(CLAVE_PROGRESO, JSON.stringify({ completados: finales }));
        if (inicioCalendarioListo) renderGrid();
      }
      if (!reemplazar && JSON.stringify(diasRemotos) === JSON.stringify(finales)) return;
      const { error } = await cloudClient.from("calendar_progress")
        .update({ completed_days: finales, updated_at: new Date().toISOString() })
        .eq("id", cloudProgressId);
      if (error) throw error;
    }).catch(error => {
      console.warn("No se pudo sincronizar el progreso; se conserva el respaldo local:", error);
    });
    return cloudQueue;
  }

  async function iniciarSincronizacionCloud() {
    try {
      cloudClient = await obtenerClienteSupabase();
      const { data: sesionData, error: sesionError } = await cloudClient.auth.getSession();
      if (sesionError) throw sesionError;
      if (!sesionData.session) { cloudClient = null; return; }
      const { data: espacio, error: espacioError } = await cloudClient
        .from("spaces").select("id").eq("slug", SPACE_SLUG).single();
      if (espacioError) throw espacioError;
      const { data: fila, error: filaError } = await cloudClient
        .from("calendar_progress").select("id,completed_days")
        .eq("space_id", espacio.id).maybeSingle();
      if (filaError) throw filaError;
      if (!fila) throw new Error("No existe el registro compartido del progreso.");
      cloudProgressId = fila.id;
      const combinados = unirDias(leerProgreso().completados, fila.completed_days || []);
      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify({ completados: combinados }));
      await escribirProgresoCloud(combinados);
    } catch (error) {
      console.warn("Sincronización en la nube no disponible; se mantiene el progreso local:", error);
      cloudClient = null;
    }
  }


  /* -----------------------------------------------------------------
     0) VERIFICACIÓN DE SEGURIDAD
     -----------------------------------------------------------------
     Si contenido-calendario.js no se cargó bien (por ejemplo, un
     copiar/pegar incompleto, o el archivo no está en la misma
     carpeta), en vez de quedar la página en blanco, mostramos un
     aviso claro para saber qué revisar.
     ----------------------------------------------------------------- */
  if (typeof CALENDARIO === "undefined" || !Array.isArray(CALENDARIO) || CALENDARIO.length === 0) {
    mostrarErrorCarga(
      "No se pudo leer el contenido del calendario.",
      "Revisa que el archivo <code>contenido-calendario.js</code> esté en la misma carpeta que <code>calendario.html</code>, que no lo hayas renombrado, y que se haya copiado completo (el contenido base y el archivo de expansión estén cargados completos)."
    );
    return;
  }

  const numeros = CALENDARIO.map((d) => d && d.dia);
  const repetidos = numeros.filter((n, i) => numeros.indexOf(n) !== i);
  const diasInvalidos = CALENDARIO
    .map((d, i) => {
      const valido = d &&
        Number.isInteger(d.dia) &&
        d.dia >= 1 &&
        d.dia <= CALENDARIO.length &&
        typeof d.categoria === "string" &&
        typeof d.icono === "string" &&
        typeof d.tono === "string" &&
        d.color &&
        typeof d.buenosDias === "string" &&
        Array.isArray(d.poema) &&
        d.poema.length > 0 &&
        typeof d.buenasNoches === "string";
      return valido ? null : i + 1;
    })
    .filter((v) => v !== null);

  if (diasInvalidos.length > 0 || repetidos.length > 0 || numeros.length !== new Set(numeros).size) {
    mostrarErrorCarga(
      "El contenido del calendario necesita revisión.",
      "Días con estructura incompleta: " + (diasInvalidos.length ? diasInvalidos.join(", ") : "ninguno") +
      ". Días repetidos: " + (repetidos.length ? [...new Set(repetidos)].join(", ") : "ninguno") +
      ". El calendario debe contener una secuencia única de 1 a " + CALENDARIO.length + "."
    );
    return;
  }

  function mostrarErrorCarga(titulo, detalle) {
    const grid = document.getElementById("diasGrid");
    if (!grid) return;
    grid.style.display = "block";
    grid.innerHTML =
      '<div style="max-width:420px;margin:0 auto;padding:1.2rem 1.4rem;border-radius:14px;' +
      'background:rgba(255,80,80,.08);border:1px solid rgba(255,120,120,.35);color:#ffdede;' +
      'font-family:sans-serif;font-size:.92rem;line-height:1.5;text-align:left;">' +
      "<strong>⚠️ " + titulo + "</strong><br><br>" + detalle + "</div>";
  }

  const TOTAL_DIAS = CALENDARIO.length;

  /* -----------------------------------------------------------------
     1) PROGRESO (guardado en el navegador de quien lo abre)
     ----------------------------------------------------------------- */
  function leerProgreso() {
    try {
      const raw = localStorage.getItem(CLAVE_PROGRESO);
      if (!raw) return { completados: [] };
      const data = JSON.parse(raw);
      if (!Array.isArray(data.completados)) return { completados: [] };
      const completados = [...new Set(data.completados.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= TOTAL_DIAS))].sort((a,b)=>a-b);
      return { completados };
    } catch (e) {
      console.warn("No se pudo leer el progreso; se inicia una lista vacía:", e);
      return { completados: [] };
    }
  }

  function guardarProgreso(progreso, reemplazarCloud = false) {
    try {
      const limpio = { completados: [...new Set(progreso.completados.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= TOTAL_DIAS))].sort((a,b)=>a-b) };
      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(limpio));
      const verificado = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || "null");
      const guardado = !!verificado && JSON.stringify(verificado.completados) === JSON.stringify(limpio.completados);
      if (guardado && cloudClient && cloudProgressId) escribirProgresoCloud(limpio.completados, reemplazarCloud);
      return guardado;
    } catch (e) {
      console.error("No se pudo guardar el progreso:", e);
      return false;
    }
  }

  function completarDiaActual() {
    if (!diaAbierto) return false;
    const progreso = leerProgreso();
    if (progreso.completados.includes(diaAbierto.dia)) return true;
    const siguiente = primerDiaPendiente(progreso);
    if (diaAbierto.dia !== siguiente) return false;
    progreso.completados.push(diaAbierto.dia);
    if (!guardarProgreso(progreso)) {
      mostrarAvisoProgreso("No se pudo guardar el avance en este navegador. Revisa que el almacenamiento del sitio esté permitido e inténtalo otra vez.");
      return false;
    }
    renderGrid();
    return true;
  }

  function mostrarAvisoProgreso(mensaje) {
    textoProgreso.textContent = mensaje;
    textoProgreso.setAttribute("role", "status");
  }

  // El calendario avanza por orden, no por fecha del teléfono:
  // completar el día actual abre únicamente el siguiente.
  function primerDiaPendiente(progreso) {
    const completados = new Set(
      progreso && Array.isArray(progreso.completados) ? progreso.completados.map(Number) : []
    );
    let siguiente = 1;
    while (siguiente <= TOTAL_DIAS && completados.has(siguiente)) siguiente++;
    return Math.min(siguiente, TOTAL_DIAS);
  }

  function diaActualDesbloqueado(progreso) {
    return Math.max(1, primerDiaPendiente(progreso));
  }

  /* -----------------------------------------------------------------
     2) RENDER DE LA CUADRÍCULA
     ----------------------------------------------------------------- */
  const grid = document.getElementById("diasGrid");
  if (grid) grid.addEventListener("click", (event) => {
    const node = event.target.closest(".dia-nodo");
    if (!node || !grid.contains(node) || node.disabled) return;
    const dayNumber = Number(node.dataset.day);
    if (Number.isInteger(dayNumber)) abrirDia(dayNumber, node);
  });
  const textoProgreso = document.getElementById("textoProgreso");
  const barraRelleno = document.getElementById("barraRelleno");

  function renderGrid() {
    const progreso = leerProgreso();
    const actual = diaActualDesbloqueado(progreso);
    const completos = progreso.completados.length;

    textoProgreso.textContent =
      completos >= TOTAL_DIAS
        ? "¡Completaste los " + TOTAL_DIAS + " días! 🎉"
        : "Día " + actual + " desbloqueado · " + completos + " de " + TOTAL_DIAS + " completados";
    barraRelleno.style.width = Math.round((completos / TOTAL_DIAS) * 100) + "%";

    const completadosSet = new Set(progreso.completados);
    const fragment = document.createDocumentFragment();
    CALENDARIO.forEach((dia) => {
      const completado = completadosSet.has(dia.dia);
      const esActual = !completado && dia.dia === actual;
      // Los días pasados siguen disponibles; los futuros esperan su fecha.
      const bloqueado = dia.dia > actual;

      const nodo = document.createElement("button");
      nodo.type = "button";
      nodo.className =
        "dia-nodo " +
        (completado ? "esta-completado" : esActual ? "esta-actual" : "esta-bloqueado");
      nodo.disabled = bloqueado;
      nodo.dataset.day = String(dia.dia);
      nodo.setAttribute("aria-label", "Día " + dia.dia);

      if (completado || esActual) {
        nodo.style.setProperty("--item-color", dia.color.principal);
        nodo.style.setProperty("--item-suave", dia.color.suave);
        nodo.style.setProperty("--item-oscuro", dia.color.oscuro);
      }

      const icono = completado || esActual ? dia.icono : "🔒";
      nodo.innerHTML =
        '<span class="dia-nodo__icono">' + icono + "</span>" +
        '<span class="dia-nodo__numero">Día ' + dia.dia + "</span>" +
        (completado ? '<span class="dia-nodo__check">✓</span>' : "");

      fragment.appendChild(nodo);
    });
    grid.replaceChildren(fragment);
  }

  /* -----------------------------------------------------------------
     3) MODAL DEL DÍA — con pasos (buenos días → mensaje → buenas noches)
     ----------------------------------------------------------------- */
  const overlay = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");
  const elIcono = document.getElementById("modalIcon");
  const elChip = document.getElementById("modalChip");
  const elTitulo = document.getElementById("modalTitle");
  const elPasos = document.getElementById("modalSteps");
  const elContenido = document.getElementById("pasoContenido");
  const btnAnterior = document.getElementById("btnAnterior");
  const btnSiguiente = document.getElementById("btnSiguiente");

  let diaAbierto = null;
  let pasoActual = 0;
  const TOTAL_PASOS = 4;

  function abrirDia(numeroDia, origenEl) {
    diaAbierto = CALENDARIO.find((d) => d.dia === numeroDia);
    if (!diaAbierto) return;
    pasoActual = 0;

    if (origenEl && window.SorpresaComun) {
      window.SorpresaComun.estallarParticulas(origenEl, {
        simbolos: [diaAbierto.icono, "✨"],
        cantidad: 10,
      });
    }

    if (window.SorpresaReproductor) {
      if (typeof window.SorpresaReproductor.reproducirDia === "function") {
        window.SorpresaReproductor.reproducirDia(diaAbierto);
      } else {
        window.SorpresaReproductor.reproducirCategoria(diaAbierto.tono || "amor");
      }
    }

    card.style.setProperty("--card-principal", diaAbierto.color.principal);
    card.style.setProperty("--card-suave", diaAbierto.color.suave);
    card.style.setProperty("--card-oscuro", diaAbierto.color.oscuro);

    elIcono.textContent = diaAbierto.icono;
    elChip.textContent = "Día " + diaAbierto.dia + " · " + diaAbierto.categoria;

    renderPasos();
    renderPaso();

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function renderPasos() {
    elPasos.innerHTML = "";
    for (let i = 0; i < TOTAL_PASOS; i++) {
      const dot = document.createElement("span");
      dot.className = "modal-steps__dot" + (i === pasoActual ? " is-active" : "");
      elPasos.appendChild(dot);
    }
  }

  const FASES_LUNA = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘", "🌙", "🌛", "🌜"];

  function renderPaso() {
    renderPasos();
    const d = diaAbierto;
    const elDecoracion = document.getElementById("pasoDecoracion");

    overlay.classList.remove("modo-manana", "modo-noche");

    if (pasoActual === 0) {
      elTitulo.textContent = "Buenos días";
      elContenido.replaceChildren();
      const morningText = document.createElement("p");
      morningText.textContent = d.buenosDias;
      elContenido.appendChild(morningText);
      overlay.classList.add("modo-manana");
      elDecoracion.textContent = "☀️";
    } else if (pasoActual === 1) {
      elTitulo.textContent = "Para hoy";
      elContenido.replaceChildren();
      (Array.isArray(d.poema) ? d.poema : []).forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        elContenido.appendChild(paragraph);
      });
      if (d.imagen) {
        const image = document.createElement("img");
        image.className = "modal-imagen";
        image.src = d.imagen;
        image.alt = "";
        image.loading = "lazy";
        elContenido.appendChild(image);
      }
      if (d.detalle) {
        const detail = document.createElement("p");
        detail.className = "modal-detalle";
        detail.textContent = d.detalle;
        elContenido.appendChild(detail);
      }
      if (typeof d.cancionUrl === "string" && /^https:\/\//i.test(d.cancionUrl)) {
        const song = document.createElement("a");
        song.className = "modal-cancion";
        song.href = d.cancionUrl;
        song.target = "_blank";
        song.rel = "noopener noreferrer";
        song.textContent = "🎵 Canción de hoy";
        elContenido.appendChild(song);
      }
      agregarBotonActividad(d.dia, elContenido);agregarBotonHot(d.dia, elContenido);agregarBotonQueSuena(d.dia, elContenido);agregarBotonLibro(d.dia, elContenido);
      elDecoracion.textContent = "";
    } else if (pasoActual === 2) {
      const palabra = PALABRAS_DIA[d.dia - 1];
      elTitulo.textContent = "Palabra del día";
      elContenido.innerHTML =
        '<article class="modal-palabra">' +
          '<span class="modal-palabra__eyebrow">UNA PALABRA PARA GUARDAR</span>' +
          '<h3 class="modal-palabra__termino">' + palabra.palabra + '</h3>' +
          '<p class="modal-palabra__significado">' + palabra.significado + '</p>' +
        '</article>';
      elDecoracion.textContent = "✧";
    } else {
      elTitulo.textContent = "Buenas noches";
      elContenido.replaceChildren();
      const nightText = document.createElement("p");
      nightText.textContent = d.buenasNoches;
      elContenido.appendChild(nightText);
      overlay.classList.add("modo-noche");
      // una fase de luna distinta cada vez que se abre este paso, sin
      // que tenga que coincidir con la luna real de hoy
      elDecoracion.textContent = FASES_LUNA[Math.floor(Math.random() * FASES_LUNA.length)];
    }

    btnAnterior.style.visibility = pasoActual === 0 ? "hidden" : "visible";

    const progreso = leerProgreso();
    const yaCompletado = progreso.completados.includes(d.dia);

    if (pasoActual === TOTAL_PASOS - 1) {
      btnSiguiente.textContent = yaCompletado ? "Cerrar" : "Cerrar día ✓";
    } else {
      btnSiguiente.textContent = "Siguiente →";
    }
  }

  function siguientePaso() {
    if (pasoActual < TOTAL_PASOS - 1) {
      pasoActual++;
      renderPaso();
      return;
    }
    // último paso: marcar como completado (si no lo estaba) y cerrar
    const progreso = leerProgreso();
    completarDiaActual();
    cerrarModal();
  }

  function anteriorPaso() {
    if (pasoActual > 0) {
      pasoActual--;
      renderPaso();
    }
  }

  function cerrarModal() {
    // Si ya llegó a la última pantalla, cerrar con la X también cuenta
    // como terminar el día. Evita que el progreso dependa de un único botón.
    if (diaAbierto && pasoActual === TOTAL_PASOS - 1) {
      completarDiaActual();
    }
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  btnSiguiente.addEventListener("click", siguientePaso);
  btnAnterior.addEventListener("click", anteriorPaso);
  document.getElementById("modalClose").addEventListener("click", cerrarModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) cerrarModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarModal(); });

  /* -----------------------------------------------------------------
     4) REINICIAR PROGRESO (para pruebas, o si ella quiere volver a empezar)
     ----------------------------------------------------------------- */
  document.getElementById("reiniciarLink").addEventListener("click", () => {
    const confirmado = window.confirm(
      "¿Quieres volver al Día 1? Se borrará únicamente el avance de este navegador; el contenido de los 600 días no se elimina."
    );
    if (!confirmado) return;
    if (!guardarProgreso({ completados: [] }, true)) {
      mostrarAvisoProgreso("No se pudo reiniciar: el navegador no permitió guardar el cambio.");
      return;
    }
    diaAbierto = null;
    pasoActual = 0;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    renderGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* -----------------------------------------------------------------
     5) ACCESIBILIDAD Y CIERRE DEL MODAL
     ----------------------------------------------------------------- */
  overlay.addEventListener("transitionend", () => {
    if (overlay.classList.contains("is-open")) {
      btnSiguiente.focus({ preventScroll: true });
    }
  });

  /* -----------------------------------------------------------------
     6) INICIO
     ----------------------------------------------------------------- */
  // Primero dibujamos los 600 días con el progreso local: la cuadrícula
  // no debe esperar a que Supabase cargue o responda.
  inicioCalendarioListo = true;
  renderGrid();

  // La sincronización se ejecuta en segundo plano y solo actualiza la
  // cuadrícula si encuentra cambios en el progreso compartido.
  iniciarSincronizacionCloud();
  cargarActividadesPersonalizadas();
})();

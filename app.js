/* =========================================================
   DATOS INICIALES (BASADOS EN TUS 3 WIREFRAMES)
   ========================================================= */
const DEFAULT_DATA = {
  citas: [
    {
      id: 1,
      fechaTexto: "10/12/2026 - 10:40 am",
      especialidad: "Cardiología · Dr. Mendoza",
      sede: "Miraflores",
      estado: "Pendiente"
    },
    {
      id: 2,
      fechaTexto: "04/12/2026 - 9:10 am",
      especialidad: "Medicina General · Dra. Paredes",
      sede: "San Isidro",
      estado: "Atendida"
    },
    {
      id: 3,
      fechaTexto: "07/12/2026 - 9:30 am",
      especialidad: "Laboratorio Clínico · Toma de muestra",
      sede: "Barranco",
      estado: "Atendida"
    }
  ],
  historialClinico: [
    {
      id: "HC-01",
      anio: "2026",
      fecha: "07 Dic 2026",
      especialidad: "Medicina General · Sede Miraflores",
      doctor: "Dra. Valeria Paredes",
      diagnostico: "Control preventivo anual. Signos vitales estables y perfil lipídico dentro de rango."
    },
    {
      id: "HC-02",
      anio: "2026",
      fecha: "18 Nov 2026",
      especialidad: "Cardiología · Sede San Isidro",
      doctor: "Dr. Carlos Mendoza",
      diagnostico: "Electrocardiograma normal. Se recomienda actividad física moderada y control en 6 meses."
    },
    {
      id: "HC-03",
      anio: "2026",
      fecha: "02 Oct 2026",
      especialidad: "Odontología · Sede Barranco",
      doctor: "Dr. Luis Torres",
      diagnostico: "Profilaxis dental completa sin presencia de caries activas."
    }
  ],
  serviciosSedes: {
    Miraflores: [
      { id: "s1", nombre: "Consulta General", precio: 80, activo: true },
      { id: "s2", nombre: "Cardiología", precio: 120, activo: true },
      { id: "s3", nombre: "Laboratorio Clínico", precio: 65, activo: true }
    ],
    Barranco: [
      { id: "s4", nombre: "Pediatría", precio: 90, activo: true },
      { id: "s5", nombre: "Dermatología", precio: 110, activo: true },
      { id: "s6", nombre: "Ecografía Doppler", precio: 140, activo: false }
    ],
    "San Isidro": [
      { id: "s7", nombre: "Odontología", precio: 100, activo: true },
      { id: "s8", nombre: "Oftalmología", precio: 110, activo: true },
      { id: "s9", nombre: "Chequeo Preventivo", precio: 180, activo: true }
    ]
  },
  semanas: [
    {
      rango: "03 Dic 2026 - 10 Dic 2026",
      dias: [
        { dia: "Lun", atendida: 30, reprogramada: 10, pendiente: 10, cancelada: 5 },
        { dia: "Mar", atendida: 45, reprogramada: 15, pendiente: 10, cancelada: 5 },
        { dia: "Mié", atendida: 25, reprogramada: 10, pendiente: 15, cancelada: 0 },
        { dia: "Jue", atendida: 40, reprogramada: 10, pendiente: 20, cancelada: 10 },
        { dia: "Vie", atendida: 50, reprogramada: 5, pendiente: 15, cancelada: 5 },
        { dia: "Sáb", atendida: 20, reprogramada: 5, pendiente: 10, cancelada: 0 },
        { dia: "Dom", atendida: 10, reprogramada: 0, pendiente: 5, cancelada: 0 }
      ]
    },
    {
      rango: "11 Dic 2026 - 17 Dic 2026",
      dias: [
        { dia: "Lun", atendida: 20, reprogramada: 10, pendiente: 35, cancelada: 5 },
        { dia: "Mar", atendida: 15, reprogramada: 5, pendiente: 40, cancelada: 0 },
        { dia: "Mié", atendida: 10, reprogramada: 10, pendiente: 30, cancelada: 5 },
        { dia: "Jue", atendida: 5, reprogramada: 5, pendiente: 25, cancelada: 0 },
        { dia: "Vie", atendida: 0, reprogramada: 0, pendiente: 20, cancelada: 0 },
        { dia: "Sáb", atendida: 0, reprogramada: 0, pendiente: 15, cancelada: 0 },
        { dia: "Dom", atendida: 0, reprogramada: 0, pendiente: 5, cancelada: 0 }
      ]
    }
  ]
};

// Cargar o inicializar estado desde localStorage
let state = JSON.parse(localStorage.getItem("conectaSaludState")) || DEFAULT_DATA;
let currentRole = "paciente"; // 'paciente' | 'clinica'
let currentScreen = "view-mis-citas";
let weekIndex = 0;

function saveState() {
  localStorage.setItem("conectaSaludState", JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/* =========================================================
   NAVEGACIÓN Y MENÚS (FIELES A LOS WIREFRAMES)
   ========================================================= */
const MENUS = {
  paciente: [
    { id: "view-mis-citas", label: "Mis Citas", icon: "📅" },
    { id: "sec-servicios", label: "Mis Servicios", icon: "🩺" },
    { id: "view-historial-clinico", label: "Historial Clínico", icon: "📋" },
    { id: "sec-ajustes", label: "Ajustes", icon: "⚙️" }
  ],
  clinica: [
    { id: "sec-inicio", label: "Inicio", icon: "🏥" },
    { id: "sec-citas-admin", label: "Citas", icon: "📅" },
    { id: "view-servicios-clinica", label: "Servicios", icon: "🩺" },
    { id: "sec-personal", label: "Personal", icon: "👩‍⚕️" },
    { id: "sec-ajustes", label: "Ajustes", icon: "⚙️" }
  ]
};

function renderSidebar() {
  const nav = document.getElementById("side-nav");
  nav.innerHTML = "";

  MENUS[currentRole].forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nav-item ${currentScreen === item.id ? "active" : ""}`;
    btn.innerHTML = `<span class="nav-icon" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
    btn.addEventListener("click", () => navigateTo(item.id, item.label));
    nav.appendChild(btn);
  });

  // Actualizar tarjeta de perfil según pantalla del wireframe
  const avatar = document.getElementById("user-avatar");
  const name = document.getElementById("user-name");
  const role = document.getElementById("user-role");

  if (currentRole === "clinica") {
    avatar.textContent = "AD";
    name.textContent = "Admin";
    role.textContent = "Gestión Clínicas";
  } else if (currentScreen === "view-historial-clinico") {
    avatar.textContent = "JC";
    name.textContent = "José Carrión";
    role.textContent = "Paciente";
  } else {
    avatar.textContent = "AA";
    name.textContent = "Akiro Aguirre";
    role.textContent = "Paciente";
  }
}

function navigateTo(screenId, label = "") {
  currentScreen = screenId;
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  } else {
    // Renderizar vistas secundarias del menú
    const secView = document.getElementById("view-secundaria");
    secView.classList.add("active");
    document.getElementById("title-secundaria").textContent = label;
    document.getElementById("subtitle-secundaria").textContent = `Módulo de ${label} · Conecta Salud`;
    document.getElementById("contenido-secundario").innerHTML = `
      <p>Vista de <strong>${label}</strong> sincronizada con la arquitectura de Conecta Salud. Usa el menú para volver a <strong>Mis Citas</strong>, <strong>Historial Clínico</strong> o <strong>Servicios</strong>.</p>
    `;
  }

  renderSidebar();
}

/* =========================================================
   RENDERIZADO PANTALLA 1: HISTORIAL DE CITAS
   ========================================================= */
function renderCitas() {
  const list = document.getElementById("citas-list");
  list.innerHTML = "";

  state.citas.forEach((cita, idx) => {
    const isPendiente = cita.estado === "Pendiente";
    const row = document.createElement("article");
    row.className = "cita-row";
    row.innerHTML = `
      <div class="cita-info">
        <strong>${idx + 1}.- (${cita.fechaTexto})</strong>
        <span>${cita.especialidad} · Sede ${cita.sede}</span>
      </div>
      <div class="cita-actions">
        <span class="pill ${isPendiente ? "pill-pendiente" : "pill-atendida"}">${cita.estado}</span>
        ${
          isPendiente
            ? `<button type="button" class="btn btn-outline btn-sm" data-attend="${cita.id}">Marcar atendida</button>`
            : ""
        }
      </div>
    `;
    list.appendChild(row);
  });

  // Actualizar KPIs
  document.getElementById("kpi-total-citas").textContent = state.citas.length;
  const pendiente = state.citas.find((c) => c.estado === "Pendiente");
  document.getElementById("kpi-proxima-cita").textContent = pendiente
    ? pendiente.fechaTexto
    : "Sin citas pendientes";

  // Eventos para cambiar estado de cita
  list.querySelectorAll("[data-attend]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.attend);
      const cita = state.citas.find((c) => c.id === id);
      if (cita) {
        cita.estado = "Atendida";
        saveState();
        renderCitas();
        showToast("Cita marcada como Atendida.");
      }
    });
  });
}

function renderChart() {
  const container = document.getElementById("weekly-chart");
  const data = state.semanas[weekIndex];
  document.getElementById("week-range").textContent = data.rango;
  container.innerHTML = "";

  data.dias.forEach((d) => {
    const col = document.createElement("div");
    col.className = "bar-col";
    col.innerHTML = `
      <div class="bar-stack" title="${d.dia}: ${d.atendida} atendidas, ${d.pendiente} pendientes">
        <div class="seg-atendida" style="height: ${d.atendida}px"></div>
        <div class="seg-reprogramada" style="height: ${d.reprogramada}px"></div>
        <div class="seg-pendiente" style="height: ${d.pendiente}px"></div>
        <div class="seg-cancelada" style="height: ${d.cancelada}px"></div>
      </div>
      <span class="bar-label">${d.dia}</span>
    `;
    container.appendChild(col);
  });
}

/* =========================================================
   RENDERIZADO PANTALLA 3: HISTORIAL CLÍNICO
   ========================================================= */
function renderHistorial(anio = "2026") {
  const list = document.getElementById("historial-list");
  list.innerHTML = "";

  const filtrados = state.historialClinico.filter((item) => item.anio === anio);

  if (filtrados.length === 0) {
    list.innerHTML = `<p class="subtitle">No hay registros clínicos en el año ${anio}.</p>`;
    return;
  }

  filtrados.forEach((rec) => {
    const card = document.createElement("article");
    card.className = "record-card";
    card.innerHTML = `
      <div>
        <strong>${rec.fecha} · ${rec.especialidad}</strong>
        <p class="subtitle">${rec.doctor}</p>
        <p class="record-diag"><strong>Diagnóstico:</strong> ${rec.diagnostico}</p>
      </div>
      <div class="cita-actions">
        <button type="button" class="btn btn-outline btn-sm" onclick="showToast('Abriendo receta de ${rec.fecha}...')">Ver receta</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="showToast('Descargando informe ${rec.id}...')">Informe</button>
      </div>
    `;
    list.appendChild(card);
  });
}

/* =========================================================
   RENDERIZADO PANTALLA 2: SERVICIOS POR SEDE (CLÍNICA)
   ========================================================= */
function renderServiciosSedes(filtro = "") {
  const container = document.getElementById("sedes-container");
  container.innerHTML = "";
  const term = filtro.trim().toLowerCase();

  Object.entries(state.serviciosSedes).forEach(([sede, servicios]) => {
    const filtrados = servicios.filter((s) => s.nombre.toLowerCase().includes(term));

    const box = document.createElement("section");
    box.className = "sede-box";
    box.innerHTML = `
      <div class="sede-header">
        <h2>Sede ${sede}</h2>
        <span class="pill pill-info">${filtrados.length} servicios</span>
      </div>
      <div class="servicios-grid">
        ${
          filtrados.length
            ? filtrados
                .map(
                  (s) => `
            <article class="servicio-item">
              <div class="servicio-top">
                <strong>${s.nombre}</strong>
                <span class="servicio-precio">S/ ${s.precio}</span>
              </div>
              <div class="servicio-footer">
                <span class="pill ${s.activo ? "pill-atendida" : "pill-pendiente"}">
                  ${s.activo ? "Activo" : "Pausado"}
                </span>
                <button type="button" class="link-btn" data-toggle-sede="${sede}" data-toggle-id="${s.id}">
                  ${s.activo ? "Pausar" : "Activar"}
                </button>
              </div>
            </article>
          `
                )
                .join("")
            : `<p class="subtitle">Sin coincidencias en ${sede}.</p>`
        }
      </div>
    `;
    container.appendChild(box);
  });

  // Activar/pausar servicio en localStorage
  container.querySelectorAll("[data-toggle-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sede = btn.dataset.toggleSede;
      const id = btn.dataset.toggleId;
      const serv = state.serviciosSedes[sede].find((s) => s.id === id);
      if (serv) {
        serv.activo = !serv.activo;
        saveState();
        renderServiciosSedes(document.getElementById("search-servicio").value);
        showToast(`Servicio ${serv.nombre} (${sede}) actualizado.`);
      }
    });
  });
}

/* =========================================================
   INICIALIZACIÓN Y EVENTOS GLOBALES
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  renderCitas();
  renderChart();
  renderHistorial();
  renderServiciosSedes();

  // Cambio de rol entre Paciente (Pantallas 1 y 3) y Clínica (Pantalla 2)
  document.getElementById("role-paciente").addEventListener("click", (e) => {
    currentRole = "paciente";
    e.target.classList.add("active");
    document.getElementById("role-clinica").classList.remove("active");
    navigateTo("view-mis-citas");
  });

  document.getElementById("role-clinica").addEventListener("click", (e) => {
    currentRole = "clinica";
    e.target.classList.add("active");
    document.getElementById("role-paciente").classList.remove("active");
    navigateTo("view-servicios-clinica");
  });

  // Navegación semanal del gráfico
  document.getElementById("prev-week").addEventListener("click", () => {
    weekIndex = (weekIndex - 1 + state.semanas.length) % state.semanas.length;
    renderChart();
  });

  document.getElementById("next-week").addEventListener("click", () => {
    weekIndex = (weekIndex + 1) % state.semanas.length;
    renderChart();
  });

  // Filtro de año en Historial Clínico
  document.getElementById("filtro-anio").addEventListener("change", (e) => {
    renderHistorial(e.target.value);
  });

  document.getElementById("btn-descargar-hc").addEventListener("click", () => {
    showToast("Generando PDF del Historial Clínico de José Carrión...");
  });

  // Buscador de servicios en Clínica
  document.getElementById("search-servicio").addEventListener("input", (e) => {
    renderServiciosSedes(e.target.value);
  });

  // Abrir / Cerrar modales
  document.getElementById("btn-open-cita-modal").addEventListener("click", () => {
    document.getElementById("modal-cita").hidden = false;
  });

  document.getElementById("btn-open-servicio-modal").addEventListener("click", () => {
    document.getElementById("modal-servicio").hidden = false;
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).hidden = true;
    });
  });

  // Validación y guardado de Nueva Cita
  document.getElementById("form-nueva-cita").addEventListener("submit", (e) => {
    e.preventDefault();
    const sede = document.getElementById("cita-sede").value;
    const servicio = document.getElementById("cita-servicio").value;
    const fecha = document.getElementById("cita-fecha").value;
    const hora = document.getElementById("cita-hora").value;
    const errorEl = document.getElementById("error-cita");

    if (!sede || !servicio || !fecha || !hora) {
      errorEl.textContent = "Por favor completa todos los campos obligatorios.";
      return;
    }

    errorEl.textContent = "";
    const [yyyy, mm, dd] = fecha.split("-");
    state.citas.unshift({
      id: Date.now(),
      fechaTexto: `${dd}/${mm}/${yyyy} - ${hora}`,
      especialidad: `${servicio} · Especialista asignado`,
      sede,
      estado: "Pendiente"
    });

    saveState();
    renderCitas();
    document.getElementById("modal-cita").hidden = true;
    e.target.reset();
    showToast("¡Cita confirmada y guardada!");
  });

  // Validación y guardado de Nuevo Servicio (Clínica)
  document.getElementById("form-nuevo-servicio").addEventListener("submit", (e) => {
    e.preventDefault();
    const sede = document.getElementById("serv-sede").value;
    const nombre = document.getElementById("serv-nombre").value.trim();
    const precio = Number(document.getElementById("serv-precio").value);
    const errorEl = document.getElementById("error-servicio");

    if (!nombre || precio <= 0) {
      errorEl.textContent = "Ingresa un nombre de servicio y una tarifa válida.";
      return;
    }

    errorEl.textContent = "";
    state.serviciosSedes[sede].push({
      id: `s-${Date.now()}`,
      nombre,
      precio,
      activo: true
    });

    saveState();
    renderServiciosSedes();
    document.getElementById("modal-servicio").hidden = true;
    e.target.reset();
    showToast(`Servicio "${nombre}" agregado a sede ${sede}.`);
  });

  document.getElementById("btn-notif").addEventListener("click", () => {
    showToast("Tienes 3 notificaciones nuevas de Conecta Salud.");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // ===== GESTIÓN DE DATOS DE SOLICITUD =====
  function cargarDatosSolicitud() {
    const datosGuardados = localStorage.getItem("solicitudBeca");
    return datosGuardados ? JSON.parse(datosGuardados) : {};
  }

  function actualizarDashboard() {
    const datos = cargarDatosSolicitud();
    
    // Contar documentos subidos (campos completados en paso 1)
    const camposPersonales = ["primer_apellido", "segundo_apellido", "nombre", "cedula", "fecha_nacimiento", "estado_civil", "genero", "correo", "telefono", "provincia", "canton", "distrito", "direccion"];
    const documentosCompletados = camposPersonales.filter(campo => datos[campo]).length;
    const documentosPendientes = Math.max(0, 10 - documentosCompletados);

    // Actualizar nombre del usuario
    const nombreUsuario = document.querySelector(".user-name");
    if (nombreUsuario) {
      const nombreCompleto = `${datos.nombre || "Usuario"} ${datos.primer_apellido || ""}`.trim();
      nombreUsuario.textContent = nombreCompleto;
    }

    // Buscar el heading de bienvenida
    const welcomeHeading = document.querySelector(".view-header h2");
    if (welcomeHeading && datos.nombre) {
      welcomeHeading.textContent = `Bienvenida, ${datos.nombre} ${datos.primer_apellido || ""}`.trim();
    }

    // Actualizar estadísticas del dashboard
    const statCards = document.querySelectorAll(".stat-card");
    
    // Solicitudes Activas
    if (statCards[0]) {
      const solicitudesActivas = datos.nombre ? 1 : 0;
      const valueElement = statCards[0].querySelector(".stat-value");
      const changeElement = statCards[0].querySelector(".stat-change");
      if (valueElement) valueElement.textContent = solicitudesActivas;
      if (changeElement) changeElement.textContent = solicitudesActivas > 0 ? "En evaluación" : "Sin solicitudes activas";
    }

    // Documentos
    if (statCards[1]) {
      const valueElement = statCards[1].querySelector(".stat-value");
      const changeElement = statCards[1].querySelector(".stat-change");
      if (valueElement) valueElement.textContent = `${documentosCompletados}/10`;
      if (changeElement) changeElement.textContent = `${documentosPendientes} pendientes`;
    }

    // Estado de Solicitud
    if (statCards[2]) {
      const valueElement = statCards[2].querySelector(".stat-value");
      const changeElement = statCards[2].querySelector(".stat-change");
      if (valueElement) {
        valueElement.textContent = datos.nombre ? "Evaluando" : "Sin datos";
      }
      if (changeElement) {
        changeElement.textContent = datos.nombre ? "En análisis socioeconómico" : "Completa tu solicitud";
      }
    }

    // Completitud del expediente
    const completitud = Math.round((documentosCompletados / 10) * 100);
    if (statCards[3]) {
      const valueElement = statCards[3].querySelector(".stat-value");
      if (valueElement) valueElement.textContent = `${completitud}%`;
    }

    // Actualizar información en "Mi Solicitud Actual"
    const appHeader = document.querySelector(".app-header");
    if (appHeader && datos.nombre) {
      const titulo = appHeader.querySelector("h4");
      if (titulo) {
        titulo.textContent = `Beca de ${datos.nombre} ${datos.primer_apellido || ""}`.trim();
      }
    }

    // Actualizar información en perfil
    const profileInfo = document.querySelectorAll(".profile-info .info-row");
    profileInfo.forEach(row => {
      const label = row.querySelector(".label");
      const value = row.querySelector(".value");
      
      if (label && value) {
        const labelText = label.textContent;
        
        if (labelText.includes("Nombre:") && datos.nombre) {
          value.textContent = `${datos.nombre} ${datos.primer_apellido || ""}`.trim();
        } else if (labelText.includes("Cédula:") && datos.cedula) {
          value.textContent = datos.cedula;
        } else if (labelText.includes("Correo:") && datos.correo) {
          value.textContent = datos.correo;
        } else if (labelText.includes("Teléfono:") && datos.telefono) {
          value.textContent = datos.telefono;
        } else if (labelText.includes("Dirección:") && datos.direccion) {
          value.textContent = datos.direccion;
        }
      }
    });

    // Mostrar/ocultar elementos según si hay datos
    if (!datos.nombre) {
      // Si no hay solicitud, mostrar mensaje vacío
      const currentApp = document.querySelector(".current-application");
      if (currentApp) {
        currentApp.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px;">No hay solicitudes registradas. Completa el formulario para comenzar.</p>';
      }
    }
  }

  // Escuchar cambios en los datos de solicitud
  window.addEventListener("solicitudBecaActualizada", (event) => {
    actualizarDashboard();
  });

  // Cargar datos al iniciar
  actualizarDashboard();

  // Navigation logic
  const navItems = document.querySelectorAll(".nav-item")
  const views = document.querySelectorAll(".view")
  const mobileMenuToggle = document.getElementById("mobileMenuToggleAspirant")
  const sidebar = document.getElementById("sidebarAspirant")

  // Mobile menu toggle
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open")
    })
  }

  // Navigation item click handlers
  navItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault()

      const viewId = this.getAttribute("data-view") + "-view"

      // Remove active class from all items
      navItems.forEach((nav) => nav.classList.remove("active"))
      views.forEach((view) => view.classList.remove("active"))

      // Add active class to clicked item
      this.classList.add("active")
      const viewElement = document.getElementById(viewId)
      if (viewElement) {
        viewElement.classList.add("active")
      }

      // Close mobile menu
      if (sidebar.classList.contains("open")) {
        sidebar.classList.remove("open")
      }
    })
  })

  // FAQ toggle functionality
  const faqQuestions = document.querySelectorAll(".faq-question")
  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const answer = this.nextElementSibling
      const toggle = this.querySelector(".faq-toggle")

      if (answer.style.display === "none" || !answer.style.display) {
        answer.style.display = "block"
        toggle.textContent = "-"
      } else {
        answer.style.display = "none"
        toggle.textContent = "+"
      }
    })
  })

  // Form submission handlers
  const forms = document.querySelectorAll("form")
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("Formulario enviado correctamente. Te notificaremos por correo electrónico.")
    })
  })

  // Document action buttons
  const docButtons = document.querySelectorAll(".btn-icon")
  docButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()
      const title = this.getAttribute("title")
      if (title === "Ver") {
        alert("Abriendo documento...")
      } else if (title === "Descargar") {
        alert("Descargando documento...")
      } else if (title === "Reemplazar") {
        alert("Selecciona un nuevo archivo para reemplazar")
      }
    })
  })

  // Quick action cards
  const quickActionCards = document.querySelectorAll(".quick-action-card")
  quickActionCards.forEach((card) => {
    card.addEventListener("click", function () {
      const text = this.querySelector("h4").textContent
      if (text.includes("Nueva Solicitud")) {
        navItems.forEach((item) => item.classList.remove("active"))
        document.querySelector('[data-view="aspirant-solicitar"]').classList.add("active")
        document.getElementById("aspirant-solicitar-view").classList.add("active")
      } else if (text.includes("Subir")) {
        navItems.forEach((item) => item.classList.remove("active"))
        document.querySelector('[data-view="aspirant-documentos"]').classList.add("active")
        document.getElementById("aspirant-documentos-view").classList.add("active")
      } else if (text.includes("Resultados")) {
        navItems.forEach((item) => item.classList.remove("active"))
        document.querySelector('[data-view="aspirant-resultados"]').classList.add("active")
        document.getElementById("aspirant-resultados-view").classList.add("active")
      } else if (text.includes("Convocatorias")) {
        navItems.forEach((item) => item.classList.remove("active"))
        document.querySelector('[data-view="aspirant-convocatorias"]').classList.add("active")
        document.getElementById("aspirant-convocatorias-view").classList.add("active")
      }
      views.forEach((view) => view.classList.remove("active"))
      document
        .getElementById(
          text.includes("Nueva")
            ? "aspirant-solicitar-view"
            : text.includes("Subir")
              ? "aspirant-documentos-view"
              : text.includes("Resultados")
                ? "aspirant-resultados-view"
                : "aspirant-convocatorias-view",
        )
        .classList.add("active")
    })
  })
})

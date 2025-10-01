// JavaScript personalizado para JUV CAR

document.addEventListener("DOMContentLoaded", function () {
  // Navbar scroll effect
  const navbar = document.querySelector(".custom-navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Smooth scrolling para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Animaciones al hacer scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observar elementos para animaciones
  document
    .querySelectorAll(".service-card, .feature-item, .section-title")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "all 0.6s ease";
      observer.observe(el);
    });

  // Manejo del formulario de chat
  const chatForm = document.getElementById("chatForm");
  const chatModal = document.getElementById("chatModal")
    ? new bootstrap.Modal(document.getElementById("chatModal"))
    : null;

  if (chatForm) {
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("chatName").value;
      const phone = document.getElementById("chatPhone").value;
      const message = document.getElementById("chatMessage").value;

      // Validación básica
      if (!name || !phone || !message) {
        alert("Por favor, completa todos los campos requeridos.");
        return;
      }

      // Simulación de envío (aquí conectarías con tu backend)
      const loadingBtn = e.target.querySelector('button[type="submit"]');
      const originalText = loadingBtn.innerHTML;

      loadingBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Enviando...';
      loadingBtn.disabled = true;

      setTimeout(() => {
        alert(
          `¡Gracias ${name}! Tu mensaje ha sido enviado. Nos pondremos en contacto contigo pronto.`
        );
        chatForm.reset();
        if (chatModal) chatModal.hide();
        loadingBtn.innerHTML = originalText;
        loadingBtn.disabled = false;
      }, 2000);
    });
  }

  // Efecto de typing para el hero
  const heroTitle = document.querySelector(".hero-title .highlight");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }

    setTimeout(typeWriter, 1000);
  }

  // Contador animado (si tienes estadísticas)
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    }

    updateCounter();
  }

  // Efecto parallax suave
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll(".shape");

    shapes.forEach((shape, index) => {
      const speed = 0.5 + index * 0.2;
      shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Validación mejorada del formulario
  function validateForm(form) {
    const inputs = form.querySelectorAll("input[required], textarea[required]");
    let isValid = true;

    inputs.forEach((input) => {
      const value = input.value.trim();

      // Remover clases previas
      input.classList.remove("is-valid", "is-invalid");

      if (!value) {
        input.classList.add("is-invalid");
        isValid = false;
      } else {
        // Validaciones específicas
        if (input.type === "tel") {
          const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
          if (!phoneRegex.test(value.replace(/\s/g, ""))) {
            input.classList.add("is-invalid");
            isValid = false;
          } else {
            input.classList.add("is-valid");
          }
        } else if (input.type === "email") {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            input.classList.add("is-invalid");
            isValid = false;
          } else {
            input.classList.add("is-valid");
          }
        } else {
          input.classList.add("is-valid");
        }
      }
    });

    return isValid;
  }

  // Aplicar validación en tiempo real
  document
    .querySelectorAll("input[required], textarea[required]")
    .forEach((input) => {
      input.addEventListener("blur", function () {
        validateForm(this.form);
      });
    });

  // Efecto de hover mejorado para las tarjetas de servicio
  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Cambio activo del navbar según la sección
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function updateActiveNavLink() {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);

  // Lazy loading para imágenes
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      imageObserver.observe(img);
    });
  }

  // Preloader (opcional)
  window.addEventListener("load", function () {
    const preloader = document.querySelector(".preloader");
    if (preloader) {
      preloader.style.opacity = "0";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 500);
    }
  });

  // Función para mostrar notificaciones toast
  function showToast(message, type = "success") {
    const toastContainer =
      document.querySelector(".toast-container") || createToastContainer();

    const toast = document.createElement("div");
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute("role", "alert");
    toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;

    toastContainer.appendChild(toast);

    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();

    toast.addEventListener("hidden.bs.toast", () => {
      toast.remove();
    });
  }

  function createToastContainer() {
    const container = document.createElement("div");
    container.className = "toast-container position-fixed bottom-0 end-0 p-3";
    container.style.zIndex = "1060";
    document.body.appendChild(container);
    return container;
  }

  // Función para detectar dispositivos móviles
  function isMobile() {
    return window.innerWidth <= 768;
  }

  // Ajustes específicos para móviles
  if (isMobile()) {
    // Reducir animaciones en móviles para mejor rendimiento
    document.querySelectorAll(".shape").forEach((shape) => {
      shape.style.display = "none";
    });

    // Simplificar efectos de hover en móviles
    document
      .querySelectorAll(".service-card, .feature-item")
      .forEach((element) => {
        element.style.transition = "none";
      });
  }

  // Manejo de errores global
  window.addEventListener("error", function (e) {
    console.error("Error detectado:", e.error);
    // Aquí podrías enviar el error a un servicio de monitoreo
  });
});

// Función para cambiar el tema (día/noche) - opcional
function toggleTheme() {
  document.body.classList.toggle("dark-theme");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-theme") ? "dark" : "light"
  );
}

// Aplicar tema guardado
document.addEventListener("DOMContentLoaded", function () {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }
});

// Funciones auxiliares para futuras integraciones
const JuvCar = {
  // Función para enviar datos de contacto a un API
  sendContactData: async function (data) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error en el envío");
      }

      return await response.json();
    } catch (error) {
      console.error("Error al enviar datos:", error);
      throw error;
    }
  },

  // Función para obtener cotizaciones
  getQuote: function (serviceType, details) {
    // Lógica para calcular cotizaciones
    console.log("Solicitando cotización para:", serviceType, details);
  },

  // Función para trackear eventos de analytics
  trackEvent: function (eventName, properties = {}) {
    // Integración con Google Analytics o similar
    if (typeof gtag !== "undefined") {
      gtag("event", eventName, properties);
    }
    console.log("Evento trackeado:", eventName, properties);
  },
};

// Exportar funciones para uso global
window.JuvCar = JuvCar;

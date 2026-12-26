document.addEventListener('DOMContentLoaded', () => {
    // 1. Cursor Glow Follower (desktop/pointer devices only)
    const cursorGlow = document.getElementById('cursorGlow');
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    let glowReady = false;

    if (cursorGlow && canHover) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!glowReady) {
                glowX = mouseX;
                glowY = mouseY;
                glowReady = true;
            }
        }, { passive: true });

        function renderGlow() {
            if (glowReady) {
                glowX += (mouseX - glowX) * 0.12;
                glowY += (mouseY - glowY) * 0.12;
                cursorGlow.style.left = `${glowX}px`;
                cursorGlow.style.top = `${glowY}px`;
                cursorGlow.style.opacity = '1';
            }
            requestAnimationFrame(renderGlow);
        }
        requestAnimationFrame(renderGlow);
    } else if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }

    // 2. Live UTC Clock in Footer
    const liveClock = document.getElementById('liveClock');
    if (liveClock) {
        function updateClock() {
            const now = new Date();
            liveClock.textContent = `${now.toUTCString().slice(17, 25)} UTC`;
        }
        updateClock();
        setInterval(updateClock, 1000);
    }

    // 3. Header Scroll Effect & Mobile Menu Toggle
    const header = document.querySelector('.header');
    const onScroll = () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 7, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.8)';
        } else {
            header.style.background = 'rgba(5, 5, 7, 0.85)';
            header.style.boxShadow = 'none';
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuToggle = document.getElementById('menuToggle');
    const navMenuMobile = document.getElementById('navMenuMobile');
    if (menuToggle && navMenuMobile) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenuMobile.classList.toggle('active');
            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close mobile menu when resizing to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 968) {
                navMenuMobile.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 4. Global keyboard/accessibility handlers
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModals();
            if (navMenuMobile && menuToggle && navMenuMobile.classList.contains('active')) {
                navMenuMobile.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        }
    });
});

// Mobile menu toggle helper for closing on click
function toggleMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenuMobile = document.getElementById('navMenuMobile');
    if (menuToggle && navMenuMobile) {
        navMenuMobile.classList.remove('active');
        menuToggle.classList.remove('active');
    }
}

// i18n Translations Dictionary (EN Default, ES Option)
const translations = {
    en: {
        nav_philosophy: "Philosophy",
        nav_experience: "Experience",
        nav_projects: "Projects",
        nav_arsenal: "Arsenal",
        nav_contact: "Contact",
        btn_lets_talk: "¡Conectemos!",
        hero_eyebrow: "ELECTRONIC & SOFTWARE ENGINEER",
        hero_badge: "4+ years · Colombian Aerospace Force",
        hero_badge_label: "Background",
        hero_location: "Medellín, Colombia · Remote",
        hero_role: "Senior Electronic & Full Stack Software Engineer",
        role_electronic: "Electronic Engineer",
        role_software: "Software Engineer",
        role_fullstack: "FullStack Senior",
        hero_desc: "Electronic Engineer with 4+ years in the Colombian Aerospace Force, specialized in software analysis, requirements engineering, and clean architecture. I build reliable, high-performance systems that connect business needs with robust technical solutions.",
        hero_hl1_label: "Experience",
        hero_hl1_value: "4+ years in mission-critical aerospace environments",
        hero_hl2_label: "Specialty",
        hero_hl2_value: "Software analysis, requirements & clean architecture",
        hero_hl3_label: "Focus",
        hero_hl3_value: "Reliable full-stack systems with business impact",
        btn_explore: "View Projects",
        btn_cv: "Download CV (PDF)",
        profile_title: "Professional Profile",
        profile_quick_info: "Quick Info",
        profile_availability_label: "Availability",
        phil_title: "Clean Code & Rock Solid Systems",
        phil_subtitle: "Robust architecture, extreme maintainability, and millimeter precision without compromise.",
        phil_card1_title: "Clean Architecture",
        phil_card1_desc: "Complete decoupling of business logic from frameworks and databases, ensuring long-term testability and evolution.",
        phil_card2_title: "SOLID Principles",
        phil_card2_desc: "Object-oriented design and GoF design patterns rigorously applied to prevent technical debt and scale under high demand.",
        phil_card3_title: "TDD & Pytest",
        phil_card3_desc: "Comprehensive unit and integration test coverage. Quality guaranteed prior to every production deployment.",
        phil_card4_title: "Security & Performance",
        phil_card4_desc: "Latency optimization, secure data handling, robust Pydantic v2 validation, and distributed systems resilience.",
        metric_1: "Test Coverage & Rigor",
        metric_2: "Software Analysis & Development Experience",
        metric_3: "Production Reliability",
        metric_4: "Full Stack & Electronic",
        exp_title: "Aerospace & Engineering Experience",
        exp_subtitle: "Proven track record in high-responsibility environments, software analysis, and systems optimization.",
        exp_fac_desc: "Led mission-critical software analysis, requirements engineering, and process optimization. Bridged hardware and software systems to enhance operational efficiency, data reliability, and mission readiness.",
        exp_full_desc: "Designed and built production-grade web applications, RESTful APIs, and operational platforms (ERP systems, meteorological tracking radars) implementing Clean Architecture and TDD.",
        proj_title: "High-Impact Systems",
        proj_subtitle: "Flagship projects built with production-grade architecture and optimal performance.",
        proj1_desc: "ERP and gastronomy point of sale system optimized for inventory control, real-time order management, billing, and high-performance analytical reporting.",
        proj2_desc: "Advanced airline operational platform featuring SIMFAC Weather integration, real-time interactive radar, and clean architecture based on SOLID principles.",
        demo_live: "Live Demo",
        arch_db: "DB Architecture",
        radar_preview: "2D Radar Preview",
        gh_title: "Open Source & Activity",
        gh_subtitle: "Public repositories updated in real-time via the GitHub REST API.",
        loading_repos: "Loading repositories from GitHub...",
        skills_title: "Technical Arsenal",
        skills_subtitle: "Toolset, certifications, and mastered technologies for high-level full-stack and electronic engineering.",
        cat_backend: "Backend & Systems",
        cat_frontend: "Frontend Development",
        cat_electronic: "Electronic & Hardware",
        cat_badges: "Certifications & Badges",
        term_title: "Senior Terminal & AI Assistant",
        term_subtitle: "Interact with Burzum's intelligent recruiter chatbot or type senior system commands.",
        contact_title: "Direct Contact",
        contact_subtitle: "Ready to build high-performance systems? Let's discuss your next engineering challenge.",
        contact_h3: "Initiate Collaboration",
        contact_desc: "As an Electronic Engineer and Software Engineer, I am open to software architecture challenges, high-precision backend development, and technical leadership opportunities.",
        c_loc_label: "Location",
        c_loc_val: "Medellín, Colombia - Remote",
        c_email_label: "Direct Email",
        c_status_label: "Current Status",
        c_status_val: "Available for immediate hire",
        form_name: "Your Name",
        form_email: "Your Email",
        form_msg: "Message",
        form_btn: "Send Message",
        form_success: "Your email client was opened. If needed, review and send the message to complete your contact request.",
        footer_tagline: "Designed & Built with Electric Energy & Code.",
        footer_copy: "Copyright © 2026 Burzum. All rights reserved.",
        mod_arch_title: "Relational Architecture - BURZUM BEER V1.1",
        mod_arch_desc: "Simplified diagram of decoupled layers, ensuring maintainability and rigorous testing through Pytest.",
        mod_radar_title: "2D Radar & SIMFAC Weather Preview - BURZUM FLIGHTS V2.0",
        mod_radar_desc: "Interactive operational simulator with Leaflet.js for trajectory tracking and real-time SIMFAC weather conditions."
    },
    es: {
        nav_philosophy: "Filosofía",
        nav_experience: "Experiencia",
        nav_projects: "Proyectos",
        nav_arsenal: "Arsenal",
        nav_contact: "Contacto",
        btn_lets_talk: "¡Conectemos!",
        hero_eyebrow: "INGENIERO ELECTRÓNICO Y DE SOFTWARE",
        hero_badge: "4+ años · Fuerza Aeroespacial Colombiana",
        hero_badge_label: "Trayectoria",
        hero_location: "Medellín, Colombia · Remoto",
        hero_role: "Ingeniero Electrónico y Full Stack Senior",
        role_electronic: "Ingeniero Electrónico",
        role_software: "Ingeniero de Software",
        role_fullstack: "FullStack Senior",
        hero_desc: "Ingeniero Electrónico con más de 4 años en la Fuerza Aeroespacial Colombiana, especializado en análisis de software, ingeniería de requerimientos y arquitectura limpia. Construyo sistemas confiables y de alto rendimiento que conectan necesidades del negocio con soluciones técnicas sólidas.",
        hero_hl1_label: "Experiencia",
        hero_hl1_value: "4+ años en entornos aeroespaciales de misión crítica",
        hero_hl2_label: "Especialidad",
        hero_hl2_value: "Análisis de software, requerimientos y arquitectura limpia",
        hero_hl3_label: "Enfoque",
        hero_hl3_value: "Sistemas full-stack confiables con impacto en el negocio",
        btn_explore: "Ver Proyectos",
        btn_cv: "Descargar CV (PDF)",
        profile_title: "Perfil Profesional",
        profile_quick_info: "Información Rápida",
        profile_availability_label: "Disponibilidad",
        phil_title: "Clean Code & Sistemas Sólidos",
        phil_subtitle: "Arquitectura robusta, mantenibilidad extrema y precisión milimétrica sin concesiones.",
        phil_card1_title: "Arquitectura Limpia",
        phil_card1_desc: "Desacoplamiento total de la lógica de negocio frente a frameworks y bases de datos, garantizando testabilidad y evolución.",
        phil_card2_title: "Principios SOLID",
        phil_card2_desc: "Diseño orientado a objetos y patrones GoF aplicados rigurosamente para prevenir deuda técnica y escalar bajo alta demanda.",
        phil_card3_title: "TDD & Pytest",
        phil_card3_desc: "Cobertura de pruebas exhaustiva unitaria e integración. Calidad garantizada antes de cada despliegue en producción.",
        phil_card4_title: "Seguridad y Rendimiento",
        phil_card4_desc: "Optimización de latencia, gestión segura de datos, validación robusta con Pydantic v2 y resiliencia en sistemas distribuidos.",
        metric_1: "Cobertura de Pruebas",
        metric_2: "Experiencia en Análisis y Desarrollo de Software",
        metric_3: "Fiabilidad en Producción",
        metric_4: "Full Stack & Electrónica",
        exp_title: "Experiencia Aeroespacial e Ingeniería",
        exp_subtitle: "Trayectoria comprobada en entornos de alta responsabilidad, análisis de software y optimización de sistemas.",
        exp_fac_desc: "Lideré análisis de software de misión crítica, ingeniería de requerimientos y optimización de procesos. Conecté sistemas de hardware y software para mejorar la eficiencia operativa y la confiabilidad de datos.",
        exp_full_desc: "Diseñé y construí aplicaciones web de nivel de producción, APIs RESTful y plataformas operativas (sistemas ERP, radares de seguimiento meteorológico) implementando Clean Architecture y TDD.",
        proj_title: "Sistemas de Alto Impacto",
        proj_subtitle: "Proyectos estrella diseñados con arquitectura de nivel de producción y rendimiento óptimo.",
        proj1_desc: "Sistema ERP y punto de venta gastronómico optimizado para control de inventarios, gestión de pedidos en tiempo real, facturación y reportes analíticos.",
        proj2_desc: "Plataforma de operaciones aéreas avanzada con integración SIMFAC Weather, radar interactivo en tiempo real y arquitectura limpia basada en principios SOLID.",
        demo_live: "Demo en Vivo",
        arch_db: "Arquitectura DB",
        radar_preview: "Radar 2D",
        gh_title: "Código Abierto y Actividad",
        gh_subtitle: "Repositorios públicos actualizados en tiempo real mediante la API REST de GitHub.",
        loading_repos: "Cargando repositorios desde GitHub...",
        skills_title: "Arsenal Técnico",
        skills_subtitle: "Stack de herramientas, certificaciones y tecnologías dominadas para ingeniería full-stack y electrónica de alto nivel.",
        cat_backend: "Backend & Sistemas",
        cat_frontend: "Desarrollo Frontend",
        cat_electronic: "Electrónica y Hardware",
        cat_badges: "Certificaciones & Insignias",
        term_title: "Terminal Senior & Asistente IA",
        term_subtitle: "Interactúa con el chatbot de reclutamiento inteligente de Burzum o escribe comandos de sistema.",
        contact_title: "Contacto Directo",
        contact_subtitle: "¿Listo para construir sistemas de alto rendimiento? Hablemos de tu próximo reto de ingeniería.",
        contact_h3: "Inicia una Colaboración",
        contact_desc: "Como Ingeniero Electrónico e Ingeniero de Software, estoy abierto a retos de arquitectura de software, desarrollo backend de alta precisión y liderazgo técnico.",
        c_loc_label: "Ubicación",
        c_loc_val: "Medellín, Colombia - Remoto",
        c_email_label: "Correo Directo",
        c_status_label: "Estado Actual",
        c_status_val: "Disponible para contratación inmediata",
        form_name: "Tu Nombre",
        form_email: "Tu Correo Electrónico",
        form_msg: "Mensaje",
        form_btn: "Enviar",
        form_success: "Se abrió tu cliente de correo. Si es necesario, revisa y envía el mensaje para completar el contacto.",
        footer_tagline: "Diseñado y construido con energía eléctrica y código.",
        footer_copy: "Copyright © 2026 Burzum. Todos los derechos reservados.",
        mod_arch_title: "Arquitectura Relacional - BURZUM BEER V1.1",
        mod_arch_desc: "Diagrama simplificado de capas desacopladas, garantizando mantenibilidad y pruebas estrictas mediante Pytest.",
        mod_radar_title: "Radar 2D & SIMFAC Weather - BURZUM FLIGHTS V2.0",
        mod_radar_desc: "Simulador operativo interactivo con Leaflet.js para seguimiento de trayectorias y condiciones meteorológicas SIMFAC en tiempo real."
    }
};

let currentLang = 'en';
let lastFocusedBeforeModal = null;

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
        langLabel.textContent = currentLang === 'en' ? 'ES 🌐' : 'EN 🌐';
    }
    
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('data-lang', currentLang);

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const value = translations[currentLang] && translations[currentLang][key];
        if (typeof value === 'string') {
            el.textContent = value;
        }
    });

    // Update translatable placeholders and dynamic UI labels
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.querySelector('#contactForm button[type="submit"] span');
    const terminalInput = document.getElementById('terminalInput');
    const termWelcomeMsg = document.getElementById('termWelcomeMsg');

    if (nameInput) nameInput.placeholder = currentLang === 'en' ? 'E.g. Alex Vance' : 'Ej: Alex Vance';
    if (emailInput) emailInput.placeholder = currentLang === 'en' ? 'alex@company.com' : 'alex@empresa.com';
    if (messageInput) messageInput.placeholder = currentLang === 'en'
        ? 'Details about the opportunity or project...'
        : 'Detalles sobre la oportunidad o el proyecto...';
    if (submitBtn) submitBtn.textContent = translations[currentLang].form_btn;
    if (terminalInput) terminalInput.placeholder = currentLang === 'en'
        ? "Type a command or chat with AI (e.g. 'What is your Aerospace Force background?')..."
        : "Escribe un comando o chatea con la IA (ej: '¿Cuál es tu experiencia en la Fuerza Aeroespacial?')...";
    if (termWelcomeMsg) {
        termWelcomeMsg.innerHTML = currentLang === 'en'
            ? `Type <strong class="hl-cyan">help</strong> for system commands or ask the AI assistant about Gonzalo Lizcano's skills, background, Aerospace Force experience, and availability.`
            : `Escribe <strong class="hl-cyan">help</strong> para ver comandos del sistema o pregúntale a la IA sobre las habilidades, experiencia, trayectoria en la Fuerza Aeroespacial y disponibilidad de Gonzalo Lizcano.`;
    }

    // Keep terminal prompt coherent with mode
    const promptLabel = document.getElementById('termPromptLabel');
    if (promptLabel) {
        const mode = window.termMode || 'cli';
        promptLabel.textContent = mode === 'chat'
            ? (currentLang === 'en' ? 'recruiter@ai-assistant:~$' : 'reclutador@asistente-ia:~$')
            : 'burzum@system:~$';
    }
}

// Modals Control
function openArchitectureModal(type) {
    const overlay = document.getElementById('modalOverlay');
    const archModal = document.getElementById('architectureModal');
    const radarModal = document.getElementById('radarModal');
    
    if (overlay && archModal && radarModal) {
        lastFocusedBeforeModal = document.activeElement;
        radarModal.style.display = 'none';
        archModal.style.display = 'block';
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const closeBtn = archModal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    }
}

let radarMapInstance = null;

function openRadarModal() {
    const overlay = document.getElementById('modalOverlay');
    const archModal = document.getElementById('architectureModal');
    const radarModal = document.getElementById('radarModal');
    
    if (overlay && archModal && radarModal) {
        lastFocusedBeforeModal = document.activeElement;
        archModal.style.display = 'none';
        radarModal.style.display = 'block';
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const closeBtn = radarModal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();

        setTimeout(() => {
            const mapContainer = document.getElementById('mapContainer');
            if (!mapContainer) return;

            if (typeof L === 'undefined') {
                mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:1rem;color:#a0a5b5;text-align:center;font-family:JetBrains Mono,monospace;">Map preview unavailable (Leaflet failed to load). Please check your connection and try again.</div>';
                return;
            }

            if (!radarMapInstance) {
                radarMapInstance = L.map('mapContainer').setView([10.4806, -66.9036], 6);
                L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                    attribution: '&copy; OpenStreetMap & CartoDB',
                    maxZoom: 19
                }).addTo(radarMapInstance);

                const flightIcon = L.divIcon({
                    className: 'custom-flight-pin',
                    html: '<div style="background: #00f0ff; width: 12px; height: 12px; border-radius: 50%; box-shadow: 0 0 10px #00f0ff; border: 2px solid #fff;"></div>',
                    iconSize: [12, 12],
                    iconAnchor: [6, 6]
                });

                L.marker([10.4806, -66.9036], {icon: flightIcon}).addTo(radarMapInstance)
                    .bindPopup('<b>BURZUM FLIGHT 101</b><br>Status: Cruising (SIMFAC Weather: Optimal)');

                L.marker([12.1165, -68.9313], {icon: flightIcon}).addTo(radarMapInstance)
                    .bindPopup('<b>BURZUM FLIGHT 202</b><br>Status: Approach (SIMFAC Weather: Clear)');
            } else {
                radarMapInstance.invalidateSize();
            }
        }, 120);
    }
}

function closeModals() {
    const overlay = document.getElementById('modalOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
    }
}

// Contact Form Handling with mailto to lizcanogonzalo2010@gmail.com
function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = (document.getElementById('name').value || '').trim();
    const email = (document.getElementById('email').value || '').trim();
    const message = (document.getElementById('message').value || '').trim();
    const btn = form.querySelector('button[type="submit"]');
    const successMsg = document.getElementById('formSuccess');

    if (!name || !email || !message) return;
    
    const subject = `Portfolio Contact from ${name} (${email})`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoLink = `mailto:lizcanogonzalo2010@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    if (btn && successMsg) {
        btn.style.opacity = '0.7';
        const btnSpan = btn.querySelector('span');
        if (btnSpan) btnSpan.textContent = currentLang === 'en' ? 'Opening Mail Client...' : 'Abriendo cliente de correo...';
        
        setTimeout(() => {
            btn.style.display = 'none';
            successMsg.classList.remove('hidden');
            form.reset();
        }, 900);
    }
}

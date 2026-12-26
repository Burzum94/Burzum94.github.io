let termMode = 'cli'; // 'cli' or 'chat'
window.termMode = termMode;

function getCurrentLang() {
    return document.documentElement.getAttribute('lang') || 'en';
}

function getAiPlaceholder() {
    return getCurrentLang() === 'en'
        ? "Ask AI Assistant about Gonzalo's Aerospace Force experience, skills, or availability..."
        : "Pregúntale a la IA sobre la experiencia en la Fuerza Aeroespacial, habilidades o disponibilidad de Gonzalo...";
}

function getCliPlaceholder() {
    return getCurrentLang() === 'en'
        ? "Type a system command (e.g. help, skills, projects)..."
        : "Escribe un comando del sistema (ej: help, skills, projects)...";
}

function getPromptLabel() {
    return termMode === 'chat'
        ? (getCurrentLang() === 'en' ? 'recruiter@ai-assistant:~$' : 'reclutador@asistente-ia:~$')
        : 'burzum@system:~$';
}

function switchTermMode(mode) {
    termMode = mode;
    window.termMode = termMode;
    const cliBtn = document.getElementById('modeCliBtn');
    const chatBtn = document.getElementById('modeChatBtn');
    const promptLabel = document.getElementById('termPromptLabel');
    const inputField = document.getElementById('terminalInput');
    const termBody = document.getElementById('terminalBody');

    if (!cliBtn || !chatBtn || !promptLabel || !inputField || !termBody) return;

    if (mode === 'cli') {
        cliBtn.classList.add('active');
        chatBtn.classList.remove('active');
        promptLabel.textContent = getPromptLabel();
        inputField.placeholder = getCliPlaceholder();
        const msg = getCurrentLang() === 'en'
            ? `Switched to <strong class="hl-cyan">CLI Mode</strong>. Type <strong class="hl-cyan">help</strong> for available commands.`
            : `Modo cambiado a <strong class="hl-cyan">CLI</strong>. Escribe <strong class="hl-cyan">help</strong> para ver comandos disponibles.`;
        termBody.innerHTML += `
            <div class="term-output">
                <span>${msg}</span>
            </div>
        `;
    } else {
        chatBtn.classList.add('active');
        cliBtn.classList.remove('active');
        promptLabel.textContent = getPromptLabel();
        inputField.placeholder = getAiPlaceholder();
        const greeting = getCurrentLang() === 'en'
            ? `🤖 <strong>Burzum AI Recruiter Assistant:</strong> Hello! I am trained on Gonzalo Lizcano's complete professional record (Electronic Engineer, Software Engineer, FullStack Senior with 4+ years in the Colombian Aerospace Force). Ask me anything about his projects, analysis skills, or availability!`
            : `🤖 <strong>Asistente IA de Reclutamiento Burzum:</strong> ¡Hola! Estoy entrenado con el perfil profesional completo de Gonzalo Lizcano (Ingeniero Electrónico, Ingeniero de Software, FullStack Senior con más de 4 años en la Fuerza Aeroespacial Colombiana). ¡Pregúntame por sus proyectos, análisis, habilidades o disponibilidad!`;
        termBody.innerHTML += `
            <div class="chat-bubble-bot">
                ${greeting}
            </div>
        `;
    }
    termBody.scrollTop = termBody.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
    const termInput = document.getElementById('terminalInput');
    const termBody = document.getElementById('terminalBody');

    if (!termInput || !termBody) return;

    const commands = {
        help: () => getCurrentLang() === 'en'
            ? `Available CLI Commands:
  <span class="hl-cyan">help</span>      - Shows this command list
  <span class="hl-cyan">skills</span>    - Returns senior stack in formatted JSON
  <span class="hl-cyan">projects</span>  - Lists flagship software systems
  <span class="hl-cyan">whoami</span>    - Profile summary (Gonzalo Lizcano // Burzum)
  <span class="hl-cyan">contact</span>   - Displays direct contact info & links
  <span class="hl-cyan">clear</span>     - Clears the terminal screen`
            : `Comandos CLI disponibles:
  <span class="hl-cyan">help</span>      - Muestra esta lista de comandos
  <span class="hl-cyan">skills</span>    - Devuelve el stack senior en formato JSON
  <span class="hl-cyan">projects</span>  - Lista los sistemas de software destacados
  <span class="hl-cyan">whoami</span>    - Resumen de perfil (Gonzalo Lizcano // Burzum)
  <span class="hl-cyan">contact</span>   - Muestra información de contacto y enlaces
  <span class="hl-cyan">clear</span>     - Limpia la pantalla de la terminal`,
        
        skills: () => `{
  "engineer": "Gonzalo Lizcano (Burzum)",
  "roles": ["Electronic Engineer", "Software Engineer", "FullStack Senior"],
  "experience": "+5 years in software analysis and development (4+ years in Colombian Aerospace Force)",
  "backend": ["Python", "FastAPI", "SQLAlchemy", "Pydantic v2", "Pytest", "Clean Architecture"],
  "frontend": ["HTML5", "CSS3", "JavaScript ES6+", "UI/UX Design"],
  "databases": ["SQLite", "PostgreSQL", "SQL Data Modeling"],
  "hardware_systems": ["Embedded Systems", "IoT", "Requirements Engineering"],
  "devops": ["Git/GitHub", "Render", "PythonAnywhere", "Docker", "Linux CLI"]
}`,

        projects: () => getCurrentLang() === 'en'
            ? `Flagship Systems:
1. <span class="hl-cyan">BURZUM BEER V1.1</span> (Fullstack GastroPub ERP | FastAPI | SQLAlchemy | Pytest) -> https://burzum94.pythonanywhere.com/
2. <span class="hl-cyan">BURZUM FLIGHTS V2.0</span> (Airline Operational Platform & SIMFAC Weather | Leaflet.js)`
            : `Sistemas destacados:
1. <span class="hl-cyan">BURZUM BEER V1.1</span> (ERP GastroPub Fullstack | FastAPI | SQLAlchemy | Pytest) -> https://burzum94.pythonanywhere.com/
2. <span class="hl-cyan">BURZUM FLIGHTS V2.0</span> (Plataforma de operaciones aéreas & SIMFAC Weather | Leaflet.js)`,

        whoami: () => getCurrentLang() === 'en'
            ? `Gonzalo Lizcano // Burzum
Senior Electronic & Full Stack Software Engineer with 4+ years of professional experience in the Colombian Aerospace Force. Specialized in software analysis, requirements engineering, clean architecture, and Python/JavaScript/SQL systems.`
            : `Gonzalo Lizcano // Burzum
Ingeniero Electrónico y Full Stack Senior con más de 4 años de experiencia profesional en la Fuerza Aeroespacial Colombiana. Especializado en análisis de software, ingeniería de requerimientos, arquitectura limpia y sistemas en Python/JavaScript/SQL.`,

        contact: () => getCurrentLang() === 'en'
            ? `Want to collaborate or hire Burzum?
- Email: <span class="hl-cyan">lizcanogonzalo2010@gmail.com</span>
- GitHub: <span class="hl-cyan">https://github.com/Burzum94</span>
- LinkedIn: <span class="hl-cyan">https://www.linkedin.com/in/gonzalo-lizcano/</span>
- Status: Available for immediate senior roles.`
            : `¿Quieres colaborar o contratar a Burzum?
- Correo: <span class="hl-cyan">lizcanogonzalo2010@gmail.com</span>
- GitHub: <span class="hl-cyan">https://github.com/Burzum94</span>
- LinkedIn: <span class="hl-cyan">https://www.linkedin.com/in/gonzalo-lizcano/</span>
- Estado: Disponible para roles senior de incorporación inmediata.`
    };

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = termInput.value.trim();
            if (!val) return;

            if (termMode === 'cli') {
                const userLine = document.createElement('div');
                userLine.innerHTML = `<span class="term-prompt">${escapeHtml(getPromptLabel())}</span> ${escapeHtml(val)}`;
                termBody.appendChild(userLine);

                const cmd = val.toLowerCase();
                if (cmd === 'clear') {
                    const clearMsg = getCurrentLang() === 'en'
                        ? `Terminal cleaned. Type <strong class="hl-cyan">help</strong> for available commands.`
                        : `Terminal limpiada. Escribe <strong class="hl-cyan">help</strong> para ver comandos disponibles.`;
                    termBody.innerHTML = `
                        <div class="term-output">
                            <span>${clearMsg}</span>
                        </div>
                    `;
                } else if (commands[cmd]) {
                    const responseDiv = document.createElement('div');
                    responseDiv.className = 'term-output';
                    responseDiv.innerHTML = commands[cmd]();
                    termBody.appendChild(responseDiv);
                } else {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'term-output';
                    const notFound = getCurrentLang() === 'en'
                        ? `Command not recognized: "${escapeHtml(val)}". Type <strong class="hl-cyan">help</strong>.`
                        : `Comando no reconocido: "${escapeHtml(val)}". Escribe <strong class="hl-cyan">help</strong>.`;
                    errorDiv.innerHTML = `<span style="color: #ff5f56;">${notFound}</span>`;
                    termBody.appendChild(errorDiv);
                }
            } else {
                const userBubble = document.createElement('div');
                userBubble.className = 'chat-bubble-user';
                userBubble.textContent = val;
                termBody.appendChild(userBubble);

                const query = val.toLowerCase();
                let botReply = getAdvancedAiResponse(query);

                setTimeout(() => {
                    const botBubble = document.createElement('div');
                    botBubble.className = 'chat-bubble-bot';
                    const aiLabel = getCurrentLang() === 'en' ? 'AI Assistant' : 'Asistente IA';
                    botBubble.innerHTML = `🤖 <strong>${aiLabel}:</strong> ${botReply}`;
                    termBody.appendChild(botBubble);
                    termBody.scrollTop = termBody.scrollHeight;
                }, 400);
            }

            termInput.value = '';
            termBody.scrollTop = termBody.scrollHeight;
        }
    });

    function getAdvancedAiResponse(q) {
        const isEn = getCurrentLang() === 'en';
        if (q.includes('aerospace') || q.includes('fuerza') || q.includes('colombian') || q.includes('fac') || q.includes('military') || q.includes('air force') || q.includes('aeroespacial')) {
            return isEn
                ? `Gonzalo has <strong>4+ years of professional experience in the Colombian Aerospace Force (FAC)</strong>. In this mission-critical environment, he led software analysis, requirements engineering, and process improvement, bridging low-level hardware constraints with robust software solutions.`
                : `Gonzalo tiene <strong>más de 4 años de experiencia profesional en la Fuerza Aeroespacial Colombiana (FAC)</strong>. En este entorno de misión crítica lideró análisis de software, ingeniería de requerimientos y mejora de procesos, conectando restricciones de hardware con soluciones de software robustas.`;
        }
        if (q.includes('experience') || q.includes('years') || q.includes('background') || q.includes('experiencia') || q.includes('trayectoria')) {
            return isEn
                ? `He brings over <strong>5 years of expertise in software analysis and development</strong> combined with his Electronic Engineering degree. This dual hardware-software background enables him to design highly resilient, efficient systems.`
                : `Cuenta con más de <strong>5 años de experiencia en análisis y desarrollo de software</strong>, complementados con su formación como Ingeniero Electrónico. Esta base dual hardware-software le permite diseñar sistemas eficientes y resilientes.`;
        }
        if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('python') || q.includes('sql') || q.includes('javascript') || q.includes('habilidad') || q.includes('tecnolog')) {
            return isEn
                ? `His technical stack is anchored in <strong>Python, FastAPI, SQLAlchemy, Pydantic v2, Pytest, JavaScript, and SQL</strong>. He strictly adheres to Clean Architecture, SOLID principles, and rigorous TDD.`
                : `Su stack técnico se centra en <strong>Python, FastAPI, SQLAlchemy, Pydantic v2, Pytest, JavaScript y SQL</strong>. Aplica de forma rigurosa Arquitectura Limpia, principios SOLID y TDD.`;
        }
        if (q.includes('project') || q.includes('beer') || q.includes('flight') || q.includes('erp') || q.includes('demo') || q.includes('proyecto')) {
            return isEn
                ? `Gonzalo's key projects include:
1. <strong>BURZUM BEER V1.1</strong> (GastroPub ERP with FastAPI & SQLAlchemy) - <a href="https://burzum94.pythonanywhere.com/" target="_blank" rel="noopener" style="color:var(--electric-blue);">Live Demo</a>
2. <strong>BURZUM FLIGHTS V2.0</strong> (Airline Operational Platform with SIMFAC Weather & Leaflet radar).`
                : `Los proyectos clave de Gonzalo incluyen:
1. <strong>BURZUM BEER V1.1</strong> (ERP GastroPub con FastAPI y SQLAlchemy) - <a href="https://burzum94.pythonanywhere.com/" target="_blank" rel="noopener" style="color:var(--electric-blue);">Demo en vivo</a>
2. <strong>BURZUM FLIGHTS V2.0</strong> (Plataforma de operaciones aéreas con SIMFAC Weather y radar Leaflet).`;
        }
        if (q.includes('hire') || q.includes('available') || q.includes('job') || q.includes('contact') || q.includes('email') || q.includes('salary') || q.includes('role') || q.includes('contratar') || q.includes('disponible') || q.includes('correo')) {
            return isEn
                ? `Gonzalo is currently available for roles in <strong>Software Analysis, Software Development, and Senior FullStack Engineering</strong>. You can email him directly at <span class="hl-cyan">lizcanogonzalo2010@gmail.com</span> or connect via LinkedIn!`
                : `Gonzalo está disponible para roles en <strong>Análisis de Software, Desarrollo de Software e Ingeniería FullStack Senior</strong>. Puedes escribirle directamente a <span class="hl-cyan">lizcanogonzalo2010@gmail.com</span> o conectar por LinkedIn.`;
        }
        if (q.includes('analysis') || q.includes('requirements') || q.includes('process') || q.includes('analisis') || q.includes('requerimientos') || q.includes('procesos')) {
            return isEn
                ? `Requirements engineering and software analysis are core strengths of Gonzalo. His military aerospace background taught him how to translate ambiguous operational needs into precise, high-performance technical specifications.`
                : `La ingeniería de requerimientos y el análisis de software son fortalezas clave de Gonzalo. Su experiencia en el entorno aeroespacial militar le enseñó a convertir necesidades operativas ambiguas en especificaciones técnicas precisas y de alto rendimiento.`;
        }
        return isEn
            ? `As an AI Recruiter Assistant, I can confirm Gonzalo is a top-tier Senior FullStack & Electronic Engineer with 4+ years in the Colombian Aerospace Force. Feel free to ask about his <strong>Aerospace experience, Python/SQL stack, flagship projects, or how to contact him at lizcanogonzalo2010@gmail.com</strong>!`
            : `Como asistente IA de reclutamiento, puedo confirmar que Gonzalo es un Ingeniero Electrónico y FullStack Senior de alto nivel con más de 4 años en la Fuerza Aeroespacial Colombiana. Pregúntame por su <strong>experiencia aeroespacial, stack Python/SQL, proyectos destacados o cómo contactarlo en lizcanogonzalo2010@gmail.com</strong>.`;
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }
});

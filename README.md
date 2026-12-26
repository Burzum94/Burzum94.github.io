# Mi_portafolio

Portafolio web personal de **Gonzalo Lizcano (Burzum)**, Ingeniero Electronico y Full Stack Software Engineer.

Este repositorio contiene la version estatica del sitio (HTML, CSS y JavaScript) con un diseno dark/tech orientado a presentar perfil profesional, experiencia, proyectos y canales de contacto.

## Finalidad del repositorio

- Presentar de forma profesional el perfil de Gonzalo Lizcano (experiencia, stack tecnico y enfoque de ingenieria).
- Mostrar proyectos destacados con enlaces a demos/repositorios.
- Facilitar contacto directo para oportunidades laborales o colaboraciones.
- Servir como base mantenible para futuras mejoras del portafolio.

## Composicion del proyecto

- `index.html`  
  Estructura principal del sitio (secciones hero, filosofia, experiencia, proyectos, GitHub, skills, terminal/IA y contacto).

- `styles.css`  
  Sistema visual y estilos responsivos (tema oscuro, layout, componentes, accesibilidad visual/focus states).

- `main.js`  
  Logica de UI: idioma ES/EN, menu movil, reloj UTC, comportamiento de modales, formulario (mailto) y mejoras de interaccion.

- `terminal.js`  
  Terminal interactiva del portafolio con modo CLI y modo chat (asistente de reclutamiento) con respuestas bilingues.

- `github-api.js`  
  Carga de repositorios publicos desde la API de GitHub, con manejo de errores, timeout y cache local (fallback).

- `Gonzalo Lizcano - foto corporativa.jpg`  
  Foto corporativa usada en la seccion principal (hero).

- `HV_Gonzalo_Lizcano AC.pdf`  
  Hoja de vida descargable desde el sitio.

- `README.md`  
  Este documento con la finalidad y composicion del repositorio.

## Secciones del sitio

- **Hero / Presentacion profesional:** foto corporativa, nombre, rol principal y CTAs.
- **Engineering Philosophy:** principios de arquitectura, calidad y rendimiento.
- **Professional Timeline:** experiencia en Fuerza Aeroespacial Colombiana y desarrollo full stack.
- **Featured Projects:** proyectos destacados (Burzum Beer, Burzum Flights).
- **Live GitHub Repos:** repositorios publicos cargados dinamicamente.
- **Technical Arsenal:** habilidades tecnicas y certificaciones.
- **Interactive Terminal & AI Assistant:** CLI y chat para explorar el perfil.
- **Contact:** datos de contacto y formulario (apertura de cliente de correo).

## Tecnologias usadas

- HTML5
- CSS3 (responsive, dark UI)
- JavaScript (vanilla)
- GitHub REST API (repos publicos)
- Leaflet (vista previa de radar/mapa en modal)

## Ejecucion local

Como es un sitio estatico, puedes abrir `index.html` directamente en el navegador.

Recomendado (servidor local simple) para evitar restricciones de navegador en algunos escenarios:

```bash
# Python 3
python -m http.server 8000
```

Luego abre: `http://localhost:8000`

## Notas

- El formulario de contacto usa `mailto:` (abre el cliente de correo del usuario).
- La seccion de GitHub depende de disponibilidad de la API publica de GitHub; si falla, se muestra un fallback.
- El mapa/radar usa Leaflet desde CDN; si no carga el CDN, el sitio muestra un mensaje de fallback.

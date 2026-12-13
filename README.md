# Portafolio · Jonathan Valle

Mi portafolio personal como desarrollador Full Stack: quién soy, los proyectos que he hecho, las tecnologías que uso y un formulario para contactar conmigo.

**Demo:** [portafolio-nine-puce.vercel.app](https://portafolio-nine-puce.vercel.app/)

## Funcionalidades

- **Español e inglés**, con el idioma guardado entre visitas.
- **Modo claro y oscuro**, que también se recuerda.
- **Navegación por secciones**: el menú marca en qué sección estás mientras haces scroll.
- **Proyectos con "Ver más"**: se muestran los 6 primeros y el resto se despliega en la misma página.
- **Formulario de contacto** con validación y avisos al enviar.
- **Descarga del CV** en PDF.
- **Mantiene la posición al recargar** la página, sin saltos.
- **Diseño adaptable** a móvil, tablet y escritorio.

## Tecnologías

- [Angular 17](https://angular.dev/) con componentes standalone
- TypeScript
- CSS por componente
- Bootstrap 5 y Bootstrap Icons
- SweetAlert2 para los avisos del formulario

## Empezar

Necesitas [Node.js](https://nodejs.org/) 18.13 o superior.

```bash
npm install
npm start
```

La web se abre en `http://localhost:4200/`.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm start` | Arranca el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run watch` | Compila en modo desarrollo cada vez que guardas |
| `npm test` | Ejecuta los tests |

## Estructura

```
src/
├── app/
│   ├── components/   # Secciones de la web (header, inicio, sobre mí, proyectos…)
│   ├── i18n/         # Textos en español e inglés
│   ├── models/       # Tipos de los proyectos y las habilidades
│   ├── pipes/        # Pipe de traducción
│   └── services/     # Datos, idioma y tema
├── assets/
│   ├── data/         # proyectos.json y habilidades.json
│   ├── docs/         # CV en PDF
│   ├── icons/        # Favicon
│   └── img/          # Imágenes y portadas de los proyectos
└── environments/     # URL del backend del formulario
```

## Añadir un proyecto

1. Guarda la portada en `src/assets/img/proyectos/`. Usa un nombre en minúsculas y con guiones, en formato `.webp` y a 1600×900 px.
2. Añade el proyecto a `src/assets/data/proyectos.json`. El orden del archivo es el orden en la web.

   ```json
   {
       "titulo_key": "miProyecto_title",
       "imagen": "assets/img/proyectos/mi-proyecto.webp",
       "descripcion_key": "miProyecto_description",
       "github": "https://github.com/JonathanValle12/mi-proyecto",
       "web_site": "https://mi-proyecto.vercel.app/",
       "tecnologias": ["Angular", "TypeScript"]
   }
   ```

3. Añade el título y la descripción en `src/app/i18n/translations.ts`, en español y en inglés, con las mismas claves que en el JSON.

Cuando haya más de 6 proyectos, aparece automáticamente el botón "Ver más proyectos".

## Textos e idiomas

Todos los textos de la web están en `src/app/i18n/translations.ts`. Cada clave tiene que existir en `TRANSLATIONS_ES` y en `TRANSLATIONS_EN`. En los componentes se usan con el pipe `translate`:

```html
<h2>{{ 'aboutMe' | translate }}</h2>
```

## Formulario de contacto

El formulario envía los mensajes a un backend propio. Su URL se configura en `backendUrl`, dentro de `src/environments/environment.ts` (desarrollo) y `src/environments/environment.prod.ts` (producción).

## Despliegue

La web está desplegada en [Vercel](https://vercel.com/).
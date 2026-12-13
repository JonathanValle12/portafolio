export type Language = 'es' | 'en';

export const TRANSLATIONS_ES = {
    // Navegación
    home: 'Inicio',
    aboutMe: 'Sobre mí',
    projects: 'Proyectos',
    skills: 'Habilidades',
    contact: 'Contacto',

    // Portada
    greeting: 'Hola',
    welcome: 'Bienvenido',
    myName: 'Hola, soy',
    mainRole: 'Desarrollador Full Stack',
    description: 'Diseño y desarrollo web centrado en la funcionalidad.',
    availableToWork: 'Disponible para trabajar',
    buttonCV: 'Descargar CV',
    buttonContact: 'Contáctame',

    // Sobre mí
    textAboutMe: 'Sobre mí',
    aboutDescription: 'Desarrollador apasionado por crear soluciones digitales innovadoras',
    titleAboutMe: 'Desarrollador con pasión por la innovación digital',
    textBioAboutMe01: 'Soy Jonathan, un entusiasta del desarrollo web y móvil de Barcelona. Con 22 años y una doble titulación, disfruto creando soluciones digitales innovadoras que combinan funcionalidad y diseño atractivo.',
    textBioAboutMe02: 'Mi objetivo es construir aplicaciones que no solo funcionen perfectamente, sino que también ofrezcan una experiencia de usuario excepcional. Me especializo en tecnologías modernas como React, Node.JS y bases de datos NoSQL.',
    textDescriptionMe: 'Desarrollador Full Stack | React | Node.js | MongoDB',
    location: 'Barcelona, España',
    textLocationMe: 'Institut TIC de Barcelona',

    // Tarjeta de LinkedIn
    connectionsLinkedin: '500+ conexiones',
    textAcercaDeLinkedin: 'Acerca de',
    textDescriptionLinkedin: 'Desarrollador Full Stack apasionado por crear experiencias digitales excepcionales. Especializado en React, Node.js y bases de datos MongoDB. Siempre buscando nuevos desafíos y oportunidades para crecer profesionalmente.',
    textActivityLinkedin: 'Actividad',
    activityLiked: 'Te ha gustado una publicación',
    activityTime2h: 'hace 2 horas',
    textExperienciaLinkedin: 'Experiencia',
    textTimeExperiencie: '+1 año',
    textDegreeTitle: 'Doble titulación',
    textDegreeInstitution: 'Institut TIC de Barcelona',
    textJobPositions: 'Puestos de Desarrollador de Aplicaciones y Desarrollador Web',
    textAvailibity: 'Disponible para trabajar',
    textConnectLinkedin: 'Conectar',
    textMessageLinkedin: 'Mensaje',

    // Proyectos
    selectProjectTitle: 'Selección de trabajos que reflejan mi experiencia.',
    titleProject01: 'Proyecto 01',
    infoProject01: 'Este es un proyecto que se trata de no se que',
    buttonWeb: 'Ver Demo',
    buttonGitHub: 'Ver Código',
    moreButtonProject: 'Ver más proyectos',
    lessButtonProject: 'Ver menos proyectos',

    clonNetflix_title: 'Clon de Netflix',
    clonNetflix_description: 'Réplica de Netflix con datos reales de TMDB: tráilers, fichas con temporadas, búsqueda infinita y perfiles con modo infantil.',
    apiExplorer_title: 'Explorador de APIs Públicas',
    apiExplorer_description: 'Prueba cualquier API pública y alterna entre una vista visual con tarjetas y el JSON original. Guarda las que más uses',
    evaluadorTecnico_title: 'Evaluador Técnico',
    evaluadorTecnico_description: 'Analiza tu CV o portafolio con IA y recibe recomendaciones para mejorar y destacar frente a reclutadores',
    trello_title: 'Trello',
    trello_description: 'Sistema de gestión de tareas similar a Trello con tableros y diferentes vistas.',
    criptoClave_title: 'CRIPTOclave: Contraseñas Seguras',
    criptoClave_description: 'CRIPTOclave crea contraseñas seguras al instante para proteger tus cuentas en línea con combinaciones únicas de caracteres y símbolos.',
    jsGames_title: 'Juegos JavaScript',
    jsGames_description: 'Colección de juegos clásicos desarrollados en JavaScript nativo, implementando mecánicas clave y lógica de juegos sin dependencias externas.',
    clonSpotify_title: 'Clon Spotify',
    clonSpotify_description: 'Clon de Spotify con biblioteca de música y reproducción de canciones por categorías.',

    // Servicios
    toolsAndTechnologiesTitle: 'Tecnologías y herramientas con las que trabajo en mis proyectos.',
    servicesFrontendTitle: 'Desarrollo Frontend',
    servicesFrontendDescription: 'Creación de interfaces de usuario atractivas y responsivas utilizando las últimas tecnologías web.',
    servicesBackendTitle: 'Desarrollo Backend',
    servicesBackendDescription: 'Construcción de APIs robustas y sistemas escalables que potencian aplicaciones modernas.',
    servicesProjectsTitle: 'Gestión de Proyectos',
    servicesProjectsDescription: 'Planificación y ejecución de proyectos digitales con metodologías ágiles para resultados óptimos.',

    // Tecnologías
    language_html_description: 'Marcado web',
    language_css_description: 'Estilos web',
    language_js_description: 'Interactividad web',
    language_react_description: 'Librería de JavaScript',
    language_angular_description: 'Framework de JavaScript',
    language_bootstrap_description: 'Framework de CSS',
    language_sass_description: 'Preprocesador CSS',
    language_tailwindcss_description: 'Framework CSS para desarrollo web ágil',
    language_vite_description: 'Empaquetador de aplicaciones',
    language_node_description: 'Entorno de ejecución de JavaScript',
    language_springboot_description: 'Construcción y aplicaciones ágiles',
    language_python_description: 'Automatización y análisis',
    language_xml_description: 'Estándar para representación de datos',
    language_mongodb_description: 'Base de datos NoSQL',
    language_mysql_description: 'Base de datos SQL',
    language_sql_description: 'Lenguaje para consultas de bases de datos',

    // Contacto
    contactSubtitle: 'Estoy interesado en nuevas oportunidades y proyectos.',
    contactHeader: 'Envíame un mensaje',
    contactParagraph: 'Estoy disponible para nuevas oportunidades y colaboraciones. Envíame un mensaje y te responderé lo antes posible.',
    contactLocation: 'Barcelona, España',
    textLabelName: 'Tu Nombre',
    textLabelEmail: 'Tu Email',
    textLabelMessage: 'Mensaje',
    textPlaceHolderName: 'Escribe tu nombre',
    textPlaceHolderEmail: 'tu@email.com',
    textPlaceHolderMessage: '¿En qué puedo ayudarte?',
    buttonTextEnviarForm: 'Enviar mensaje',

    // Errores del formulario
    errorMessageRequired: 'Campo requerido',
    errorMessageMinLength: 'Mínimo 3 caracteres',
    errorMessageMaxLength: 'Máximo 50 caracteres',
    errorMessageMaxLength2: 'Máximo 300 caracteres',
    errorMessageEmailFormat: 'El formato del email es incorrecto'
}

export const TRANSLATIONS_EN = {
    // Navegación
    home: 'Home',
    aboutMe: 'About me',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',

    // Portada
    greeting: 'Hello',
    welcome: 'Welcome',
    myName: "Hello, I'm",
    mainRole: 'Full Stack Developer',
    description: 'Web design and development focused on functionality.',
    availableToWork: 'Available to Work',
    buttonCV: 'Download CV',
    buttonContact: 'Contact Me',

    // Sobre mí
    textAboutMe: 'About me',
    aboutDescription: 'Developer passionate about creating innovative digital solutions',
    titleAboutMe: 'Developer with a passion for digital innovation',
    textBioAboutMe01: 'I’m Jonathan, a web and mobile development enthusiast from Barcelona. At 22 years old and with a double degree, I enjoy creating innovative digital solutions that combine functionality with attractive design.',
    textBioAboutMe02: 'My goal is to build applications that not only work perfectly but also provide an exceptional user experience. I specialize in modern technologies like React, Node.JS, and NoSQL databases.',
    textDescriptionMe: 'Full Stack Developer | React | Node.js | MongoDB',
    location: 'Barcelona, Spain',
    textLocationMe: 'Barcelona ICT Institute',

    // Tarjeta de LinkedIn
    connectionsLinkedin: '500+ connections',
    textAcercaDeLinkedin: 'About',
    textDescriptionLinkedin: 'Full Stack Developer passionate about creating exceptional digital experiences. Specialized in React, Node.js, and MongoDB databases. Always looking for new challenges and opportunities to grow professionally.',
    textActivityLinkedin: 'Activity',
    activityLiked: 'You liked a post',
    activityTime2h: '2 hours ago',
    textExperienciaLinkedin: 'Experience',
    textTimeExperiencie: '+1 year',
    textDegreeTitle: 'Double Degree',
    textDegreeInstitution: 'Institut TIC of Barcelona',
    textJobPositions: 'Application Developer positions and Web Developer positions',
    textAvailibity: 'Available for work',
    textConnectLinkedin: 'Connect',
    textMessageLinkedin: 'Message',

    // Proyectos
    selectProjectTitle: 'A selection of projects that reflect my experience.',
    titleProject01: 'Project 01',
    infoProject01: "This is a project that is about I don't know what.",
    buttonWeb: 'View Demo',
    buttonGitHub: 'View Code',
    moreButtonProject: 'View more projects',
    lessButtonProject: 'View fewer projects',

    clonNetflix_title: 'Netflix Clone',
    clonNetflix_description: 'Netflix replica with real TMDB data: trailers, detail pages with seasons, infinite search and profiles with a kids mode.',
    apiExplorer_title: 'API Explorer',
    apiExplorer_description: 'Try any public API and switch between a visual view with cards and the original JSON. Save the ones you use most.',
    evaluadorTecnico_title: 'Technical Evaluator',
    evaluadorTecnico_description: 'Analyze your CV or portfolio with AI and get recommendations to improve it and stand out to recruiters.',
    trello_title: 'Trello',
    trello_description: 'Task management system similar to Trello with boards and different views.',
    criptoClave_title: 'CRIPTOclave: Secure Passwords',
    criptoClave_description: 'CRIPTOclave generates secure passwords instantly to protect your online accounts with unique combinations of characters and symbols.',
    jsGames_title: 'JavaScript Games',
    jsGames_description: 'Collection of classic games developed in native JavaScript, implementing key mechanics and game logic without external dependencies.',
    clonSpotify_title: 'Spotify Clone',
    clonSpotify_description: 'Spotify clone with a music library and song playback by categories.',

    // Servicios
    toolsAndTechnologiesTitle: 'Technologies and tools I work with on my projects.',
    servicesFrontendTitle: 'Frontend Development',
    servicesFrontendDescription: 'Creating attractive and responsive user interfaces using the latest web technologies.',
    servicesBackendTitle: 'Backend Development',
    servicesBackendDescription: 'Building robust APIs and scalable systems that power modern applications.',
    servicesProjectsTitle: 'Project Management',
    servicesProjectsDescription: 'Planning and execution of digital projects using agile methodologies for optimal results.',

    // Tecnologías
    language_html_description: 'Web markup',
    language_css_description: 'Web styles',
    language_js_description: 'Web interactivity',
    language_react_description: 'JavaScript library',
    language_angular_description: 'JavaScript framework',
    language_bootstrap_description: 'CSS framework',
    language_sass_description: 'CSS preprocessor',
    language_tailwindcss_description: 'CSS framework for agile web development',
    language_vite_description: 'Application packager',
    language_node_description: 'JavaScript runtime',
    language_springboot_description: 'Agile construction and applications',
    language_python_description: 'Automation and analysis',
    language_xml_description: 'Standard for data representation',
    language_mongodb_description: 'NoSQL database',
    language_mysql_description: 'SQL database',
    language_sql_description: 'Database query language',

    // Contacto
    contactSubtitle: "I'm interested in new opportunities and projects.",
    contactHeader: 'Send me a message',
    contactParagraph: "I'm available for new opportunities and collaborations. Send me a message and I'll get back to you as soon as possible.",
    contactLocation: 'Barcelona, Spain',
    textLabelName: 'Your Name',
    textLabelEmail: 'Your Email',
    textLabelMessage: 'Message',
    textPlaceHolderName: 'Enter your name',
    textPlaceHolderEmail: 'you@example.com',
    textPlaceHolderMessage: 'How can I help you?',
    buttonTextEnviarForm: 'Send message',

    // Errores del formulario
    errorMessageRequired: 'Required field',
    errorMessageMinLength: 'Minimum 3 characters',
    errorMessageMaxLength: 'Maximum 50 characters',
    errorMessageMaxLength2: 'Maximum 300 characters',
    errorMessageEmailFormat: 'Invalid email format'
}

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
    es: TRANSLATIONS_ES,
    en: TRANSLATIONS_EN
};

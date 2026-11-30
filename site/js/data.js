// ── Cloudflare PoC Hub · contenido ──────────────────────────────────────────

const PRODUCTS = [
  {
    id: "waf",
    num: "1.0",
    name: "WAF",
    weight: 25,
    accent: "#F6821F",
    tagline: "Firewall de aplicaciones web en el edge",
    desc: "Managed Rulesets, reglas personalizadas y WAF Attack Score basado en ML.",
    solves: "OWASP Top 10, inyección, XSS, zero-days y exploits conocidos antes de llegar al origen.",
    pitch: "El WAF de Cloudflare bloquea ataques en milisegundos en el edge, con reglas gestionadas que se actualizan solas ante cada zero-day.",
    objectives: [
      "Cloudflare Managed Ruleset y OWASP Core Ruleset",
      "Reglas personalizadas con expresiones (custom rules)",
      "WAF Attack Score: clasificación ML del tráfico (1–99)",
      "Exposed Credential Check y detección de fuga de datos",
      "Acciones: block, challenge, skip, log"
    ]
  },
  {
    id: "bots",
    num: "2.0",
    name: "Bot Management",
    weight: 15,
    accent: "#00C2FF",
    tagline: "Distingue humanos de automatización",
    desc: "Bot Score por ML, verified bots y detección de automatización sin fricción.",
    solves: "Credential stuffing, scraping, hoarding de inventario y fraude automatizado.",
    pitch: "Clasifica cada request con un score de 1 a 99 y detiene bots maliciosos sin captchas para los humanos.",
    objectives: [
      "Bot Score (1 = bot seguro, 99 = humano)",
      "Verified bots y lista de bots permitidos",
      "Definitely automated vs. likely automated",
      "JS Challenge y Cloudflare Turnstile",
      "Super Bot Fight Mode para planes self-serve"
    ]
  },
  {
    id: "api",
    num: "3.0",
    name: "API Shield",
    weight: 20,
    accent: "#FBAD41",
    tagline: "Seguridad positiva para tus APIs",
    desc: "Descubrimiento de endpoints, Schema Validation, rate limiting por endpoint, Sequence Analytics y mTLS.",
    solves: "APIs shadow/zombie, abuso de endpoints, exfiltración de datos y tráfico fuera de contrato.",
    pitch: "API Shield convierte tu esquema OpenAPI en un modelo de seguridad positivo: solo pasa lo que tu API declara.",
    objectives: [
      "API Discovery automático de endpoints",
      "Schema Validation con OpenAPI v3",
      "Rate limiting por endpoint y por sesión",
      "Sequence Analytics: orden esperado de llamadas",
      "mTLS para autenticación de cliente"
    ]
  },
  {
    id: "ddos",
    num: "4.0",
    name: "DDoS Protection",
    weight: 15,
    accent: "#0051C3",
    tagline: "Mitigación automática, siempre activa",
    desc: "Mitigación autónoma L3/L4/L7 en el edge, sin configuración ni ventanas de exposición.",
    solves: "Ataques volumétricos, de protocolo y de capa de aplicación, incluidos los récord mundiales.",
    pitch: "Cada datacenter de Cloudflare mitiga DDoS de forma autónoma: el ataque se absorbe en el edge, no en tu infraestructura.",
    objectives: [
      "Mitigación autónoma L3/L4 (always-on)",
      "HTTP DDoS Attack Protection (L7)",
      "Adaptive DDoS Protection con perfiles por tráfico",
      "Advanced TCP/UDP Protection (Magic Transit)",
      "Sin cobro por mitigación: ancho de banda ilimitado"
    ]
  },
  {
    id: "ratelimit",
    num: "5.0",
    name: "Rate Limiting",
    weight: 10,
    accent: "#F6821F",
    tagline: "Control de abuso por ruta, IP o sesión",
    desc: "Límites granulares por URL, IP, ASN, cookie o cabecera; acciones block, challenge o log.",
    solves: "Fuerza bruta en login, abuso de APIs, scraping agresivo y picos de tráfico malicioso.",
    pitch: "Con Rate Limiting defines exactamente cuántas peticiones aceptas por endpoint — el resto se frena en el edge.",
    objectives: [
      "Contadores por IP, sesión, ASN, JA3/JA4 o cabecera",
      "Reglas con expression y umbrales por periodo",
      "Acciones: block, challenge, managed challenge, log",
      "Complexity-based rate limiting para bots distribuidos",
      "Rate Limiting nativo dentro de API Shield"
    ]
  },
  {
    id: "pageshield",
    num: "6.0",
    name: "Page Shield",
    weight: 8,
    accent: "#00C2FF",
    tagline: "Seguridad del lado del cliente",
    desc: "Monitorea scripts de terceros y conexiones salientes del navegador para detectar Magecart.",
    solves: "Skimming de tarjetas (Magecart), scripts comprometidos de la cadena de suministro y fugas en el cliente.",
    pitch: "Page Shield vigila lo que pasa en el navegador de tu cliente — donde el WAF tradicional no puede ver.",
    objectives: [
      "Inventario y monitor de scripts de terceros",
      "Detección de scripts maliciosos (Magecart)",
      "Connection Monitor: destinos de datos del navegador",
      "Alertas por cambios de script y CSP reporting",
      "Page Shield policies para bloquear scripts"
    ]
  },
  {
    id: "ssl",
    num: "7.0",
    name: "SSL/TLS",
    weight: 7,
    accent: "#FBAD41",
    tagline: "Cifrado gestionado de extremo a extremo",
    desc: "Certificados gestionados (Universal SSL) y modos de cifrado Flexible, Full y Full (Strict).",
    solves: "Tráfico en claro, certificados caducados y configuraciones TLS débiles o incorrectas.",
    pitch: "Cloudflare emite y renueva tus certificados automáticamente — el HTTPS deja de ser una tarea operativa.",
    objectives: [
      "Universal SSL y Advanced Certificate Manager",
      "Modos: Off, Flexible, Full, Full (Strict), Strict (mTLS)",
      "Always Use HTTPS y HSTS",
      "Minimum TLS Version y TLS 1.3",
      "Origin Certificates para cifrar origen ↔ edge"
    ]
  }
];

const QUICK_LINKS = [
  { id: "flashcards", label: "Flashcards", icon: "🃏", color: "#00C2FF", desc: "Repasa conceptos de App Security tarjeta a tarjeta" },
  { id: "quiz", label: "Practice Quiz", icon: "✅", color: "#F6821F", desc: "Preguntas estilo examen con retroalimentación" },
  { id: "progreso", label: "Mi Progreso", icon: "📈", color: "#FBAD41", desc: "Racha de estudio, dominio por producto y puntajes" },
  { id: "labs", label: "Labs", icon: "🧪", color: "#0051C3", desc: "Demos prácticas y topologías paso a paso" }
];

// Portafolios y slugs para el routing (#/<portafolio>/<solucion>)
const PORTFOLIOS = {
  "application-security": { title: "Application Security", accent: "#F6821F" },
  "cloudflare-one": { title: "Cloudflare One · Zero Trust · SASE", accent: "#00C2FF" },
  "network-services": { title: "Network Services", accent: "#FBAD41" },
  "developer-platform": { title: "Developer Platform", accent: "#A78BFA" }
};
const APPSEC = "application-security";

// Portafolios futuros — placeholders "en progreso"
const SOON_PORTFOLIOS = [
  {
    id: "cfone",
    slug: "cloudflare-one",
    title: "Cloudflare One · Zero Trust · SASE",
    short: "Cloudflare One",
    accent: "#00C2FF",
    items: [
      { name: "Access / ZTNA", slug: "access-ztna", objectives: [
        "Acceso a apps internas basado en identidad",
        "Políticas por usuario, dispositivo y postura",
        "App Launcher y acceso self-service",
        "Logs de acceso por identidad"
      ]},
      { name: "Secure Web Gateway", slug: "secure-web-gateway", objectives: [
        "Inspección del tráfico saliente (egress)",
        "Filtrado DNS y HTTP por categorías",
        "Protección contra amenazas web y phishing",
        "Políticas de uso aceptable"
      ]},
      { name: "CASB", slug: "casb", objectives: [
        "Descubrimiento de shadow IT y apps SaaS",
        "Postura de seguridad de aplicaciones SaaS",
        "Detección de permisos excesivos",
        "Alertas por configuraciones riesgosas"
      ]},
      { name: "Email Security", slug: "email-security", objectives: [
        "Protección contra phishing y BEC",
        "Detección de enlaces y adjuntos maliciosos",
        "Integración con Microsoft 365 y Google Workspace",
        "Aislamiento de enlaces con Browser Isolation"
      ]},
      { name: "Data Loss Prevention", slug: "dlp", objectives: [
        "Detección de datos sensibles (PII, tarjetas)",
        "Políticas contra exfiltración",
        "Watermarks en descargas",
        "Integración con Gateway y CASB"
      ]},
      { name: "Browser Isolation", slug: "browser-isolation", objectives: [
        "Navegación remota aislada del endpoint",
        "Protección ante phishing y drive-by",
        "Ejecución de código web fuera del equipo",
        "Políticas por nivel de riesgo del destino"
      ]},
      { name: "Digital Experience Monitoring", slug: "dem", objectives: [
        "Monitoreo de experiencia del usuario final",
        "Salud de la ruta hacia la aplicación",
        "Pruebas sintéticas de disponibilidad",
        "Visibilidad para equipos de soporte"
      ]}
    ]
  },
  {
    id: "net",
    slug: "network-services",
    title: "Network Services",
    short: "Network Services",
    accent: "#FBAD41",
    items: [
      { name: "Magic Transit", slug: "magic-transit", objectives: [
        "Protección DDoS para tu propia red",
        "Anuncio de prefijos vía GRE/anycast",
        "Limpieza del tráfico en el edge",
        "Retorno por túneles al origen"
      ]},
      { name: "Magic WAN", slug: "magic-wan", objectives: [
        "WAN como servicio en el edge",
        "Conecta sitios y VPCs a la red global",
        "Políticas de ruteo por red",
        "Reemplaza MPLS tradicional"
      ]},
      { name: "Magic Firewall", slug: "magic-firewall", objectives: [
        "Firewall de red stateful en el edge",
        "Políticas L3/L4 por IP, puerto y geografía",
        "Detección de intrusiones (IDS)",
        "Reglas gestionadas por Cloudflare"
      ]},
      { name: "Cloudflare Tunnel", slug: "cloudflare-tunnel", objectives: [
        "Conecta orígenes sin exponer la IP",
        "Túnel saliente: cero conexiones entrantes",
        "Acceso a apps y redes privadas",
        "Integración nativa con Zero Trust"
      ]},
      { name: "Load Balancing", slug: "load-balancing", objectives: [
        "Distribución por geografía y latencia",
        "Health checks y failover automático",
        "Pools multi-origen y multi-nube",
        "Steering por sesión (sticky)"
      ]},
      { name: "Cloudflare DNS", slug: "cloudflare-dns", objectives: [
        "DNS autoritativo anycast global",
        "Respuestas en ~11 ms promedio",
        "DNSSEC incluido de fábrica",
        "Secondary DNS y transferencias de zona"
      ]}
    ]
  },
  {
    id: "dev",
    slug: "developer-platform",
    title: "Developer Platform",
    short: "Developer Platform",
    accent: "#A78BFA",
    items: [
      { name: "Workers AI", slug: "workers-ai", objectives: [
        "Inferencia de modelos en la red global",
        "Modelos open source listos para usar",
        "Pago por uso, sin GPUs que administrar",
        "Integración nativa con Workers"
      ]},
      { name: "AI Gateway", slug: "ai-gateway", objectives: [
        "Observabilidad de llamadas a LLMs",
        "Caché y rate limiting para IA",
        "Fallback entre proveedores de modelos",
        "Control de costos y uso"
      ]},
      { name: "Workers", slug: "workers", objectives: [
        "Serverless en más de 330 ciudades",
        "Arranque en frío casi nulo",
        "Workflows, Queues y Durable Objects",
        "Despliegue global en segundos"
      ]},
      { name: "Pages", slug: "pages", objectives: [
        "Sitios full stack con Git",
        "Previews por cada pull request",
        "Funciones serverless integradas",
        "CDN global incluida"
      ]},
      { name: "R2 · KV", slug: "r2-kv", objectives: [
        "Almacenamiento de objetos sin egress fees",
        "Key-value global de baja latencia",
        "Compatible con la API de S3",
        "Datos cerca del usuario"
      ]},
      { name: "D1", slug: "d1", objectives: [
        "Base de datos SQL serverless",
        "Basada en SQLite",
        "Réplicas de lectura globales",
        "Integración directa con Workers"
      ]},
      { name: "Images · Stream", slug: "media", objectives: [
        "Optimización y redimensionado de imágenes",
        "Video on demand y en vivo",
        "Entrega global optimizada",
        "Pago por uso"
      ]}
    ]
  }
];

// Mapa del portafolio completo (connectivity cloud). Cada producto: [etiqueta, ruta, estado opcional]
const CLOUD_MAP = {
  areas: [
    { id: "sase", title: "SASE & Workspace Security", status: "soon", accent: "#00C2FF", items: [
      ["ZTNA · Access", "cloudflare-one/access-ztna"], ["SWG · Gateway", "cloudflare-one/secure-web-gateway"],
      ["CASB", "cloudflare-one/casb"], ["Email Security", "cloudflare-one/email-security"],
      ["Data Loss Prevention", "cloudflare-one/dlp"], ["Remote Browser Isolation", "cloudflare-one/browser-isolation"],
      ["Digital Experience Monitoring", "cloudflare-one/dem"]
    ]},
    { id: "app", title: "App Security & Performance", status: "live", accent: "#F6821F", items: [
      ["WAF", "application-security/waf"], ["Bot Management", "application-security/bots"],
      ["API Shield", "application-security/api"], ["DDoS L7", "application-security/ddos"],
      ["Rate Limiting", "application-security/ratelimit"], ["Page Shield", "application-security/pageshield"],
      ["SSL/TLS", "application-security/ssl"], ["Load Balancing · CDN · DNS", "network-services/load-balancing", "soon"]
    ]},
    { id: "dev", title: "Developer Services", status: "soon", accent: "#A78BFA", items: [
      ["Workers AI · inferencia", "developer-platform/workers-ai"], ["AI Gateway", "developer-platform/ai-gateway"],
      ["Workers · serverless", "developer-platform/workers"], ["Pages · full stack", "developer-platform/pages"],
      ["R2 · KV · storage", "developer-platform/r2-kv"], ["D1 · SQL", "developer-platform/d1"],
      ["Images · Stream", "developer-platform/media"]
    ]}
  ],
  network: { title: "Network Services", status: "soon", accent: "#FBAD41", items: [
    ["NaaS · Magic WAN", "network-services/magic-wan"], ["FWaaS · Magic Firewall", "network-services/magic-firewall"],
    ["L3/L4 DDoS · Magic Transit", "network-services/magic-transit"], ["Cloudflare Tunnel", "network-services/cloudflare-tunnel"],
    ["Smart Routing · Argo", null], ["IDS / IPS", null]
  ]}
};

const NAV_TOP = [
  { id: "inicio", label: "Inicio", color: "#F6821F" },
  { id: "portafolio", label: "Portafolio", color: "#00C2FF" },
  { id: "learning", label: "Learning Center", color: "#A78BFA" }
];

const NAV_EXTRA = [
  { id: "pruebas", label: "Pruebas de seguridad", color: "#35D07F" }
];

// ── Learning Center: conceptos técnicos base (no son productos) ──────────────
// cf: productos del portafolio donde aplica el concepto; las páginas de producto
// muestran "Conceptos base" a partir de estas rutas.
const LEARNING = {
  cats: [
    { id: "proxies", icon: "🔁", title: "Proxies", desc: "Quién habla en nombre de quién: el cliente, el servidor o un intermediario." },
    { id: "edge", icon: "🌐", title: "Redes y edge", desc: "Cómo llega el tráfico a la red de Cloudflare y por qué es rápido." },
    { id: "dnstls", icon: "🔐", title: "DNS y TLS", desc: "Cómo se resuelve tu dominio y cómo se cifra cada tramo de la conexión." },
    { id: "websec", icon: "🛡️", title: "Seguridad web", desc: "Capas OSI, DDoS L3/L4 vs L7, OWASP Top 10.", soon: true },
    { id: "zt", icon: "🧭", title: "Zero Trust", desc: "VPN vs ZTNA, SWG y cómo funciona un túnel.", soon: true }
  ],
  concepts: [
    {
      id: "proxy", cat: "proxies", icon: "🔁", title: "Reverse Proxy vs Forward Proxy", level: "básico", mins: 5, scene: "proxy",
      tldr: "Los dos son intermediarios. El <b>forward proxy</b> representa a los <b>clientes</b> (tus empleados salen a Internet a través de él). El <b>reverse proxy</b> representa a los <b>servidores</b> (Internet entra a tu aplicación a través de él). Cloudflare es ambos.",
      how: "Un proxy termina la conexión de un lado y abre una nueva del otro, así que puede inspeccionar, filtrar, cachear o bloquear lo que pasa. En el <b>forward proxy</b> el sitio de destino ve la IP del proxy, no la del empleado: protege y controla a los usuarios. En el <b>reverse proxy</b> el visitante solo ve la IP del proxy, nunca la de tu origen: protege y acelera a los servidores.",
      compare: { head: ["", "Forward proxy", "Reverse proxy"], rows: [
        ["Representa a", "Los clientes (usuarios, dispositivos)", "Los servidores (tu aplicación)"],
        ["Dirección del tráfico", "Saliente · de tu red hacia Internet", "Entrante · de Internet hacia tu origen"],
        ["Quién queda oculto", "La IP del usuario", "La IP del origen"],
        ["Casos típicos", "Filtrar web, DLP, bloquear phishing, controlar SaaS", "WAF, CDN/caché, DDoS, balanceo, TLS"],
        ["En Cloudflare", "Gateway (SWG) con WARP o PAC file", "La red de Cloudflare frente a tu sitio (nube naranja)"]
      ]},
      cf: [
        { label: "🛡️ WAF", route: "application-security/waf" }, { label: "🌊 DDoS L7", route: "application-security/ddos" },
        { label: "🤖 Bot Management", route: "application-security/bots" }, { label: "🔒 SSL/TLS", route: "application-security/ssl" },
        { label: "🧭 Secure Web Gateway", route: "cloudflare-one/secure-web-gateway" }
      ],
      faq: [
        { q: "Si Cloudflare es reverse proxy, ¿cómo sabe mi servidor la IP real del visitante?", a: "Cloudflare la envía en el header <code>CF-Connecting-IP</code> (y en <code>X-Forwarded-For</code>). Tu servidor o tus logs deben leer ese header en lugar de la IP de la conexión." },
        { q: "¿Una VPN es un forward proxy?", a: "Se parecen: ambos sacan el tráfico del usuario por otro punto. La diferencia es que un SWG como Gateway inspecciona y aplica políticas por petición (categorías, DLP, malware); una VPN tradicional solo da acceso a la red." },
        { q: "¿Mi origen sigue expuesto si alguien conoce su IP?", a: "Sí, el reverse proxy solo te protege si el tráfico pasa por él. Permite solo las IPs de Cloudflare en tu firewall o usa Cloudflare Tunnel para que el origen no acepte conexiones directas." }
      ],
      related: ["dnsproxy", "sslmodes"]
    },
    {
      id: "anycast", cat: "edge", icon: "📡", title: "Anycast y CDN", level: "intermedio", mins: 6, scene: "anycast",
      tldr: "Con <b>anycast</b>, la <b>misma IP</b> se anuncia desde todos los data centers de Cloudflare y cada usuario llega al más cercano. Ese PoP cercano guarda en <b>caché</b> tu contenido: la primera petición va a tu origen (MISS) y las siguientes se responden ahí mismo (HIT).",
      how: "Cloudflare anuncia sus prefijos de IP por <b>BGP</b> desde más de 330 ciudades. Los routers de Internet eligen la ruta más corta, así que un usuario en CDMX llega al PoP de CDMX y uno en Madrid al de Madrid, aunque los dos usen la misma IP. Si un PoP se apaga, retira su anuncio y el tráfico se va solo al siguiente más cercano. Con <b>unicast</b>, en cambio, una IP vive en un solo lugar: todos viajan hasta ahí, y un ataque DDoS se concentra en ese único punto.",
      compare: { head: ["", "Unicast", "Anycast"], rows: [
        ["Una IP vive en", "Un solo servidor o data center", "Todos los PoPs a la vez"],
        ["Latencia", "Depende de qué tan lejos estés", "Baja: llegas al PoP más cercano"],
        ["Si falla el sitio", "Se cae el servicio (o failover manual por DNS)", "BGP redirige al siguiente PoP en segundos"],
        ["Ante un DDoS", "Todo el ataque pega en un punto", "El ataque se reparte entre cientos de PoPs"],
        ["Caché", "Sin caché cerca del usuario", "Cada PoP cachea y responde HIT localmente"]
      ]},
      cf: [
        { label: "🌊 DDoS L7", route: "application-security/ddos" }, { label: "🛡️ WAF", route: "application-security/waf" },
        { label: "🗂 Cloudflare DNS", route: "network-services/cloudflare-dns" }, { label: "🧱 Magic Transit", route: "network-services/magic-transit" },
        { label: "⚖️ Load Balancing", route: "network-services/load-balancing" }
      ],
      faq: [
        { q: "¿Anycast es lo mismo que Load Balancing?", a: "No. Anycast decide a <b>qué PoP de Cloudflare</b> llega el usuario. Load Balancing decide a <b>cuál de tus orígenes</b> manda Cloudflare la petición después. Se complementan." },
        { q: "¿El PoP más cercano siempre es el más cercano geográficamente?", a: "Casi siempre, pero quien decide es BGP: es la ruta más corta en la red, que depende de los acuerdos de tu ISP. Por eso a veces un usuario sale por un PoP de otra ciudad." },
        { q: "¿Qué pasa cuando cambio mi sitio y la caché tiene la versión vieja?", a: "La caché respeta el TTL (Cache-Control o Edge Cache TTL). Si necesitas el cambio ya, haces un <b>purge</b> por URL, tag, prefijo o todo, y se propaga a toda la red en segundos." }
      ],
      related: ["dnsproxy", "proxy"]
    },
    {
      id: "ports", cat: "edge", icon: "🔌", title: "Puertos de red compatibles", level: "básico", mins: 4, scene: "ports",
      tldr: "El proxy de Cloudflare (nube naranja) solo atiende <b>13 puertos HTTP/HTTPS</b>: 80 y 443 más 11 alternos. En 10 de esos alternos <b>no hay caché</b> por defecto. Cualquier otro puerto (SSH 22, MySQL 3306…) no pasa por el proxy: va en <b>DNS-only</b> o con <b>Spectrum</b>.",
      how: "Cuando un registro está proxied, Cloudflare escucha en su red anycast solo en los puertos HTTP y HTTPS soportados y reenvía ese tráfico a tu origen. En los puertos estándar (80, 443) y en 8080 aplica caché; en los alternos (2052, 2053, 2082, 2083, 2086, 2087, 2095, 2096, 8880, 8443) proxea pero <b>sin caché</b>, salvo que un cliente Enterprise la active con una cache rule. Para otros puertos tienes dos caminos: poner el subdominio en <b>gris</b> para que vaya directo al origen, o configurar <b>Spectrum</b>, que soporta todos los puertos (todos los puertos TCP/UDP solo en Enterprise). Si quieres aceptar únicamente 80 y 443, el Cloudflare Managed Ruleset tiene una regla para bloquear los demás.",
      ref: [
        { label: "HTTP soportados", cls: "http", items: ["80", "8080", "8880", "2052", "2082", "2086", "2095"] },
        { label: "HTTPS soportados", cls: "https", items: ["443", "2053", "2083", "2087", "2096", "8443"] },
        { label: "Soportados, pero sin caché", cls: "nocache", items: ["2052", "2053", "2082", "2083", "2086", "2087", "2095", "2096", "8880", "8443"],
          note: "Enterprise puede activar la caché en estos puertos con una cache rule." }
      ],
      compare: { head: ["Puerto", "¿Pasa por el proxy?", "¿Caché?", "Qué hacer"], rows: [
        ["80 · 443", "✅ Sí", "✅ Sí", "Lo ideal: puertos estándar"],
        ["8080", "✅ Sí (HTTP)", "✅ Sí", "Funciona como el 80"],
        ["10 alternos (ver arriba)", "✅ Sí", "❌ No (Enterprise: cache rule)", "Útil para paneles o APIs que no se cachean"],
        ["Otros (22, 3306, 25…)", "❌ No", "—", "DNS-only (gris) o Spectrum: SSH, MySQL, SMTP…"]
      ]},
      cf: [
        { label: "🛡️ WAF (regla de puertos)", route: "application-security/waf" }, { label: "🗂 Cloudflare DNS", route: "network-services/cloudflare-dns" },
        { label: "🚇 Cloudflare Tunnel", route: "network-services/cloudflare-tunnel" }, { label: "🔐 Access / ZTNA", route: "cloudflare-one/access-ztna" }
      ],
      faq: [
        { q: "Un escáner dice que la IP de Cloudflare tiene puertos abiertos que yo no uso, ¿es un riesgo?", a: "No es tu servidor: por la naturaleza de la red anycast, las IPs de Cloudflare son compartidas y atienden otros productos y clientes en esos puertos, así que herramientas como Netcat o los escáneres los ven abiertos. Ese tráfico no llega a tu origen. Para temas de compliance, revisa el Trust Hub de Cloudflare con tu account team." },
        { q: "¿Cómo acepto solo 80 y 443 y bloqueo los demás puertos?", a: "En planes de pago, activa en el <b>Cloudflare Managed Ruleset</b> la regla <code>…664ed6fe</code> <i>Anomaly:Port - Non Standard Port (not 80 or 443)</i>, que viene desactivada por defecto. Bloquea en capa 7 las peticiones HTTP/HTTPS a puertos no estándar antes de que lleguen al origen." },
        { q: "Tengo SSH en el puerto 22, ¿lo puedo poner detrás de Cloudflare?", a: "No con la nube naranja: el 22 no es un puerto HTTP. Puedes dejarlo en DNS-only (expuesto), usar <b>Spectrum</b> o, mejor para acceso de empleados, <b>Cloudflare Tunnel + Access</b>, que publica SSH sin abrir puertos en tu servidor." },
        { q: "¿Hay casos donde solo funcionan 80 y 443?", a: "Sí: el tráfico HTTP/HTTPS en los data centers de China para dominios con China Network solo usa 80 y 443. Además, Cloudflare Access no soporta números de puerto en las URLs protegidas: los quita de la petición." }
      ],
      source: { label: "Cloudflare Docs · Network ports", url: "https://developers.cloudflare.com/fundamentals/reference/network-ports/" },
      related: ["dnsproxy", "anycast"]
    },
    {
      id: "dnsproxy", cat: "dnstls", icon: "🟠", title: "DNS proxied vs DNS-only", level: "básico", mins: 5, scene: "dnsproxy",
      tldr: "La <b>nube naranja</b> (proxied) hace que tu dominio responda con IPs de Cloudflare: el tráfico pasa por WAF, caché y DDoS, y tu IP de origen queda oculta. La <b>nube gris</b> (DNS-only) responde con la IP real del origen: Cloudflare solo resuelve el nombre y el tráfico va directo, sin protección.",
      how: "Cuando alguien busca <code>www.ejemplo.com</code>, Cloudflare DNS responde. Si el registro está <b>proxied 🟠</b>, devuelve una IP anycast de Cloudflare: la conexión llega al edge, que aplica tus reglas y luego abre su propia conexión a tu origen (reverse proxy). Si está en <b>DNS-only ⚪</b>, devuelve la IP real: Cloudflare ya no ve ese tráfico y cualquiera que conozca la IP puede atacar tu servidor directamente.",
      compare: { head: ["", "⚪ DNS-only", "🟠 Proxied"], rows: [
        ["La consulta DNS responde", "La IP real de tu origen", "Una IP anycast de Cloudflare"],
        ["El tráfico pasa por Cloudflare", "No, va directo al origen", "Sí, por el edge"],
        ["WAF, caché, DDoS L7, Bots", "No aplican", "Sí aplican"],
        ["IP del origen", "Pública", "Oculta"],
        ["Úsalo para", "MX, SSH, VPN, puertos no HTTP", "Sitios y APIs web (HTTP/HTTPS)"]
      ]},
      cf: [
        { label: "🗂 Cloudflare DNS", route: "network-services/cloudflare-dns" }, { label: "🛡️ WAF", route: "application-security/waf" },
        { label: "🌊 DDoS L7", route: "application-security/ddos" }, { label: "🤖 Bot Management", route: "application-security/bots" },
        { label: "🚇 Cloudflare Tunnel", route: "network-services/cloudflare-tunnel" }
      ],
      faq: [
        { q: "¿Por qué mi registro MX no se puede poner en naranja?", a: "El proxy de Cloudflare es para tráfico HTTP/HTTPS. El correo (SMTP) y otros protocolos no pasan por él, así que esos registros van en DNS-only. Para tráfico TCP/UDP arbitrario existe Spectrum." },
        { q: "Ya puse la nube naranja, ¿mi origen está totalmente oculto?", a: "No siempre: la IP puede filtrarse por un subdominio en gris, un registro MX en el mismo servidor o el historial de DNS. Permite solo IPs de Cloudflare en el firewall del origen, o usa Cloudflare Tunnel." },
        { q: "¿Proxied funciona en cualquier puerto?", a: "Solo en los puertos HTTP/HTTPS soportados (por ejemplo 80, 8080, 443, 8443 y algunos más). Otros puertos necesitan DNS-only o Spectrum." }
      ],
      related: ["proxy", "anycast"]
    },
    {
      id: "dnssetup", cat: "dnstls", icon: "🧭", title: "Migrar el DNS a Cloudflare (DNS setups)", level: "intermedio", mins: 8,
      tldr: "Para usar Cloudflare como DNS hay cuatro formas de configurar la zona. La más común, y la única en planes Free y Pro, es el <b>setup Full (primario)</b>: Cloudflare pasa a ser el DNS autoritativo de tu dominio y lo activas cambiando los <b>nameservers</b> en tu registrar. Las otras (<b>Partial/CNAME</b>, <b>Zone transfers</b> y <b>Subdomain</b>) existen para cuando el cliente no puede o no quiere mover todo su DNS.",
      how: "Cada dominio tiene <b>nameservers autoritativos</b>: los servidores que responden cuáles son sus registros (A, CNAME, MX, TXT…). El <b>registrar</b> (donde compraste el dominio) le dice al mundo cuáles son esos nameservers. En un setup Full, agregas el dominio a Cloudflare, copias o revisas los registros y cambias en el registrar los nameservers por los dos que asigna Cloudflare. Cuando el cambio se propaga, la zona pasa a <b>Active</b> y Cloudflare responde todas las consultas DNS desde su red anycast. Si no puedes cambiar los nameservers, el setup <b>Partial</b> mantiene tu DNS actual y solo apunta algunos subdominios a Cloudflare con un CNAME.",
      setups: [
        { id: "full", name: "Primary setup (Full)", badge: "más común · todos los planes", plan: "Free, Pro, Business y Enterprise",
          desc: "Cloudflare es tu DNS primario: administras todos los registros en Cloudflare y cambias los nameservers en el registrar.",
          nodes: [["🏷️", "Registrar", "NS → lynn / riya.ns.cloudflare.com"], ["☁️", "Cloudflare DNS", "todos los registros"], ["🟠", "Proxy por registro", "nube naranja o gris"]], arrows: ["delega", "responde"],
          used: "La gran mayoría de los dominios. Es lo recomendado: todo el DNS y la configuración viven en Cloudflare.",
          note: ["ok", "Habilita todas las funciones de Cloudflare sobre la zona, incluido DNSSEC gestionado por Cloudflare."] },
        { id: "partial", name: "CNAME setup (Partial)", plan: "Business y Enterprise",
          desc: "Mantienes tu proveedor DNS actual y solo haces proxy de subdominios específicos, apuntándolos a Cloudflare con un CNAME.",
          nodes: [["🏷️", "Registrar", "NS → tu proveedor actual"], ["🗂", "Tu DNS actual", "www CNAME → www.ejemplo.com.cdn.cloudflare.net"], ["☁️", "Cloudflare", "proxy solo de esos subdominios"]], arrows: ["delega", "CNAME"],
          used: "Clientes que no pueden cambiar sus nameservers (políticas internas, otro equipo administra el DNS) pero quieren WAF, CDN y DDoS en algunos sitios.",
          note: ["info", "Hay que verificar la propiedad de la zona con un registro TXT en el DNS actual. El apex (ejemplo.com) no se puede apuntar con CNAME en la mayoría de los proveedores."] },
        { id: "transfer", name: "Zone transfers", plan: "Enterprise",
          desc: "Cloudflare y otro proveedor DNS sirven juntos toda la zona; los registros se copian entre ellos con AXFR o IXFR.",
          nodes: [["🗂", "DNS primario", "Cloudflare u otro proveedor"], ["🔄", "AXFR / IXFR", "transferencia de zona"], ["☁️", "DNS secundario", "también responde consultas"]], arrows: ["copia", "sirve"],
          used: "Empresas que quieren dos proveedores DNS al mismo tiempo para mayor disponibilidad y tolerancia a fallas.",
          note: ["info", "Cloudflare puede ser el primario o el secundario. Con Cloudflare como secundario, los registros se administran en el otro proveedor."] },
        { id: "subdomain", name: "Subdomain setup", plan: "Enterprise",
          desc: "Administras un subdominio delegado (blog.ejemplo.com) como una zona separada, incluso en otra cuenta.",
          nodes: [["🌐", "Zona padre", "ejemplo.com (Full o Partial)"], ["➡️", "NS de blog", "delegación del subdominio"], ["☁️", "Zona hija", "blog.ejemplo.com · otra config o cuenta"]], arrows: ["delega", "administra"],
          used: "Organizaciones grandes donde cada equipo o filial administra su propio subdominio con su propia configuración.",
          note: ["info", "Una zona hija Partial no se puede colgar de una zona padre Full o Secondary; el resto de combinaciones sí."] }
      ],
      compare: { head: ["Setup", "Plan", "Quién es el DNS autoritativo", "Cambias nameservers"], rows: [
        ["Primary (Full)", "Todos", "Cloudflare", "✅ Sí, en el registrar"],
        ["CNAME (Partial)", "Business · Enterprise", "Tu proveedor actual", "❌ No, solo agregas CNAMEs"],
        ["Zone transfers", "Enterprise", "Cloudflare + otro proveedor", "Ambos proveedores como NS"],
        ["Subdomain", "Enterprise", "Una zona por subdominio", "Delegas solo el subdominio"]
      ]},
      steps: [
        { title: "Revisa tu DNS actual antes de migrar",
          desc: "Identifica quién es hoy tu DNS autoritativo y exporta los registros de tu proveedor actual (normalmente como archivo de zona BIND). Anota los críticos: <b>apex</b>, <b>www</b> y los de <b>correo</b> (MX, SPF, DKIM, DMARC).",
          cmds: [
            { label: "Nameservers actuales · macOS / Linux", cmd: "dig ns ejemplo.com +short", expect: "Los nameservers de tu proveedor actual" },
            { label: "Nameservers actuales · Windows", cmd: "nslookup -type=ns ejemplo.com 1.1.1.1", expect: "Los mismos nameservers" }
          ] },
        { title: "Agrega el dominio a Cloudflare",
          desc: "En el dashboard: <b>Domains → Onboard a domain</b>, escribe el apex (<code>ejemplo.com</code>), elige cómo agregar los registros (<b>quick scan</b> o importar el archivo de zona) y selecciona el plan." },
        { title: "Revisa los registros DNS",
          desc: "El quick scan no garantiza encontrar todos los registros: compáralos con tu exportación. Revisa el apex, los subdominios (<code>www</code>, <code>api</code>…) y los de correo. Los registros de <b>correo y verificación de terceros</b> van en <b>DNS only</b>; los de tus sitios web, en <b>Proxied</b>. Si activas la zona con registros faltantes, los visitantes verán errores <code>DNS_PROBE_FINISHED_NXDOMAIN</code>." },
        { title: "Desactiva DNSSEC en el registrar",
          desc: "Si tu dominio tiene <b>DNSSEC</b> activo, desactívalo en el registrar <b>antes</b> de cambiar los nameservers. Si no, los resolvers validarán las respuestas de Cloudflare contra las llaves del proveedor anterior y el dominio dejará de resolver." },
        { title: "Cambia los nameservers en el registrar",
          desc: "Copia los dos nameservers que te asignó Cloudflare (están en el onboarding y en la página <b>Overview</b> de la zona). En el registrar, borra los nameservers actuales y agrega los de Cloudflare <b>escritos exactamente igual</b>. Si no sabes cuál es tu registrar, búscalo en <code>lookup.icann.org</code>." },
        { title: "Verifica que la zona esté Active",
          desc: "El cambio puede tardar hasta 24 horas. Cuando la zona esté <b>Active</b> recibirás un correo y la verás así en <b>Domains</b>. Compruébalo también desde la terminal:",
          cmds: [
            { label: "macOS / Linux", cmd: "dig ns ejemplo.com @1.1.1.1 +short", expect: "Los nameservers de Cloudflare (por ejemplo <code>lynn.ns.cloudflare.com</code> y <code>riya.ns.cloudflare.com</code>)" },
            { label: "macOS / Linux · otro resolver", cmd: "dig ns ejemplo.com @8.8.8.8 +short", expect: "Los mismos nameservers de Cloudflare" },
            { label: "Windows", cmd: "nslookup -type=ns ejemplo.com 1.1.1.1", expect: "Los nameservers de Cloudflare" },
            { label: "Registrar (whois)", cmd: "whois ejemplo.com | grep -i \"name server\"", expect: "El registrar ya publica los nameservers de Cloudflare" }
          ] },
        { title: "Vuelve a activar DNSSEC, ahora en Cloudflare",
          desc: "En <b>DNS → Settings</b> activa DNSSEC y copia el registro <b>DS</b> que te da Cloudflare en tu registrar. Así el dominio queda protegido otra vez contra suplantación de respuestas DNS." }
      ],
      cf: [
        { label: "🗂 Cloudflare DNS", route: "network-services/cloudflare-dns" }, { label: "🛡️ WAF", route: "application-security/waf" },
        { label: "🌊 DDoS L7", route: "application-security/ddos" }, { label: "⚖️ Load Balancing", route: "network-services/load-balancing" }
      ],
      faq: [
        { q: "¿Hay downtime al migrar el DNS?", a: "No, si los registros están completos antes de cambiar los nameservers. Durante la propagación algunos resolvers preguntarán al proveedor anterior y otros a Cloudflare: si ambos responden lo mismo, nadie lo nota. Por eso conviene no borrar la zona del proveedor anterior hasta que la de Cloudflare esté <b>Active</b>." },
        { q: "¿Qué pasa con el correo?", a: "El correo depende de los registros <b>MX</b> y de SPF, DKIM y DMARC (TXT). Si faltan en Cloudflare al cambiar los nameservers, se deja de recibir correo. Deben ir en <b>DNS only</b>: el proxy de Cloudflare es solo para tráfico HTTP/HTTPS." },
        { q: "El cliente no puede cambiar sus nameservers, ¿puede usar Cloudflare?", a: "Sí, con el <b>CNAME setup (Partial)</b> en planes Business o Enterprise: mantiene su DNS actual y apunta con CNAME solo los subdominios que quiere proteger. En Free y Pro el único setup disponible es Full." },
        { q: "¿Puedo usar la zona mientras está en Pending?", a: "No se recomienda para producción. Cloudflare puede responder consultas de zonas Pending en sus nameservers asignados, pero hay riesgos, sobre todo si no usas <b>zone holds</b>." },
        { q: "Mi zona sigue en Pending Nameserver Update después de 24 horas, ¿qué reviso?", a: "Que los nameservers en el registrar estén escritos exactamente como los asignó Cloudflare, que no quede ningún nameserver del proveedor anterior y que DNSSEC esté desactivado en el registrar." }
      ],
      source: [
        { label: "Cloudflare Docs · DNS setups", url: "https://developers.cloudflare.com/dns/zone-setups/" },
        { label: "Cloudflare Docs · Full setup", url: "https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/" }
      ],
      related: ["dnsproxy", "anycast", "sslmodes"]
    },
    {
      id: "sslmodes", cat: "dnstls", icon: "🔒", title: "Modos de encriptación SSL/TLS", level: "intermedio", mins: 7,
      tldr: "El <b>modo de encriptación</b> de tu zona controla <b>dos conexiones</b>: visitante ↔ Cloudflare y Cloudflare ↔ origen, y si Cloudflare <b>valida el certificado</b> de tu origen. Por defecto se usa <b>Automatic SSL/TLS</b>, que aplica el modo más seguro que soporta tu servidor. Si lo configuras a mano, Cloudflare recomienda <b>Full</b> o, mejor aún, <b>Full (strict)</b>.",
      how: "Como reverse proxy, Cloudflare está en medio de cada petición, así que hay dos conexiones y pueden intervenir dos certificados: el <b>edge certificate</b> (visitante ↔ Cloudflare), que Cloudflare emite gratis con Universal SSL, y el <b>origin certificate</b> (Cloudflare ↔ tu servidor). El modo decide si la conexión 2 va en HTTP o HTTPS y si ese certificado del origen se valida. En la API el ajuste se llama <code>ssl</code> y sus valores son <code>off</code>, <code>flexible</code>, <code>full</code>, <code>strict</code> y <code>origin_pull</code>; para aplicarlo solo a ciertos hostnames se usa una <b>configuration rule</b>.",
      modes: [
        { id: "auto", name: "Automatic SSL/TLS", badge: "recomendado · default", leg1: "https", leg2: "auto",
          desc: "Cloudflare escanea tu origen y aplica el modo más seguro que tu servidor soporta. Las mejoras se aplican de forma gradual.",
          used: "Cualquier sitio. Es el valor por defecto y nunca cambia a un modo menos seguro.",
          note: ["info", "El SSL/TLS Recommender visita tu sitio por HTTP y HTTPS (user agent Cloudflare-SSLDetector), compara el contenido y sube de modo empezando con el 1% del tráfico y en pasos de 10%. Si falla la conexión al origen, revierte de inmediato."] },
        { id: "origin_pull", name: "Strict (SSL-Only Origin Pull)", api: "origin_pull", leg1: "any", leg2: "valid",
          desc: "Siempre cifra entre Cloudflare y tu origen (HTTPS), aunque la petición del visitante no esté cifrada (HTTP). Acepta certificados de Cloudflare Origin CA o de una CA de confianza.",
          used: "Orígenes que solo deben recibir HTTPS con certificado válido, sin importar cómo llegue el visitante.",
          note: ["ok", "La conexión al origen siempre va cifrada y validada, incluso si el visitante entró por HTTP."] },
        { id: "strict", name: "Full (strict)", api: "strict", leg1: "https", leg2: "valid",
          desc: "Cifra entre Cloudflare y tu origen si la petición usa HTTPS, y valida el certificado: debe ser de Cloudflare Origin CA o de una CA de confianza (ej. Let's Encrypt).",
          used: "Orígenes con un certificado válido: de una CA pública o un Origin Certificate gratuito de Cloudflare.",
          note: ["ok", "Nadie puede hacerse pasar por tu origen: si el certificado no es válido, vencido o de otro hostname, Cloudflare no se conecta y responde 526."] },
        { id: "full", name: "Full", api: "full", leg1: "https", leg2: "novalid",
          desc: "Cifra entre Cloudflare y tu origen si la petición usa HTTPS. No valida el certificado: acepta cualquiera, incluido uno autofirmado.",
          used: "Orígenes con certificados autofirmados o inválidos.",
          note: ["warn", "Un atacante puede suplantar tu origen e interceptar el tráfico: va cifrado, pero lo puede aceptar otro servidor."] },
        { id: "flexible", name: "Flexible", api: "flexible", leg1: "https", leg2: "http",
          desc: "Cifra entre tus visitantes y Cloudflare si la petición usa HTTPS. No cifra entre Cloudflare y tu origen.",
          used: "Orígenes que no soportan TLS. Cloudflare recomienda mejorar el origen en cuanto sea posible.",
          note: ["warn", "El visitante ve el candado, pero el tramo a tu origen viaja en texto claro. Si tu origen redirige HTTP → HTTPS, se forma un loop de redirecciones."] },
        { id: "off", name: "Off (no seguro)", api: "off", leg1: "http", leg2: "http",
          desc: "No cifra el tráfico entre visitantes, Cloudflare ni tu origen. Todo va en HTTP en texto claro.",
          used: "No se recomienda para ningún sitio en producción.",
          note: ["bad", "Cualquiera en la red puede leer o modificar el tráfico, y los navegadores marcan el sitio como “No seguro”."] }
      ],
      compare: { head: ["Modo", "Visitante ↔ Cloudflare", "Cloudflare ↔ origen", "Valida el cert del origen"], rows: [
        ["Off", "🔓 HTTP", "🔓 HTTP", "—"],
        ["Flexible", "🔒 HTTPS (o HTTP)", "🔓 HTTP", "—"],
        ["Full", "🔒 HTTPS (o HTTP)", "Mismo protocolo que el visitante", "❌ No (acepta autofirmado)"],
        ["Full (strict)", "🔒 HTTPS (o HTTP)", "Mismo protocolo que el visitante", "✅ Sí (CA pública u Origin CA)"],
        ["Strict (SSL-Only Origin Pull)", "🔒 HTTPS o HTTP", "🔒 Siempre HTTPS", "✅ Sí"],
        ["Automatic SSL/TLS", "🔒 HTTPS", "El más seguro que soporte tu origen", "Según el modo aplicado"]
      ]},
      extras: {
        title: "🔐 Certificados y funciones de SSL/TLS",
        intro: "SSL/TLS está disponible en todos los planes. Estas son las piezas que complementan al modo de encriptación:",
        items: [
          { icon: "🌐", name: "Edge certificate", desc: "Cifra visitante ↔ Cloudflare. Cloudflare lo emite y renueva gratis con <b>Universal SSL</b>." },
          { icon: "🖥️", name: "Origin certificate", desc: "Cifra Cloudflare ↔ tu servidor. Puede ser de una CA pública o un <b>Origin CA</b> gratuito de Cloudflare; es lo que valida Full (strict)." },
          { icon: "🌳", name: "Total TLS", desc: "Universal SSL cubre el apex y el primer nivel de subdominios. Total TLS emite certificados automáticamente para hostnames proxied en <b>cualquier nivel</b> (ej. <code>api.dev.ejemplo.com</code>)." },
          { icon: "🪪", name: "Delegated DCV", desc: "Antes de emitir un certificado, la CA verifica que controlas el dominio. Si tu DNS no está en Cloudflare, delegas esa validación para que las <b>renovaciones sean automáticas</b>." },
          { icon: "⚙️", name: "Custom TLS settings", desc: "Define la <b>versión mínima de TLS</b> que deben usar los visitantes y <b>restringe los cipher suites</b> para cumplir requisitos de compliance (ej. PCI)." },
          { icon: "🏷️", name: "Cloudflare for SaaS", desc: "Extiende SSL/TLS y la seguridad de Cloudflare a los <b>dominios propios de tus clientes</b> (custom o vanity domains)." }
        ]
      },
      cf: [
        { label: "🔒 SSL/TLS", route: "application-security/ssl" }, { label: "🔌 API Shield (mTLS)", route: "application-security/api" },
        { label: "🗂 Cloudflare DNS", route: "network-services/cloudflare-dns" }
      ],
      faq: [
        { q: "Mi sitio entra en un loop de redirecciones al activar Flexible, ¿por qué?", a: "Tu origen redirige HTTP → HTTPS, pero en Flexible Cloudflare siempre le habla en HTTP, así que la redirección se repite sin fin (ERR_TOO_MANY_REDIRECTS). La solución es instalar un certificado en el origen y usar Full (strict)." },
        { q: "No tengo certificado en mi servidor, ¿cómo llego a Full (strict)?", a: "Genera un <b>Origin Certificate</b> gratuito en el dashboard de Cloudflare, instálalo en el servidor y cambia el modo a Full (strict). Es un certificado en el que solo confía Cloudflare, ideal para la conexión 2." },
        { q: "¿Qué significa el error 526?", a: "Que estás en Full (strict) y el certificado del origen no es válido: vencido, autofirmado o con otro hostname. Cloudflare prefiere no conectarse antes que hacerlo de forma insegura." },
        { q: "Si mi certificado de origen vence, ¿Automatic SSL/TLS me baja a Full para que no se caiga?", a: "No. Automatic SSL/TLS <b>nunca cambia a un modo menos seguro</b>: si estás en Full (strict) y el certificado vence, sigue en Full (strict). Mantener válido el certificado del origen es tu responsabilidad." },
        { q: "¿Cuál es la diferencia entre Full (strict) y Strict (SSL-Only Origin Pull)?", a: "En Full (strict) Cloudflare usa el mismo protocolo que el visitante: si entró por HTTP, va al origen por HTTP. En <b>Strict (SSL-Only Origin Pull)</b> siempre va por HTTPS validado al origen, aunque el visitante haya entrado por HTTP." },
        { q: "¿Puedo usar un modo distinto para un solo subdominio?", a: "Sí, con una <b>configuration rule</b> puedes cambiar el modo de encriptación para hostnames específicos en lugar de toda la zona." }
      ],
      source: [
        { label: "Cloudflare Docs · Encryption modes", url: "https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/" },
        { label: "Cloudflare Docs · SSL/TLS", url: "https://developers.cloudflare.com/ssl/" }
      ],
      related: ["proxy", "dnsproxy"]
    }
  ]
};

const FLASHCARDS = [
  { product: "waf", q: "¿Qué significa un WAF Attack Score de 2?", a: "Tráfico casi seguramente malicioso. El score va de 1 a 99: 1–20 ataque, 21–50 probable ataque, 51–80 probable limpio, 81–99 limpio." },
  { product: "waf", q: "¿Qué es un Managed Ruleset?", a: "Un conjunto de reglas mantenido por Cloudflare (ej. Cloudflare Managed y OWASP Core) que se actualiza automáticamente ante nuevas amenazas." },
  { product: "waf", q: "¿Qué hace la acción 'skip' en una regla del WAF?", a: "Omite fases o reglas específicas para el tráfico que coincide — útil para excluir falsos positivos sin desactivar la regla global." },
  { product: "waf", q: "¿Qué es Exposed Credential Check?", a: "Detección de login con credenciales filtradas en brechas conocidas; permite alertar o forzar verificación adicional." },
  { product: "bots", q: "¿Qué es el Bot Score?", a: "Un puntaje ML de 1 a 99 por request: 1 = casi seguro bot, 99 = casi seguro humano. Disponible como cf.bot_management.score." },
  { product: "bots", q: "¿Qué son los verified bots?", a: "Bots legítimos verificados por Cloudflare (Googlebot, Bingbot, Stripe…) que puedes permitir explícitamente con cf.verified_bot_category." },
  { product: "bots", q: "¿Qué es Cloudflare Turnstile?", a: "Alternativa al CAPTCHA sin fricción: valida humanos sin rompecabezas, con señales del navegador y ML." },
  { product: "api", q: "¿Qué hace Schema Validation en API Shield?", a: "Bloquea requests que no cumplen el esquema OpenAPI v3 del endpoint: método, ruta, parámetros y tipos. Es un modelo de seguridad positiva." },
  { product: "api", q: "¿Qué es Sequence Analytics?", a: "Aprende el orden esperado de llamadas a la API (ej. login → carrito → pago) y detecta desviaciones indicativas de abuso." },
  { product: "api", q: "¿Para qué sirve mTLS en API Shield?", a: "Autenticar al cliente por certificado: solo clientes con cert válido pueden llamar endpoints sensibles (B2B, partners)." },
  { product: "ddos", q: "¿La mitigación DDoS de Cloudflare requiere configuración?", a: "No para L3/L4/L7 base: es autónoma y always-on en el edge. Las reglas adaptativas ajustan sensibilidad según tu tráfico normal." },
  { product: "ratelimit", q: "¿Qué es complexity-based rate limiting?", a: "Cuenta requests por características del tráfico (no solo IP) para frenar bots distribuidos que rotan direcciones." },
  { product: "pageshield", q: "¿Qué detecta Page Shield?", a: "Scripts de terceros maliciosos o comprometidos en el navegador del usuario — ataques tipo Magecart que el WAF no ve." },
  { product: "ssl", q: "Diferencia entre Full y Full (Strict):", a: "Full cifra origen↔edge pero acepta cert autofirmado; Full (Strict) exige cert válido de CA confiable en el origen. Strict es lo recomendado." },
  { product: "waf", q: "¿Qué es el cf-ray?", a: "Identificador único de cada request (ej. 9abc…-MEX). Sirve para encontrar el evento exacto en Security Events." }
];

const QUIZ = [
  {
    product: "waf",
    q: "Un cliente recibe un WAF Attack Score de 15 en un request. ¿Qué indica?",
    opts: [
      "Tráfico limpio con alta confianza",
      "Tráfico probablemente automatizado",
      "Tráfico clasificado como ataque por el modelo ML",
      "Un score de bot, no del WAF"
    ],
    answer: 2,
    why: "El WAF Attack Score mide malicia del contenido: 1–20 = ataque. El Bot Score es otra señal."
  },
  {
    product: "api",
    q: "¿Qué capacidad de API Shield bloquea requests que no cumplen el contrato OpenAPI?",
    opts: ["Sequence Analytics", "Schema Validation", "Endpoint Discovery", "mTLS"],
    answer: 1,
    why: "Schema Validation aplica un modelo positivo: solo pasa lo que el esquema OpenAPI declara."
  },
  {
    product: "bots",
    q: "Tu cliente quiere permitir Googlebot pero bloquear scrapers. ¿Qué combinación usarías?",
    opts: [
      "Bloquear todo tráfico con Bot Score < 99",
      "Permitir cf.verified_bot_category y desafiar scores bajos",
      "Desactivar Bot Management y usar solo el WAF",
      "Rate limiting a 1 req/min para todos"
    ],
    answer: 1,
    why: "Verified bots identifica bots buenos; el Bot Score bajo marca la automatización maliciosa."
  },
  {
    product: "ddos",
    q: "¿Qué afirmación sobre DDoS Protection es correcta?",
    opts: [
      "Requiere activar reglas manualmente durante un ataque",
      "Solo protege capa 7 con planes Enterprise",
      "La mitigación L3/L4/L7 es autónoma y always-on en el edge",
      "Cobra por GB de tráfico mitigado"
    ],
    answer: 2,
    why: "La mitigación es autónoma en cada datacenter, sin config inicial ni cobro por mitigación."
  },
  {
    product: "ratelimit",
    q: "Un ataque de fuerza bruta al login usa 50,000 IPs distintas. ¿Qué técnica lo frena mejor?",
    opts: [
      "Rate limiting por IP con umbral bajo",
      "Complexity-based rate limiting por características de sesión",
      "Bloqueo geográfico",
      "Aumentar el umbral del WAF"
    ],
    answer: 1,
    why: "Con IPs rotativas, contar por IP no sirve: hay que contar por huella/características de sesión."
  },
  {
    product: "pageshield",
    q: "¿Qué tipo de ataque detecta principalmente Page Shield?",
    opts: [
      "Inyección SQL en el backend",
      "DDoS volumétrico",
      "Scripts maliciosos de terceros tipo Magecart en el navegador",
      "Credential stuffing"
    ],
    answer: 2,
    why: "Page Shield opera del lado del cliente: monitorea scripts y conexiones del navegador."
  },
  {
    product: "ssl",
    q: "¿Qué modo SSL/TLS exige un certificado válido de CA en el origen?",
    opts: ["Flexible", "Full", "Full (Strict)", "Off"],
    answer: 2,
    why: "Full (Strict) valida la cadena de confianza del cert del origen. Full acepta autofirmados."
  },
  {
    product: "waf",
    q: "Ejecutaste una prueba XSS y quieres mostrar el bloqueo en el dashboard. ¿Qué usas para encontrarlo?",
    opts: [
      "El ID de la regla solamente",
      "El cf-ray de la respuesta, en Security Events",
      "Los logs del servidor de origen",
      "El HTML de la página de bloqueo"
    ],
    answer: 1,
    why: "cf-ray identifica el request de forma única: lo buscas en Security Events y ves regla, score y acción."
  }
];

const LABS = [
  {
    id: "lab-waf",
    title: "WAF: del ataque al bloqueo",
    product: "waf",
    accent: "#F6821F",
    goal: "Poner <code>acmecorp.cloudflarepocs.com</code> detrás de Cloudflare, comprobar que funciona como reverse proxy, crear una custom rule y ver cómo el WAF bloquea un ataque y registra el evento por su Ray ID.",
    reqs: "La zona <code>cloudflarepocs.com</code> en Cloudflare con el registro <code>acmecorp</code> (A → 34.174.4.16), el Managed Ruleset desplegado y una terminal con <code>dig</code> y <code>curl</code>.",
    steps: [
      { title: "Activar el proxy de Cloudflare: de DNS only a Proxied",
        desc: "En <b>DNS → Records</b>, edita el registro <code>acmecorp.cloudflarepocs.com</code> (tipo A → <code>34.174.4.16</code>) y cambia <b>Proxy status</b> de <b>DNS only</b> (nube gris) a <b>Proxied</b> (nube naranja). Guarda.",
        compare: {
          before: { label: "⚪ DNS only · sin protección", items: ["El DNS responde la IP real del servidor: <code>34.174.4.16</code>", "El tráfico va directo al origen: sin WAF, caché ni protección DDoS", "Cualquiera que conozca la IP puede atacar el servidor"] },
          after: { label: "🟠 Proxied · reverse proxy", items: ["El DNS responde IPs anycast de Cloudflare", "Todo el tráfico pasa por el edge: aplican WAF, caché y DDoS", "La IP <code>34.174.4.16</code> queda oculta"] }
        },
        learn: "dnsproxy",
        note: "Es un solo clic y no requiere cambios en el servidor. Desde este momento Cloudflare es el reverse proxy del sitio." },
      { title: "Validar que el tráfico ya pasa por Cloudflare",
        desc: "Abre <code>https://acmecorp.cloudflarepocs.com</code> en el navegador y confirma que carga. Luego compruébalo desde la terminal:",
        cmds: [
          { label: "¿Qué IP responde el DNS?", cmd: "dig +short acmecorp.cloudflarepocs.com", expect: "Antes: <code>34.174.4.16</code> · Ahora: IPs de Cloudflare (por ejemplo <code>104.21.x.x</code> o <code>172.67.x.x</code>)" },
          { label: "¿Quién responde la petición?", cmd: "curl -sI https://acmecorp.cloudflarepocs.com", expect: "Headers <code>server: cloudflare</code> y <code>cf-ray: …</code>" },
          { label: "¿A qué IP se conecta curl?", cmd: "curl -sv -o /dev/null https://acmecorp.cloudflarepocs.com 2>&1 | grep -i connected", expect: "<code>Connected to acmecorp.cloudflarepocs.com (IP de Cloudflare)</code>, no <code>34.174.4.16</code>" }
        ],
        learn: "proxy",
        note: "Si <code>dig</code> todavía muestra la IP real, espera unos minutos a que expire el TTL en tu resolver. Puedes comparar las IPs contra la lista pública en cloudflare.com/ips." },
      { title: "Crear y validar una custom rule: Challenge Contact Requests",
        desc: "En <b>Security → WAF → Custom rules</b>, crea una regla con esta configuración:",
        config: [
          ["Rule name", "Challenge Contact Requests"],
          ["Cuando coincida", "Field <b>URI Path</b> · Operator <b>equals</b> · Value <code>/contact/</code>"],
          ["Expresión", "<code>(http.request.uri.path eq \"/contact/\")</code>"],
          ["Acción", "<b>Managed Challenge</b>"],
          ["Orden", "<b>First</b>: se evalúa antes que las demás custom rules"],
          ["Estado", "<b>Active</b> (por defecto aparece en Disabled: cámbialo antes de guardar)"]
        ],
        usecase: "El formulario de contacto recibe spam y envíos automáticos de bots. Con <b>Managed Challenge</b>, Cloudflare evalúa las señales del visitante: a una persona normalmente la deja pasar sin fricción (o con un clic), mientras que un bot o script no puede resolverlo. No hay que tocar el formulario ni agregar un CAPTCHA en el código, y el resto del sitio no se ve afectado.",
        cmds: [
          { label: "En el navegador", cmd: "https://acmecorp.cloudflarepocs.com/contact/", expect: "Aparece la verificación de Cloudflare y luego la página de contacto" },
          { label: "Desde un script · curl (macOS / Linux)", cmd: "curl -sI https://acmecorp.cloudflarepocs.com/contact/", expect: "<code>HTTP/2 403</code> con el header <code>cf-mitigated: challenge</code>" },
          { label: "Desde un script · PowerShell (Windows)", cmd: "Invoke-WebRequest -Uri \"https://acmecorp.cloudflarepocs.com/contact/\" -Method HEAD", output: "Invoke-WebRequest: Response status code does not indicate success: 403 (Forbidden).", expect: "Error <b>403 (Forbidden)</b>: PowerShell no puede resolver el challenge" },
          { label: "Otra ruta no se ve afectada · curl (macOS / Linux)", cmd: "curl -sI https://acmecorp.cloudflarepocs.com/", expect: "<code>HTTP/2 200</code>" },
          { label: "Otra ruta no se ve afectada · PowerShell (Windows)", cmd: "(Invoke-WebRequest -Uri \"https://acmecorp.cloudflarepocs.com/\" -Method HEAD).StatusCode", expect: "<code>200</code>" }
        ],
        note: "Muestra el evento en Security Events (acción Managed Challenge) y el contador <i>Total requests matched</i> de la regla. Pregunta clave: ¿por qué challenge y no block? Porque así no pierdes a los clientes reales." },
      { title: "Crear y validar una rate limiting rule en /services/safes/",
        desc: "En <b>Security → WAF → Rate limiting rules</b>, crea una regla con esta configuración:",
        config: [
          ["Rule name", "Rate limiting rules"],
          ["Cuando coincida", "Field <b>URI Path</b> · Operator <b>contains</b> · Value <code>/services/safes/</code>"],
          ["Expresión", "<code>(http.request.uri.path contains \"/services/safes/\")</code>"],
          ["Contar por", "<b>IP</b> · ✔ <i>Also apply rate limiting to cached assets</i>"],
          ["Límite", "Más de <b>5 requests</b> por <b>1 minute</b>"],
          ["Acción", "<b>Block</b> · respuesta <i>Default Cloudflare rate limiting response</i> · código <b>429</b>"],
          ["Comportamiento", "<b>Block for the selected duration</b> · Duration <b>1 minute</b>"],
          ["Orden / Estado", "<b>First</b> · <b>Active</b>"]
        ],
        usecase: "Un endpoint sensible, como <code>/services/safes/</code>, es llamado en bucle por scripts: scraping de información, enumeración o fuerza bruta que satura el origen. La regla cuenta las peticiones de cada IP: un usuario normal nunca llega a 5 por minuto, pero un script sí, y en cuanto pasa el límite recibe <b>429</b> durante 1 minuto sin que esas peticiones lleguen a tu servidor. Al marcar <i>cached assets</i>, el límite aplica aunque la respuesta venga de la caché.",
        cmds: [
          { label: "curl · macOS / Linux (Terminal)", cmd: 'for i in {1..10}; do curl -svo /dev/null "https://acmecorp.cloudflarepocs.com/services/safes/" 2>&1 | grep "< HTTP.* "; done',
            output: "< HTTP/2 200\n< HTTP/2 200\n< HTTP/2 200\n< HTTP/2 200\n< HTTP/2 200\n< HTTP/2 429\n< HTTP/2 429\n< HTTP/2 429\n< HTTP/2 429\n< HTTP/2 429",
            expect: "Las primeras 5 responden <code>200</code> (o el código normal de la ruta) y desde la 6ª <code>429</code>. Después de 1 minuto el contador se reinicia." },
          { label: "PowerShell · Windows", cmd: "for (($i = 0); $i -lt 10; $i++) { try { $Response = Invoke-WebRequest -Uri \"https://acmecorp.cloudflarepocs.com/services/safes/\"; $StatusCode = $Response.StatusCode } catch { $StatusCode = $_.Exception.Response.StatusCode.value__ }; \"#$i - $(Get-Date -Format \"yyyy-MM-dd HH:mm:ss\") - $StatusCode\" }",
            output: "#0 - 2026-11-28 10:15:02 - 200\n#1 - 2026-11-28 10:15:02 - 200\n#2 - 2026-11-28 10:15:02 - 200\n#3 - 2026-11-28 10:15:02 - 200\n#4 - 2026-11-28 10:15:02 - 200\n#5 - 2026-11-28 10:15:03 - 429\n#6 - 2026-11-28 10:15:03 - 429\n#7 - 2026-11-28 10:15:03 - 429\n#8 - 2026-11-28 10:15:03 - 429\n#9 - 2026-11-28 10:15:03 - 429",
            expect: "Mismo resultado: 5 × <code>200</code> y luego <code>429</code>. En PowerShell usa este comando; el de curl/bash no funciona ahí." }
        ],
        note: "En la regla, muestra <i>Requests over the limit</i> y en Security Events los eventos con acción Block · 429. El contador es por data center y aproximado: puede dejar pasar alguna petición extra antes del primer 429." },
      { title: "Activar el Cloudflare Managed Ruleset y bloquear el acceso a /.git/",
        desc: "El sitio simula un error muy común: el repositorio <b>git</b> quedó publicado en el servidor web, así que cualquiera puede leer <code>/.git/secrets.txt</code> con credenciales. Primero compruébalo con el ruleset apagado y después actívalo:",
        compare: {
          before: { label: "⚪ Managed Ruleset apagado", items: ["<code>/.git/secrets.txt</code> responde <b>200</b>", "Se ven las credenciales: <code>USERNAME=acmeadmin</code> · <code>PASSWORD=#Super.Secret-5+</code>", "La petición llega directo al origen"] },
          after: { label: "🛡️ Managed Ruleset activado", items: ["La misma URL responde <b>403</b>", "Cloudflare bloquea en el edge el acceso a archivos sensibles", "El origen no recibe la petición y los secretos no salen"] }
        },
        config: [
          ["Dónde", "<b>Security → Settings</b>"],
          ["Ruleset", "<b>Cloudflare managed ruleset</b> → activa el toggle"],
          ["Cubre", "Web application exploits · DDoS attacks · Bot traffic"],
          ["Recomendación", "Habilita las reglas cuyas tags correspondan a tu stack tecnológico"]
        ],
        usecase: "Un desarrollador subió por error la carpeta <code>.git</code> (o un <code>.env</code>, un backup) al servidor. Los atacantes escanean Internet buscando exactamente esas rutas para robar credenciales y código fuente. Con el <b>Cloudflare Managed Ruleset</b>, reglas mantenidas por Cloudflare bloquean esos accesos conocidos sin tocar el servidor, mientras el equipo borra la carpeta y rota las credenciales.",
        cmds: [
          { label: "En el navegador", cmd: "https://acmecorp.cloudflarepocs.com/.git/secrets.txt", expect: "Antes: se ven el usuario y la contraseña · Después: página de bloqueo de Cloudflare (403)" },
          { label: "curl · macOS / Linux (Terminal)", cmd: "curl -s -o /dev/null -w \"%{http_code}\\n\" https://acmecorp.cloudflarepocs.com/.git/secrets.txt", expect: "Antes: <code>200</code> · Después: <code>403</code>" },
          { label: "PowerShell · Windows", cmd: "try { (Invoke-WebRequest -Uri \"https://acmecorp.cloudflarepocs.com/.git/secrets.txt\").StatusCode } catch { $_.Exception.Response.StatusCode.value__ }", expect: "Antes: <code>200</code> · Después: <code>403</code>" }
        ],
        note: "Haz la prueba primero con el ruleset apagado para que el cliente vea las credenciales expuestas: ese es el impacto. Luego actívalo y repite. Abre el evento en Security Events para mostrar qué regla lo bloqueó. Aclara que el WAF es una capa extra: igual hay que borrar <code>.git</code> del servidor y rotar las credenciales." },
      { title: "Crear y validar una response rule: Block tech header leak",
        desc: "Ahora en otro servidor: un <b>Windows Server con IIS y PHP</b> expuesto a Internet en <code>server.cloudflarepocs.com</code>. Sus respuestas revelan exactamente qué software y versión usa. Asegúrate de que su registro DNS esté en <b>Proxied</b> (paso 1) y crea en <b>Security → Security rules → Response rules</b> esta regla:",
        compare: {
          before: { label: "⚠️ Sin response rule", items: ["Responde <b>200</b> con la página de IIS", "<code>server: Microsoft-IIS/10.0</code>", "<code>x-powered-by: PHP/8.4.28</code> · <code>x-powered-by: ASP.NET</code>", "Un atacante sabe qué versiones buscar en bases de CVEs"] },
          after: { label: "🛡️ Con response rule activa", items: ["Cloudflare revisa la <b>respuesta</b> del origen antes de entregarla", "Si trae el header <code>x-powered-by</code>, la bloquea", "El visitante recibe <b>403</b> con tu página HTML personalizada", "Las versiones del servidor nunca llegan al cliente"] }
        },
        config: [
          ["Rule name", "Block tech header leak"],
          ["Expresión", "<code>(http.host eq \"server.cloudflarepocs.com\" and any(http.response.headers.names[*] == \"x-powered-by\"))</code>"],
          ["Acción", "<b>Block</b> · response type <b>Custom HTML</b> · código <b>403</b> · Response body: tu página HTML de bloqueo"],
          ["Orden", "<b>Custom</b> · después de <i>Cloudflare Managed Response Firewall Default</i>"],
          ["Estado", "<b>Active</b> (por defecto aparece en Disabled: cámbialo antes de guardar)"]
        ],
        usecase: "Un servidor legacy (aquí IIS + PHP) anuncia su software y versión en cada respuesta. Esa información le dice a un atacante exactamente qué exploits probar. Las <b>response rules</b> actúan sobre lo que <b>responde el origen</b>, no sobre la petición: Cloudflare detecta la fuga de información y la detiene en el edge, sin tocar la configuración del servidor. Es el mismo motor que usa el <b>Managed Response Firewall</b> de Cloudflare para frenar respuestas con datos filtrados (como en php2shell).",
        cmds: [
          { label: "curl · macOS / Linux (Terminal)", cmd: "curl -sI https://server.cloudflarepocs.com/", output: "HTTP/2 200\nserver: Microsoft-IIS/10.0\nx-powered-by: PHP/8.4.28\nx-powered-by: ASP.NET", expect: "Antes: <code>200</code> con los headers de arriba · Después: <code>HTTP/2 403</code> y ya no aparecen <code>server: Microsoft-IIS</code> ni <code>x-powered-by</code>" },
          { label: "PowerShell · Windows", cmd: "try { $r = Invoke-WebRequest -Uri \"https://server.cloudflarepocs.com/\" -Method Head; $r.StatusCode; $r.Headers[\"Server\"]; $r.Headers[\"X-Powered-By\"] } catch { $_.Exception.Response.StatusCode.value__ }", expect: "Antes: <code>200</code>, <code>Microsoft-IIS/10.0</code> y <code>PHP/8.4.28, ASP.NET</code> · Después: <code>403</code>" },
          { label: "En el navegador", cmd: "https://server.cloudflarepocs.com/", expect: "Antes: la página de bienvenida de IIS · Después: tu página HTML de bloqueo" }
        ],
        note: "Primero muestra el <code>curl -sI</code> con la regla en Disabled: el cliente ve su stack expuesto. Luego actívala y repite. Este ejemplo bloquea toda la respuesta para que el efecto sea evidente; en producción lo habitual es <b>quitar</b> esos headers con una Response Header Transform Rule y dejar pasar la página (es la otra variante que muestra la simulación de Response Rules)." },
    ]
  },
  {
    id: "lab-bots",
    title: "Bot Management: bloquear bots automatizados",
    product: "bots",
    accent: "#00C2FF",
    goal: "Crear una regla con el <b>Bot Score</b> que bloquee el tráfico automatizado con certeza (score 1), sin afectar a los bots verificados ni a los recursos estáticos, y comprobar que curl y PowerShell quedan bloqueados mientras el navegador pasa.",
    reqs: "<code>acmecorp.cloudflarepocs.com</code> en <b>Proxied</b> (lab de WAF, paso 1), Bot Management habilitado en la zona y una terminal con <code>curl</code> o PowerShell.",
    steps: [
      { title: "Crear y validar una regla de bots: Mitigate definite bot traffic",
        desc: "En <b>Security → Security rules → Custom rules</b>, crea una regla a partir del template <i>Mitigate definite bot traffic</i> con esta configuración:",
        compare: {
          before: { label: "⚪ Sin la regla", items: ["<code>/hellobots</code> responde <b>200</b> a cualquiera", "Scripts, scrapers y herramientas automáticas llegan al origen", "Cloudflare ya calcula el Bot Score, pero nadie actúa con él"] },
          after: { label: "🤖 Con la regla activa", items: ["curl y PowerShell reciben <b>403</b> con la página de bloqueo de Cloudflare", "El navegador de una persona sigue entrando normal", "Googlebot y otros verified bots no se ven afectados"] }
        },
        config: [
          ["Rule name", "Mitigate definite bot traffic [Template]"],
          ["Cuando coincida", "<b>Bot Score</b> equals <code>1</code> · And <b>Verified Bot</b> desactivado · And <b>Serves Static Resource</b> desactivado · And <b>URI Path</b> contains <code>/hellobots</code>"],
          ["Expresión", "<code>(cf.bot_management.score eq 1 and not cf.bot_management.verified_bot and not cf.bot_management.static_resource and http.request.uri.path contains \"/hellobots\")</code>"],
          ["Acción", "<b>Block</b> · response type <i>Default Cloudflare WAF block page</i> · código <b>403</b>"],
          ["Orden", "<b>Custom</b> · después de <i>Challenge Contact Requests</i>"],
          ["Estado", "<b>Active</b>"]
        ],
        usecase: "Un endpoint (aquí <code>/hellobots</code>) recibe tráfico de scripts y herramientas automáticas: scraping, credential stuffing o abuso de inventario. Un <b>Bot Score de 1</b> significa que Cloudflare está seguro de que es automatizado, así que bloquearlo no afecta a personas reales. La regla excluye a los <b>verified bots</b> (como Googlebot, para no dañar el SEO) y a los <b>recursos estáticos</b> (imágenes, CSS, JS), que suelen pedir herramientas legítimas.",
        cmds: [
          { label: "curl · macOS / Linux (Terminal)", cmd: "curl -I \"https://acmecorp.cloudflarepocs.com/hellobots/\"", output: "HTTP/2 403\ndate: Sat, 28 Nov 2026 18:27:56 GMT\ncontent-type: text/html; charset=UTF-8\nx-frame-options: SAMEORIGIN\nreferrer-policy: same-origin\nserver: cloudflare\ncf-ray: 8f1c362047fbe45a-MEX", expect: "<code>HTTP/2 403</code> con <code>server: cloudflare</code> y <code>cf-ray</code>: curl es una herramienta automatizada (score 1)" },
          { label: "PowerShell · Windows", cmd: "Invoke-WebRequest -Uri \"https://acmecorp.cloudflarepocs.com/hellobots/\" -Method HEAD", output: "Invoke-WebRequest: Response status code does not indicate success: 403 (Forbidden).", expect: "Error <b>403 (Forbidden)</b>: PowerShell también se reconoce como automatización" },
          { label: "En el navegador", cmd: "https://acmecorp.cloudflarepocs.com/hellobots/", expect: "La página carga: un navegador real operado por una persona tiene un Bot Score alto y la regla no aplica" }
        ],
        note: "El contraste es la clave de la demo: la misma URL se bloquea con curl y PowerShell, pero abre en el navegador. Muestra el evento en Security Events con el Bot Score de la petición. Explica por qué se excluyen los verified bots y los recursos estáticos: para bloquear solo la automatización que no quieres." }
    ]
  },
  {
    id: "lab-api",
    title: "API Shield: Schema Validation en acción",
    product: "api",
    accent: "#FBAD41",
    goal: "Bloquear una llamada que viola el esquema OpenAPI de un endpoint.",
    reqs: "Un endpoint de demo registrado en API Shield con esquema OpenAPI v3.",
    steps: [
      { title: "Mostrar el endpoint descubierto", desc: "En API Shield, enseña el Endpoint Discovery.", note: "Shadow APIs aparecen aquí sin configuración." },
      { title: "Subir el esquema OpenAPI", desc: "Carga el schema y activa Schema Validation en modo block.", note: "Modelo de seguridad positiva: lo no declarado no pasa." },
      { title: "Enviar una llamada inválida", desc: "Request con parámetro fuera de contrato y muestra el bloqueo.", note: "El evento queda en Security Events con el endpoint asociado." }
    ]
  }
];

const ALLOWLIST = [
  "juiceshop.cloudflarepocs.com",
  "acmecorp.cloudflarepocs.com"
];

// Endpoint de la Supabase Edge Function. Déjalo vacío hasta conectar Supabase;
// mientras tanto la herramienta corre en modo simulación.
const EDGE_FUNCTION_URL = "";

const SECURITY_TESTS = [
  {
    id: "benign",
    name: "Petición benigna",
    desc: "GET normal al inicio. Debe pasar: valida que el sitio responde antes de lanzar pruebas.",
    path: "/",
    expected: "200 OK",
    curl: (h) => `curl -i https://${h}/`
  },
  {
    id: "xss",
    name: "XSS reflejado",
    desc: "Parámetro con la cadena de prueba estándar de Cloudflare para disparar el Managed Ruleset.",
    path: "/?q=<script>alert(1)</script>",
    expected: "403 · Cloudflare",
    curl: (h) => `curl -i "https://${h}/?q=%3Cscript%3Ealert(1)%3C/script%3E"`
  },
  {
    id: "envfile",
    name: "Ruta sensible /.env",
    desc: "Solicita un archivo de entorno expuesto. El WAF debería bloquearlo como ruta sensible.",
    path: "/.env",
    expected: "403 · Cloudflare",
    curl: (h) => `curl -i https://${h}/.env`
  },
  {
    id: "botua",
    name: "User-agent de bot",
    desc: "User-Agent típico de escáner/automatización. Útil para mostrar Bot Score y reglas de desafío.",
    path: "/",
    expected: "403 / challenge",
    curl: (h) => `curl -i -A "sqlmap/1.7" https://${h}/`
  },
  {
    id: "burst",
    name: "Ráfaga (rate limiting)",
    desc: "Varias peticiones rápidas para activar una regla de rate limiting en el destino.",
    path: "/",
    expected: "429 / 403",
    curl: (h) => `for i in {1..30}; do curl -s -o /dev/null -w "%{http_code}\\n" https://${h}/; done`
  }
];

const BLOG = [
  {
    tag: "Bot Management",
    accent: "#00C2FF",
    title: "Bloquea bots sin fricción",
    desc: "Cómo usar Bot Score + Turnstile para frenar credential stuffing sin captchas para usuarios reales.",
    date: "Caso de uso · 6 min"
  },
  {
    tag: "API Shield",
    accent: "#FBAD41",
    title: "Valida tu API con Schema Validation",
    desc: "Del esquema OpenAPI al bloqueo: modelo de seguridad positiva para endpoints en producción.",
    date: "Caso de uso · 8 min"
  },
  {
    tag: "WAF",
    accent: "#F6821F",
    title: "Del ataque al bloqueo en 5 minutos",
    desc: "Cómo demostrar el Managed Ruleset en vivo frente a un cliente usando una cadena de prueba y el Ray ID.",
    date: "Caso de uso · 5 min"
  }
];

// ── Contenido didáctico por producto (páginas de detalle) ─────────────────────
// diagram.type "flow": fuentes → edge (módulo) → destinos
// diagram.type "client": navegador → tu sitio → terceros (Page Shield)
const LEARN = {
  waf: {
    scene: "wafpipeline",
    features: [
      { icon: "🎯", name: "WAF Custom Rules", blurb: "Reglas a tu medida con expresiones sobre cualquier campo del request.",
        detail: "Escribes condiciones sobre IP, URI, método, headers, cookies, ASN, geografía, JA3/JA4, Bot Score o Attack Score — y aplicas acción: block, challenge (Turnstile/JS), skip o log. Ideal para cerrar endpoints por país, frenar scrapers por fingerprint o excluir tráfico interno.",
        useCase: {
          problem: "Tu panel <code>/wp-admin</code> solo lo usan empleados en México, pero en los logs ves miles de intentos de acceso desde otros países y desde redes de hosting.",
          fix: "Una custom rule: <code>http.request.uri.path contains \"/wp-admin\" and ip.geoip.country ne \"MX\"</code> → <b>Block</b>. Para quien viaja, usa <b>Managed Challenge</b> en lugar de bloquear.",
          result: "El panel deja de existir para el resto de Internet en minutos, sin tocar el servidor ni instalar plugins." },
        scene: "customrules" },
      { icon: "⏱️", name: "Rate Limiting Rules", blurb: "Cuenta peticiones por característica y actúa al superar el umbral.",
        detail: "Contadores por IP, sesión, ASN, header o fingerprint en ventanas configurables. Contra fuerza bruta en login, abuso de API y scraping: acciones block, managed challenge o log. Complexity-based counting frena bots que rotan IPs.",
        useCase: {
          problem: "Credential stuffing en <code>/login</code>: miles de intentos por hora con contraseñas filtradas, cuentas de clientes bloqueadas, tickets a soporte y picos de CPU en el origen.",
          fix: "Una regla de rate limiting: más de <b>5 POST a <code>/login</code> por minuto</b> por IP (o por IP + JA4) → <b>Managed Challenge</b> durante 10 minutos.",
          result: "Los usuarios reales entran sin fricción; los scripts se frenan en el edge y el origen deja de recibir la carga." },
        scene: "ratelimit" },
      { icon: "📤", name: "Response Rules", blurb: "Modifica en el edge la respuesta que recibe el cliente: headers del origen o la respuesta de bloqueo.",
        detail: "Dos usos comunes: endurecer las respuestas legítimas de tu origen (quitar headers que revelan tu stack como Server o X-Powered-By y agregar HSTS o X-Frame-Options) sin tocar el servidor, y personalizar la respuesta de bloqueo con tu marca en HTML o con JSON consistente para clientes de API.",
        useCase: {
          problem: "Un pentest o una auditoría PCI reporta que tu sitio expone <code>Server: Apache/2.4.49</code> y <code>X-Powered-By</code>, y que faltan HSTS y X-Frame-Options. Los servidores son legacy y cambiarlos tomaría semanas.",
          fix: "Una response rule en el edge: <b>quitar</b> <code>Server</code> y <code>X-Powered-By</code>, y <b>agregar</b> <code>Strict-Transport-Security</code> y <code>X-Frame-Options: DENY</code> en todas las respuestas.",
          result: "Cierras el hallazgo el mismo día para todos tus orígenes, sin cambiar la configuración de ningún servidor." },
        scene: "response" },
      { icon: "🛡️", name: "WAF Managed Ruleset", blurb: "Reglas escritas y mantenidas por Cloudflare contra exploits conocidos.",
        detail: "Mantenido por el equipo de seguridad de Cloudflare y actualizado ante cada nuevo exploit. Ejemplo real: con php2shell (CVE-2026-109618/109619, octubre 2026) Cloudflare desplegó las reglas ~9 horas antes de la divulgación pública, para todos los planes incluido Free, y sumó detección de transacción completa para bloquear respuestas del origen con datos filtrados.",
        useCase: {
          problem: "Se publica un CVE crítico de PHP (php2shell) un viernes en la noche. Tienes decenas de servidores PHP y aplicar el parche requiere una ventana de mantenimiento.",
          fix: "Con el <b>Managed Ruleset</b> activo, Cloudflare despliega la regla por ti (en php2shell, antes de la divulgación pública). Tú solo confirmas los bloqueos en Security Events.",
          result: "<b>Virtual patching</b>: estás protegido desde el primer momento y parchas con calma en tu siguiente ventana." },
        realCase: {
          text: "Octubre 2026: el exploit de php2shell (CVE-2026-109618/109619, PHP 5.4+) se filtró antes de su divulgación. Cloudflare desplegó las reglas en el Managed Ruleset ~9 horas antes del anuncio y protegió por defecto a todos los planes con WAF, incluido Free.",
          link: { label: "Blog de Cloudflare · php2shell", url: "https://blog.cloudflare.com/php-vulnerabilities-waf-protection/" } },
        scene: "managed" },
      { icon: "📚", name: "WAF Core (OWASP) Ruleset", blurb: "La implementación Cloudflare del OWASP ModSecurity Core Rule Set.",
        detail: "El estándar de la industria contra el OWASP Top 10: cada regla aporta a un score de anomalía (paranoia levels) que tú calibras para balancear protección vs. falsos positivos. Excelente base antes de tus custom rules.",
        config: {
          items: [
            { name: "Paranoia Level (PL1–PL4): qué tan estricto revisa", desc: "<b>PL1</b>: solo ataques obvios (<code>' OR 1=1</code>), casi sin falsos positivos.<br><b>PL4</b>: también ataques disfrazados (<code>1%27/**/oR/**/1</code>), pero puede bloquear texto inocente como <code>O'Brien</code>." },
            { name: "Umbral de anomalía: cuántos puntos hacen falta para bloquear", desc: "Cada regla que coincide suma puntos; al llegar al umbral, se bloquea con 403.<br><b>Alta 25</b> muy sensible · <b>Media 40</b> equilibrado · <b>Baja 60</b> permisivo." }
          ],
          summary: "Más PL o un umbral más sensible = más ataques bloqueados, pero también más usuarios legítimos." },
        useCase: {
          problem: "Tienes una aplicación hecha por un proveedor o legacy, sin acceso al código, y un pentest encontró una inyección SQL en el buscador. La auditoría pide protección contra el OWASP Top 10.",
          fix: "Activa el <b>OWASP Core Ruleset</b> en paranoia level PL1–PL2 y modo <b>Log</b> unos días, ajusta los falsos positivos y después cambia el umbral de anomalía a <b>Block</b>.",
          result: "Cubres SQLi, XSS y el resto del OWASP Top 10, incluso cuando el atacante disfraza el ataque para evadir las firmas, mientras el proveedor corrige el código." },
        scene: "owasp" }
    ],
    how: "Cada petición HTTP/HTTPS pasa por el punto de presencia (PoP) de Cloudflare más cercano antes de tocar tu origen. Ahí el WAF la compara contra los Managed Rulesets (Cloudflare Managed + OWASP Core) y la puntúa con ML mediante el WAF Attack Score. Si coincide con un ataque, se bloquea en el edge: el origen ni se entera.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "🧑", label: "Usuario legítimo", cls: "good", packet: "GET /" },
        { icon: "💀", label: "Atacante", cls: "bad", packet: "SQLi · XSS · LFI" }
      ],
      module: "WAF",
      moduleSub: "Attack Score > Threshold",
      targets: [
        { icon: "🖥️", label: "Servidor de Origen", cls: "good" },
        { icon: "⛔", label: "Bloqueado · 403", cls: "bad" }
      ],
      steps: [
        { t: "Llegan las peticiones", d: "Usuarios reales y atacantes envían requests al mismo hostname. Desde fuera se ven igual — ambos son solo tráfico HTTP.", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "Todo pasa por el edge", d: "Las peticiones entran al PoP de Cloudflare más cercano al visitante. El tráfico nunca va directo al origen.", on: ["edge", "dc", "e-dc"] },
        { t: "El WAF inspecciona cada petición", d: "Los Managed Rulesets buscan firmas de ataque (SQLi, XSS, rutas sensibles) y el Attack Score puntúa la malicia con ML: 1–20 = ataque.", on: ["e-dc", "mod"] },
        { t: "Dos destinos posibles", d: "El tráfico limpio continúa al origen sin latencia perceptible. El ataque recibe un 403 con un Ray ID — así lo rastreas en Security Events.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  },
  bots: {
    scene: "botmgmt",
    features: [
      { icon: "🎯", name: "Bot Score (machine learning)", blurb: "Cada petición recibe un score de 1 a 99 según qué tan probable es que sea un bot.",
        detail: "El modelo se entrena con el tráfico de toda la red de Cloudflare. <b>1</b> = automatizado con certeza, <b>2–29</b> = probablemente automatizado, <b>30–99</b> = probablemente humano. Lo usas en reglas con el campo <code>cf.bot_management.score</code> para bloquear, desafiar o solo registrar.",
        useCase: {
          problem: "Una tienda en línea sufre <b>credential stuffing</b> en <code>/login</code> y bots que apartan inventario en lanzamientos; los usuarios reales se quedan sin producto.",
          fix: "Regla: <code>cf.bot_management.score lt 30 and not cf.bot_management.verified_bot</code> en <code>/login</code> y <code>/checkout</code> → <b>Managed Challenge</b>.",
          result: "Los bots se frenan en el edge y los compradores reales pasan sin CAPTCHA." } },
      { icon: "✅", name: "Verified bots", blurb: "Identifica la automatización legítima: buscadores, monitoreo, pagos.",
        detail: "Cloudflare verifica bots conocidos (Googlebot, Bingbot, monitoreos de uptime, procesadores de pago) y los marca con <code>cf.bot_management.verified_bot</code> y <code>cf.verified_bot_category</code>, para que tus reglas no los bloqueen por error.",
        useCase: {
          problem: "Al endurecer las reglas contra bots, el equipo de marketing ve que el sitio <b>cae en Google</b>: también bloquearon a Googlebot.",
          fix: "Excluir de las reglas a los <b>verified bots</b> de categoría <i>Search Engine Crawler</i> y bloquear solo la automatización no verificada.",
          result: "El SEO se mantiene y los scrapers falsos que se hacen pasar por Googlebot (user-agent falso) siguen bloqueados." } },
      { icon: "🧩", name: "Challenges y Turnstile", blurb: "Verifica humanos sin rompecabezas molestos.",
        detail: "<b>Managed Challenge</b> decide por ti qué tan fuerte verificar a cada visitante. <b>Turnstile</b> es la alternativa gratuita al CAPTCHA para tus formularios: valida con señales del navegador, sin pedirle al usuario que identifique semáforos.",
        useCase: {
          problem: "El formulario de registro se llena de <b>cuentas falsas</b> creadas por scripts; el CAPTCHA tradicional espanta a los usuarios reales.",
          fix: "Agregar el widget de <b>Turnstile</b> al formulario y validar el token en el backend.",
          result: "Se cortan los registros automáticos y la conversión de usuarios reales no cae." } },
      { icon: "🧬", name: "Fingerprints JA3 / JA4", blurb: "Identifica al cliente por cómo negocia TLS, no por su IP.",
        detail: "El fingerprint TLS (<code>cf.bot_management.ja3_hash</code>, <code>cf.bot_management.ja4</code>) se mantiene aunque el atacante rote IPs o user-agents. Sirve para reglas y para contar en rate limiting.",
        useCase: {
          problem: "Un scraper copia el catálogo y los precios todos los días rotando <b>miles de IPs residenciales</b>; bloquear IPs no sirve.",
          fix: "Identificar en Security Analytics su fingerprint <b>JA4</b> y crear una regla que lo bloquee o limite.",
          result: "Se detiene el scraping aunque cambie de IP, sin afectar a los clientes reales." } },
      { icon: "🤖", name: "Control de bots de IA", blurb: "Decide qué crawlers de IA pueden leer tu contenido.",
        detail: "Con <b>AI Crawl Control</b> y la opción de bloquear AI scrapers, ves qué crawlers de IA visitan tu sitio y permites o bloqueas cada uno, sin escribir reglas a mano.",
        useCase: {
          problem: "Un medio digital descubre que crawlers de IA <b>descargan todos sus artículos</b> para entrenar modelos, generando carga y sin acuerdo de uso.",
          fix: "Activar el bloqueo de AI scrapers y permitir solo a los crawlers con los que tiene acuerdo.",
          result: "Recupera el control de su contenido y reduce el tráfico que no le genera valor." } }
    ],
    how: "Bot Management puntúa cada request de 1 a 99 con machine learning entrenado en toda la red de Cloudflare. Combina esa señal con verified bots (automatización legítima identificada) para que permitas lo bueno y desafíes lo malo — sin captchas para los humanos.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "🧑", label: "Usuario humano", cls: "good", packet: "score ~90" },
        { icon: "🤖", label: "Bot malicioso", cls: "bad", packet: "score ~5" }
      ],
      premod: { label: "Score Engine", sub: "ML · Bot Score 1–99" },
      module: "Bot Mgmt",
      moduleSub: "Score + Verified Bots",
      targets: [
        { icon: "🖥️", label: "Servidor de Origen", cls: "good" },
        { icon: "🧩", label: "Challenge / Block", cls: "bad" }
      ],
      steps: [
        { t: "Llegan humanos y bots", d: "Humanos navegando y bots automatizados (scrapers, credential stuffing) golpean el mismo endpoint.", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "El edge puntúa cada request", d: "Bot Score de 1 a 99 por request, calculado con ML sobre comportamiento, fingerprints (JA3/JA4) y señales del navegador.", on: ["edge", "dc", "e-dc"] },
        { t: "Se decide la acción", d: "Regla típica: score < 30 y no es verified bot → managed challenge o block. Los verified bots pasan siempre.", on: ["e-dc", "premod", "e-mm", "mod"] },
        { t: "Humanos pasan, bots se frenan", d: "El humano ni se entera. El bot recibe un Turnstile/challenge que casi ninguna automatización resuelve.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  },
  api: {
    features: [
      { icon: "🔎", name: "API Discovery", blurb: "Descubre los endpoints de tu API a partir del tráfico real.",
        detail: "Con machine learning sobre el tráfico, API Shield arma el inventario de endpoints (método + ruta), incluso los que nadie documentó. Puedes agregarlos a Endpoint Management con un clic.",
        useCase: {
          problem: "El equipo de seguridad no sabe cuántas APIs expone la empresa: hay <b>shadow APIs</b> de versiones viejas que nadie mantiene.",
          fix: "Activar <b>API Discovery</b> y revisar los endpoints encontrados que no están en la documentación.",
          result: "Inventario real de la superficie de ataque y endpoints olvidados detectados para cerrarlos o protegerlos." } },
      { icon: "📜", name: "Schema Validation", blurb: "Solo pasa lo que tu esquema OpenAPI declara.",
        detail: "Subes (o aprendes) el esquema <b>OpenAPI v3</b> y Cloudflare valida método, ruta, parámetros y tipos de cada petición. Es un modelo de <b>seguridad positiva</b>: lo que no está declarado se bloquea o registra.",
        useCase: {
          problem: "Un atacante agrega campos extra a <code>POST /v1/users</code> (como <code>\"role\":\"admin\"</code>) para escalar privilegios (<b>mass assignment</b>).",
          fix: "Cargar el esquema OpenAPI y activar <b>Schema Validation</b> en modo block para ese endpoint.",
          result: "Las peticiones que no cumplen el contrato de la API se rechazan en el edge, antes de llegar al backend." } },
      { icon: "🪪", name: "JWT Validation", blurb: "Valida los tokens de acceso antes de que lleguen a tu API.",
        detail: "Configuras las llaves públicas de tu proveedor de identidad y Cloudflare verifica la firma y la vigencia del <b>JSON Web Token</b> en cada petición.",
        useCase: {
          problem: "La API recibe peticiones con <b>tokens vencidos o falsificados</b> que consumen recursos del backend para rechazarlas.",
          fix: "Activar <b>JWT Validation</b> con las llaves del IdP y bloquear tokens inválidos o ausentes.",
          result: "Solo llegan al origen peticiones con tokens válidos, y el backend se libera de esa carga." } },
      { icon: "🔐", name: "mTLS", blurb: "Autentica al cliente con un certificado, no solo con un token.",
        detail: "Emites certificados de cliente con la CA de Cloudflare y exiges <b>mutual TLS</b> en hosts o endpoints específicos. Si el cliente no presenta un certificado válido, no pasa.",
        useCase: {
          problem: "Una API B2B o de dispositivos IoT solo debería aceptar a <b>clientes conocidos</b>, pero hoy cualquiera con la URL puede intentar llamarla.",
          fix: "Emitir certificados de cliente para partners o dispositivos y exigir <b>mTLS</b> en ese hostname.",
          result: "Solo los clientes con certificado válido se conectan; el resto se rechaza en el handshake." } },
      { icon: "🔁", name: "Sequence Analytics y Mitigation", blurb: "Detecta y bloquea llamadas fuera del orden esperado.",
        detail: "Aprende las secuencias normales de llamadas (por ejemplo <i>login → carrito → pago</i>) por sesión y permite crear reglas que bloqueen a quien se salta pasos.",
        useCase: {
          problem: "Bots llaman directo a <code>/v1/checkout</code> o <code>/v1/coupon</code> <b>sin pasar por los pasos previos</b>, para abusar de cupones o probar tarjetas.",
          fix: "Revisar las secuencias en <b>Sequence Analytics</b> y crear una regla de <b>Sequence Mitigation</b> que exija el paso anterior.",
          result: "Se bloquea la lógica de abuso que un WAF tradicional no ve, porque cada petición por separado parece válida." } },
      { icon: "📊", name: "Volumetric Abuse Detection", blurb: "Recomienda límites por endpoint y por sesión.",
        detail: "Analiza el comportamiento de cada sesión por endpoint y sugiere umbrales de <b>rate limiting</b> realistas para cada uno, en lugar de un número genérico para toda la API.",
        useCase: {
          problem: "Un atacante enumera <code>/v1/orders/{id}</code> probando IDs seguidos, pero un límite global no lo detecta porque cada endpoint tiene tráfico distinto.",
          fix: "Aplicar la recomendación de <b>Volumetric Abuse Detection</b> para ese endpoint como regla de rate limiting por sesión.",
          result: "Se frena la enumeración sin afectar a los usuarios normales de ese endpoint." } }
    ],
    how: "API Shield descubre tus endpoints reales observando el tráfico, subes tu esquema OpenAPI v3 y a partir de ahí opera un modelo de seguridad positiva: solo pasa lo que la API declara. Sequence Analytics aprende el orden esperado de llamadas y mTLS autentica clientes por certificado.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "📱", label: "Cliente API válido", cls: "good", packet: "POST /v1/pay" },
        { icon: "🕳️", label: "Request inválido", cls: "bad", packet: "GET /v1/../../" }
      ],
      module: "API Shield",
      moduleSub: "Schema Validation + mTLS",
      targets: [
        { icon: "🖥️", label: "API de Origen", cls: "good" },
        { icon: "⛔", label: "Rechazado · 400/403", cls: "bad" }
      ],
      steps: [
        { t: "Llegan llamadas a la API", d: "Clientes válidos y tráfico anómalo (fuera de contrato, shadow endpoints, fuzzing) llegan al mismo hostname.", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "El edge conoce tu esquema", d: "Endpoint Discovery ya mapeó tus rutas reales; el esquema OpenAPI define método, parámetros y tipos permitidos.", on: ["edge", "dc", "e-dc"] },
        { t: "Validación positiva", d: "Schema Validation rechaza lo no declarado; Sequence Analytics detecta orden anómalo de llamadas; mTLS exige certificado de cliente.", on: ["e-dc", "mod"] },
        { t: "Solo contratos válidos pasan", d: "La llamada que cumple el esquema llega al origen. La inválida se rechaza con 400/403 antes de tocar tu código.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  },
  ddos: {
    features: [
      { icon: "🛡️", name: "HTTP DDoS Attack Protection", blurb: "Mitigación L7 autónoma y always-on, sin configuración.",
        detail: "Un managed ruleset que detecta y mitiga ataques HTTP en cada data center. Está activo por defecto en todos los planes; puedes ajustar la <b>sensibilidad</b> y la <b>acción</b> por regla si lo necesitas.",
        useCase: {
          problem: "Un sitio de noticias recibe un <b>flood HTTP</b> de millones de peticiones por segundo durante una elección y el origen se cae.",
          fix: "Nada que activar: con el registro en <b>Proxied</b>, el HTTP DDoS Attack Protection mitiga el ataque en el edge.",
          result: "El sitio sigue en línea y no hay cobro por el tráfico de ataque mitigado." },
        realCase: {
          text: "Octubre 2023: Cloudflare mitigó ataques <b>HTTP/2 Rapid Reset</b> (CVE-2023-44487) de más de 201 millones de peticiones por segundo, en coordinación con Google y AWS, antes de que se publicara la vulnerabilidad.",
          link: { label: "Blog de Cloudflare · HTTP/2 Rapid Reset", url: "https://blog.cloudflare.com/technical-breakdown-http2-rapid-reset-ddos-attack/" } } },
      { icon: "📈", name: "Adaptive DDoS Protection", blurb: "Aprende tu tráfico normal y detecta desviaciones.",
        detail: "Construye un perfil de tu tráfico (ubicaciones, user agents, errores del origen) y detecta ataques que se parecen al tráfico legítimo, más allá de las firmas genéricas.",
        useCase: {
          problem: "Un ataque <b>low-and-slow</b> usa navegadores reales desde países donde la empresa nunca tiene usuarios, y pasa por debajo de los umbrales genéricos.",
          fix: "Activar las reglas de <b>Adaptive DDoS Protection</b> por ubicación y por errores del origen.",
          result: "El ataque se detecta porque se sale del perfil normal del sitio, no por volumen." } },
      { icon: "🌐", name: "Red anycast global", blurb: "El ataque se reparte entre cientos de data centers.",
        detail: "Como todos los data centers anuncian las mismas IPs, el tráfico de un botnet se distribuye en toda la red de Cloudflare y cada PoP mitiga localmente su parte, sin un punto central que se sature.",
        useCase: {
          problem: "Un banco recibe ataques que superan con creces la capacidad de su enlace y de sus equipos anti-DDoS on-premise.",
          fix: "Poner sus aplicaciones detrás de Cloudflare (y su red con <b>Magic Transit</b>) para absorber el ataque en el edge.",
          result: "El ataque nunca llega al enlace del banco: se diluye en la capacidad global de la red." } },
      { icon: "🚨", name: "Under Attack Mode", blurb: "El botón de emergencia: desafía a todos los visitantes.",
        detail: "Al activarlo, Cloudflare presenta un challenge a cada visitante antes de dejarlo pasar. Es una medida temporal para ataques que todavía no se mitigan solos.",
        useCase: {
          problem: "Durante un ataque nuevo, el equipo necesita <b>ganar tiempo</b> mientras analiza el tráfico.",
          fix: "Activar <b>Under Attack Mode</b> en la zona (o solo en una ruta con una configuration rule) y desactivarlo al terminar.",
          result: "Los bots no pasan el challenge y los usuarios reales entran tras una breve verificación." } },
      { icon: "🔔", name: "Alertas y analytics de DDoS", blurb: "Te enteras del ataque y ves qué se mitigó.",
        detail: "Notificaciones de <b>HTTP DDoS Attack Alert</b> por correo, webhook o PagerDuty, y en Security Analytics el detalle del ataque: tamaño, origen y regla que lo mitigó.",
        useCase: {
          problem: "El NOC se entera de los ataques por las quejas de los usuarios, horas después.",
          fix: "Configurar las alertas de DDoS hacia el webhook del NOC o PagerDuty.",
          result: "El equipo sabe en minutos que hubo un ataque, cuánto duró y que ya fue mitigado." } }
    ],
    how: "La mitigación DDoS es autónoma y always-on: cada PoP de Cloudflare detecta y absorbe ataques L3/L4/L7 sin configuración ni ventanas de exposición. La capacidad agregada de la red supera los mayores ataques registrados, y no hay cobro por tráfico mitigado.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "👥", label: "Usuarios reales", cls: "good", packet: "tráfico normal" },
        { icon: "🌊", label: "Botnet DDoS", cls: "bad", packet: "millones de req/s" }
      ],
      announce: true,
      module: "DDoS",
      moduleSub: "Mitigación autónoma L3/L4/L7",
      targets: [
        { icon: "🖥️", label: "Servidor de Origen", cls: "good" },
        { icon: "🕳️", label: "Absorbido en el edge", cls: "bad" }
      ],
      steps: [
        { t: "Estalla el ataque", d: "Una botnet lanza un volumen masivo de peticiones mientras usuarios legítimos intentan usar el servicio.", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "Anycast distribuye el golpe", d: "El ataque se reparte entre todos los PoPs de la red — ningún punto concentra el volumen completo.", on: ["edge", "dc", "e-dc"] },
        { t: "Mitigación autónoma", d: "El edge clasifica el tráfico en tiempo real y descarta el ataque sin intervención humana ni reglas manuales.", on: ["e-dc", "mod"] },
        { t: "El origen ni se entera", d: "Solo el tráfico legítimo llega al servidor. El ataque quedó absorbido en el edge — el servicio sigue en línea.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  },
  ratelimit: {
    features: [
      { icon: "🎯", name: "Contar por características", blurb: "Decide quién es \"el mismo cliente\": IP, sesión, ASN, JA4…",
        detail: "El contador se agrupa por las características que elijas: <b>IP</b>, país, ASN, un header, una cookie de sesión, el fingerprint <b>JA3/JA4</b> o combinaciones. Así limitas por usuario real, no solo por IP.",
        useCase: {
          problem: "Una app móvil tiene a miles de usuarios detrás de la <b>misma IP</b> de su operador (CGNAT); limitar por IP bloquearía a todos.",
          fix: "Contar por el header de sesión o el <b>API key</b> del usuario en lugar de por IP.",
          result: "Cada usuario tiene su propio límite y un abusador no afecta a los demás." },
        scene: "ratelimit" },
      { icon: "🧮", name: "Expresión de conteo personalizada", blurb: "Cuenta solo lo que importa, por ejemplo los logins fallidos.",
        detail: "Con <i>Use custom counting expression</i> la regla puede contar solo ciertas peticiones o respuestas, por ejemplo las que el origen responde con <b>401</b>.",
        useCase: {
          problem: "Quieres frenar la fuerza bruta en <code>/login</code> sin castigar a quien entra bien a la primera.",
          fix: "Contar solo las respuestas <code>http.response.code eq 401</code> y bloquear al pasar de 5 en 1 minuto.",
          result: "Los usuarios que aciertan su contraseña nunca suman al contador; los atacantes sí." },
        scene: "ratelimit" },
      { icon: "🎚️", name: "Acciones y comportamiento", blurb: "Block por un tiempo, throttle o challenge.",
        detail: "Al superar el umbral puedes <b>bloquear durante un tiempo</b> (mitigation timeout), hacer <b>throttle</b> (solo bloquear lo que excede la tasa), aplicar <b>Managed Challenge</b> o devolver una respuesta personalizada con código 429.",
        useCase: {
          problem: "Un endpoint público de búsqueda recibe picos de un partner que manda más peticiones de las acordadas, pero no quieres cortarlo por completo.",
          fix: "Usar <b>Throttle requests over the maximum configured rate</b> en lugar de bloquear por un tiempo.",
          result: "El partner sigue funcionando dentro de su cuota y solo se descarta el exceso." },
        scene: "ratelimit" },
      { icon: "🧠", name: "Rate limiting por complejidad", blurb: "Cada petición cuesta según su peso, no todas valen 1.",
        detail: "Con Advanced Rate Limiting, el origen indica en un header el costo de cada petición y Cloudflare suma esos puntos por cliente en lugar de contar peticiones.",
        useCase: {
          problem: "Una API <b>GraphQL</b> recibe pocas peticiones, pero algunas consultas son tan pesadas que tumban la base de datos.",
          fix: "Que el origen devuelva el costo de cada query en un header y limitar por <b>complejidad acumulada</b>.",
          result: "Se frenan las consultas abusivas aunque sean pocas, y las ligeras siguen pasando." },
        scene: "ratelimit" }
    ],
    scene: "ratelimit",
    how: "Rate Limiting cuenta peticiones por las características que definas — IP, sesión, ASN, JA3/JA4, header — y aplica la acción configurada (block, challenge, log) cuando se supera el umbral. Es la herramienta contra fuerza bruta, abuso de API y scraping agresivo.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "🧑", label: "Usuario normal", cls: "good", packet: "2 req/s" },
        { icon: "🔁", label: "Script abusivo", cls: "bad", packet: "500 req/s" }
      ],
      module: "Rate Limit",
      moduleSub: "Contadores por IP/sesión/JA4",
      targets: [
        { icon: "🖥️", label: "Servidor de Origen", cls: "good" },
        { icon: "⏱️", label: "429 · Límite", cls: "bad" }
      ],
      steps: [
        { t: "Llegan peticiones a distinto ritmo", d: "Un usuario normal hace 2 req/s; un script abusivo dispara 500 req/s contra el login.", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "El edge cuenta", d: "Cada regla mantiene contadores por la característica elegida — no solo IP: también sesión, fingerprint o header.", on: ["edge", "dc", "e-dc"] },
        { t: "Umbral excedido → acción", d: "Al pasar el límite en el periodo, se aplica la acción: block, managed challenge o solo log.", on: ["e-dc", "mod"] },
        { t: "El servicio se protege", d: "El usuario normal sigue sin notar nada; el abusivo recibe 429. Contra bots que rotan IPs existe complexity-based counting.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  },
  pageshield: {
    features: [
      { icon: "📜", name: "Script Monitor", blurb: "Inventario de todos los JavaScript que corren en tus páginas.",
        detail: "Registra cada script que cargan tus páginas, propio o de terceros, y te avisa cuando aparece uno nuevo o cambia uno existente.",
        useCase: {
          problem: "El equipo de marketing agrega etiquetas de analytics y chat sin avisar; seguridad <b>no sabe qué código corre</b> en el checkout.",
          fix: "Activar Page Shield y revisar el <b>Script Monitor</b> de las páginas de pago.",
          result: "Inventario completo y alertas cuando aparece un script nuevo en páginas sensibles." } },
      { icon: "🔗", name: "Connection Monitor", blurb: "A qué dominios envían datos esos scripts.",
        detail: "Muestra las conexiones salientes que hacen los scripts desde el navegador de tus clientes, para detectar envíos de datos a dominios desconocidos.",
        useCase: {
          problem: "Un script de terceros comprometido podría <b>mandar datos de tarjetas</b> a un dominio del atacante, y el WAF no lo ve porque ocurre en el navegador.",
          fix: "Revisar el <b>Connection Monitor</b> y alertar sobre destinos nuevos.",
          result: "Se detecta la exfiltración aunque ocurra fuera de tu servidor." } },
      { icon: "🧪", name: "Detección de scripts maliciosos", blurb: "Machine learning e inteligencia de amenazas contra Magecart.",
        detail: "Analiza el código de los scripts con machine learning y listas de amenazas para detectar <b>skimmers tipo Magecart</b>, crypto-miners o dominios maliciosos, y te alerta.",
        useCase: {
          problem: "Una librería de terceros que usa tu checkout es comprometida e inyecta un <b>skimmer</b> que copia los datos de tarjeta.",
          fix: "Recibir la alerta de script malicioso de Page Shield y bloquearlo con una policy.",
          result: "Se corta el robo de tarjetas en cuanto el script cambia, no meses después." } },
      { icon: "🍪", name: "Cookie Monitor", blurb: "Qué cookies crean tus páginas y con qué atributos.",
        detail: "Lista las cookies propias y de terceros que se crean en tus páginas, con atributos como <code>Secure</code>, <code>HttpOnly</code> y <code>SameSite</code>.",
        useCase: {
          problem: "El área legal necesita saber qué cookies se instalan en el sitio para cumplir con la política de privacidad.",
          fix: "Usar el <b>Cookie Monitor</b> como inventario de cookies y atributos.",
          result: "Visibilidad para compliance de privacidad sin auditar página por página." } },
      { icon: "🚫", name: "Policies (allowlist de scripts)", blurb: "Solo corren los scripts y destinos que tú apruebas.",
        detail: "Crea políticas de <b>seguridad positiva</b> basadas en Content Security Policy: defines qué scripts y conexiones están permitidos y el resto se bloquea o se reporta.",
        useCase: {
          problem: "Para cumplir <b>PCI DSS 4.0</b> (requisitos 6.4.3 y 11.6.1) hay que autorizar y monitorear los scripts de las páginas de pago.",
          fix: "Crear una policy de Page Shield que permita solo los scripts aprobados en el checkout y usar los reportes como evidencia.",
          result: "Cumplimiento de PCI DSS y bloqueo de cualquier script no autorizado." } }
    ],
    how: "Tu página carga scripts de terceros (analytics, chat, ads) directo en el navegador del cliente — donde el WAF no puede ver. Page Shield inventaría cada script y conexión saliente, detecta comportamiento tipo Magecart (skimming de datos) y te permite bloquear scripts comprometidos.",
    diagram: {
      type: "client",
      nodes: [
        { id: "browser", x: 95, y: 150, icon: "🧑‍💻", label: "Navegador del visitante", cls: "good" },
        { id: "site", kind: "edge", x: 275, y: 55, w: 190, h: 190, label: "TU SITIO (CHECKOUT)" },
        { id: "mod", kind: "mod", x: 290, y: 90, w: 160, h: 58, label: "Page Shield", cls: "mod" },
        { id: "scripts", kind: "mod", x: 290, y: 158, w: 160, h: 58, label: "Scripts 3ros", sub: "analytics · chat · ads", cls: "warn" },
        { id: "cdn", x: 595, y: 85, icon: "✅", label: "CDN / terceros OK", cls: "good" },
        { id: "evil", x: 595, y: 215, icon: "🕳️", label: "Servidor atacante", cls: "bad" }
      ],
      edges: [
        { id: "e-load", from: "browser", to: "site", cls: "good", label: "carga página" },
        { id: "e-cdn", from: "site", to: "cdn", cls: "good", label: "scripts válidos" },
        { id: "e-exfil", from: "site", to: "evil", cls: "bad", label: "exfil de datos" }
      ],
      steps: [
        { t: "El visitante carga tu checkout", d: "El navegador descarga la página y todo lo que la página le dice que cargue — incluidos scripts de terceros.", on: ["browser", "e-load", "site"] },
        { t: "Entran scripts que no son tuyos", d: "Analytics, chat, ads… cada uno se ejecuta con acceso total a lo que el usuario teclea — incluida la tarjeta.", on: ["scripts"] },
        { t: "Page Shield inventaría y vigila", d: "Registra cada script activo, de dónde vino y a qué destinos envía datos. Alerta ante cambios o comportamiento de skimming.", on: ["mod"] },
        { t: "La exfiltración se detecta", d: "Si un script comprometido intenta mandar datos a un servidor extraño, Page Shield lo marca — con policies puedes bloquearlo.", on: ["e-exfil", "evil", "e-cdn", "cdn"] }
      ]
    }
  },
  ssl: {
    features: [
      { icon: "🔒", name: "Universal SSL", blurb: "Certificados gratis, emitidos y renovados solos.",
        detail: "Al agregar tu dominio, Cloudflare emite un certificado de edge para el apex y el primer nivel de subdominios, y lo renueva automáticamente. Disponible en todos los planes.",
        useCase: {
          problem: "El sitio se cae cada año porque alguien <b>olvida renovar el certificado</b>.",
          fix: "Usar el certificado de <b>Universal SSL</b> en el edge.",
          result: "HTTPS siempre vigente, sin tareas manuales de renovación." } },
      { icon: "📜", name: "Advanced Certificate Manager", blurb: "Control fino: CA, vigencia, hostnames y Total TLS.",
        detail: "Elige la autoridad certificadora y la vigencia, cubre hostnames de varios niveles y activa <b>Total TLS</b> para emitir certificados automáticamente a cualquier subdominio proxied.",
        useCase: {
          problem: "Una empresa usa subdominios como <code>api.dev.ejemplo.com</code>, que Universal SSL no cubre.",
          fix: "Activar <b>Advanced Certificate Manager</b> con Total TLS.",
          result: "Todos los subdominios proxied quedan cubiertos con certificados automáticos." } },
      { icon: "🔐", name: "Modos de encriptación", blurb: "Cómo se cifra la conexión de Cloudflare a tu origen.",
        detail: "Automatic, Off, Flexible, Full, Full (strict) o Strict (SSL-Only Origin Pull). El recomendado es <b>Full (strict)</b>: cifra y valida el certificado del origen. Está explicado con diagramas en el Learning Center.",
        useCase: {
          problem: "El sitio está en <b>Flexible</b>: el usuario ve el candado, pero entre Cloudflare y el servidor viaja en texto claro.",
          fix: "Instalar un certificado en el origen y cambiar el modo a <b>Full (strict)</b>.",
          result: "Cifrado de punta a punta y protección contra suplantación del origen." } },
      { icon: "🖥️", name: "Origin CA", blurb: "Certificados gratis para tu servidor, de larga vigencia.",
        detail: "Cloudflare emite un certificado para instalar en tu origen, en el que solo confía Cloudflare. Es la forma más simple de llegar a Full (strict).",
        useCase: {
          problem: "El servidor no tiene certificado y comprar uno público para cada origen es caro y tedioso.",
          fix: "Generar un <b>Origin Certificate</b> en el dashboard e instalarlo en el servidor.",
          result: "Conexión Cloudflare ↔ origen cifrada y validada, sin costo." } },
      { icon: "⚙️", name: "Configuración del edge", blurb: "Always Use HTTPS, HSTS, versión mínima de TLS y TLS 1.3.",
        detail: "Redirige todo a HTTPS, publica <b>HSTS</b>, exige una <b>versión mínima de TLS</b> (por ejemplo 1.2) y habilita TLS 1.3 para conexiones más rápidas y seguras.",
        useCase: {
          problem: "Una auditoría PCI marca que el sitio todavía acepta <b>TLS 1.0 y 1.1</b>.",
          fix: "Subir <b>Minimum TLS Version</b> a 1.2 y activar Always Use HTTPS y HSTS.",
          result: "Hallazgo cerrado desde el dashboard, sin tocar los servidores." } },
      { icon: "🤝", name: "Authenticated Origin Pulls", blurb: "Tu origen solo acepta conexiones que vienen de Cloudflare.",
        detail: "Cloudflare presenta un certificado de cliente al conectarse a tu origen (mTLS) y el servidor rechaza cualquier conexión que no lo traiga.",
        useCase: {
          problem: "Aunque el sitio está detrás de Cloudflare, alguien encontró la <b>IP del origen</b> y lo ataca directamente.",
          fix: "Activar <b>Authenticated Origin Pulls</b> y configurar el servidor para exigir el certificado de Cloudflare.",
          result: "Las conexiones directas al origen se rechazan: todo el tráfico pasa obligatoriamente por Cloudflare." } }
    ],
    how: "Cloudflare emite y renueva certificados automáticamente (Universal SSL), así que el HTTPS deja de ser una tarea operativa. El modo de cifrado define cuánto del camino va protegido: con Full (Strict) el canal queda cifrado de extremo a extremo, validando también el certificado del origen.",
    diagram: {
      type: "flow",
      sources: [
        { icon: "🌐", label: "Navegador", cls: "good", packet: "HTTPS request" },
        { icon: "🕵️", label: "Espía (MITM)", cls: "bad", packet: "intercepta" }
      ],
      module: "SSL/TLS",
      moduleSub: "Universal SSL · Full (Strict)",
      targets: [
        { icon: "🖥️", label: "Origen cifrado", cls: "good" },
        { icon: "🔒", label: "Solo ve ruido", cls: "bad" }
      ],
      steps: [
        { t: "El cliente inicia la conexión", d: "El navegador pide HTTPS. En el camino puede haber alguien intentando interceptar (MITM).", on: ["s0", "s1", "e-in0", "e-in1"] },
        { t: "El edge presenta el certificado", d: "Universal SSL emite y renueva el cert automáticamente — cero operación manual, cero caducados olvidados.", on: ["edge", "dc", "e-dc"] },
        { t: "Full (Strict) valida ambos extremos", d: "El modo Strict exige cert válido de CA también en el origen. Flexible deja un tramo en claro: nunca lo uses en producción.", on: ["e-dc", "mod"] },
        { t: "Cifrado extremo a extremo", d: "El navegador y el origen hablan en claro solo entre ellos; el espía en medio solo ve texto cifrado ilegible.", on: ["e-out0", "chk", "t0", "e-out1", "t1"] }
      ]
    }
  }
};

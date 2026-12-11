export const companyData = {
  name: "Lab-CAMPEZ",
  fullName: "Lab-CAMPEZ · Agile Tech Solutions",
  slogan: "Soluciones simples para facilitar tu día a día",
  tagline: "AGILE TECH SOLUTIONS",
  subtitle:
    "Desarrollamos soluciones digitales directas y prácticas para ayudar a su negocio de la mejor manera.",
  location: "Alajuela, Costa Rica 🇨🇷",
  email: "lab.campez@gmail.com",
  phone: "6145-0104",
  phoneFormatted: "+506 6145-0104",
  whatsappNumber: "50661450104",
  instagramHandle: "@lab_campez",
  instagramUrl: "https://www.instagram.com/lab_campez?fqnt=b3p3bzBicTBieXow",
  instagramQrImage: "/brand/lab-campez/instagram-qr.jpg",
  defaultWhatsAppMessage:
    "Hola Lab-CAMPEZ, me gustaría cotizar una solución digital para mi negocio.",

  platforms: [
    {
      id: "controlcitas",
      name: "ControlCitas",
      category: "Agendamiento & Reservas",
      tagline: "Gestión ágil de citas y atención",
      description:
        "Sistema para que tus clientes agenden su cita fácilmente. Trabaja con alertas automáticas por correo electrónico e incluye la opción de enviar mensajes directos por WhatsApp cuando requieras confirmación manual del cliente.",
      icon: "CalendarCheck",
      features: [
        {
          title: "Alertas Automáticas por Correo",
          desc: "Notificaciones y recordatorios directos al correo del cliente y del negocio.",
          icon: "MailCheck"
        },
        {
          title: "Opción de WhatsApp Directo",
          desc: "Envío fácil de mensajes a WhatsApp para confirmaciones personalizadas.",
          icon: "MessageCircle"
        },
        {
          title: "Agenda y Horarios Flexibles",
          desc: "Control ordenado de turnos, especialistas, servicios y disponibilidad.",
          icon: "Clock"
        },
        {
          title: "Autonomía para el Cliente",
          desc: "Portal web sencillo para agendar sin llamadas ni esperas.",
          icon: "UserCheck"
        }
      ],
      badge: "En Producción",
      color: "emerald"
    },
    {
      id: "pdi2s",
      name: "Pdi2s",
      category: "Soluciones para Restaurantes",
      tagline: "Ecosistema digital gastronómico & Menú QR",
      description:
        "Plataforma creada para locales de comida, cafeterías y restaurantes. Permite presentar tu menú con código QR interactivo, recibir pedidos con rapidez y optimizar el flujo de comandas.",
      icon: "UtensilsCrossed",
      features: [
        {
          title: "Menú QR Interactivo",
          desc: "Los comensales ven platos, fotos y precios actualizados en sus celulares.",
          icon: "QrCode"
        },
        {
          title: "Recepción de Pedidos Ágil",
          desc: "Toma y envío de órdenes en tiempo real reduciendo tiempos de espera.",
          icon: "Smartphone"
        },
        {
          title: "Coordinación en Vivo",
          desc: "Organización clara entre la sala y cocina para evitar errores en comandas.",
          icon: "Flame"
        },
        {
          title: "Actualizaciones al Instante",
          desc: "Modifica platillos, promociones y disponibilidad con un solo clic.",
          icon: "Sparkles"
        }
      ],
      badge: "En Producción",
      color: "sky"
    },
    {
      id: "trainmaster",
      name: "TrainMaster (GYM)",
      category: "Gestión de Gimnasios",
      tagline: "Rutinas animadas, socios, QR y control de mensualidades",
      description:
        "Plataforma web y móvil para gimnasios y entrenadores personales. Incluye catálogo de 54 ejercicios animados en SVG, subida de videos propios, medidas corporales, reserva de parqueo, control de acceso con QR y alertas de cobro por WhatsApp.",
      icon: "Dumbbell",
      idealFor: "Ideal para gimnasios, boxes y entrenadores",
      features: [
        {
          title: "54 Ejercicios Animados + Videos",
          desc: "Guía visual clara para cada rutina con opción de grabar técnica propia.",
          icon: "Sparkles"
        },
        {
          title: "Control de Acceso QR & Parqueo",
          desc: "Escaneo de entrada de socios y reserva de espacios por hora.",
          icon: "QrCode"
        },
        {
          title: "Medidas Corporales y Mensualidades",
          desc: "Seguimiento físico y avisos automáticos de renovación por WhatsApp.",
          icon: "MessageCircle"
        }
      ],
      badge: "Nuevo · En Producción",
      color: "amber"
    },
    {
      id: "rokola",
      name: "Rokola Digital",
      category: "Entretenimiento & Locales",
      tagline: "Rocola interactiva en tiempo real para bares y restaurantes",
      description:
        "Sistema de música participativa donde los clientes escanean un QR desde su mesa, buscan canciones, usan créditos y las agregan a la cola en vivo con control total desde la barra o cabina.",
      icon: "Music",
      idealFor: "Ideal para bares, restaurantes y eventos",
      features: [
        {
          title: "Cola en Vivo con Socket en Tiempo Real",
          desc: "Sincronización instantánea entre la pantalla del local y los celulares.",
          icon: "Flame"
        },
        {
          title: "Control de Créditos y Prioridad",
          desc: "Gestión de fichas/créditos por mesa y moderación desde administración.",
          icon: "Smartphone"
        },
        {
          title: "Acceso Rápido por Código QR",
          desc: "Tus clientes eligen música sin descargar aplicaciones adicionales.",
          icon: "QrCode"
        }
      ],
      badge: "Nuevo · En Producción",
      color: "violet"
    },
    {
      id: "querystudio",
      name: "Query Studio",
      category: "Datos & Automatización ETL",
      tagline: "Transformación visual de datos y flujos reproducibles",
      description:
        "Aplicación de escritorio de alto rendimiento para cargar archivos CSV, Excel o Parquet, aplicar filtros y cruces visuales con motor Polars/DuckDB, guardar flujos en YAML y exportar scripts Python listos para producción.",
      icon: "Database",
      idealFor: "Ideal para analistas, finanzas y operaciones",
      features: [
        {
          title: "Motor Polars & DuckDB de Alta Velocidad",
          desc: "Procesa cientos de miles de filas localmente en segundos.",
          icon: "Zap"
        },
        {
          title: "Flujos Visuales y Joins Sin Código",
          desc: "Limpia, agrupa y cruza tablas viendo la vista previa en cada paso.",
          icon: "Sparkles"
        },
        {
          title: "Exportación Multi-Formato y Python",
          desc: "Genera Excel, CSV, Parquet o el script Python reproducible del flujo.",
          icon: "CheckCircle2"
        }
      ],
      badge: "Nuevo · Escritorio",
      color: "cyan"
    }
  ],

  services: [
    {
      title: "Desarrollo Web & Software a la Medida",
      desc: "Sitios web modernos, paneles de administración y sistemas creados exactamente según la operativa de tu negocio.",
      icon: "Laptop"
    },
    {
      title: "Automatización de Tareas & Conexiones",
      desc: "Conectamos tus canales (correos, bases de datos, mensajes) para eliminar el trabajo manual repetitivo.",
      icon: "Zap"
    },
    {
      title: "Acompañamiento & Mantenimiento Continuo",
      desc: "Soporte técnico directo con los desarrolladores para asegurar que tu sistema siempre funcione sin problemas.",
      icon: "ShieldCheck"
    }
  ],

  values: [
    {
      title: "Trato Directo con Desarrolladores",
      desc: "Hablas directamente con nosotros desde Alajuela, sin intermediarios ni demoras.",
      icon: "Users"
    },
    {
      title: "Entregas Rápidas y Claras",
      desc: "Ves avances reales desde el inicio para probar y ajustar sobre la marcha.",
      icon: "CheckCircle2"
    },
    {
      title: "Servicio Gestionado y Flexible",
      desc: "Operas con acceso inmediato, soporte técnico y actualizaciones incluidas bajo suscripción mensual sin complicaciones.",
      icon: "ShieldCheck"
    }
  ]
};

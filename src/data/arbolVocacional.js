const arbolVocacional = {
  nivel: 1,
  categoria: "Interés principal",
  pregunta:
    "¿Te gustaría trabajar usando tecnología, innovación o herramientas digitales?",

  si: {
    nivel: 2,
    categoria: "Pensamiento lógico",
    pregunta:
      "¿Disfrutas analizar problemas y encontrar soluciones usando lógica?",

    si: {
      nivel: 3,
      categoria: "Desarrollo tecnológico",
      pregunta:
        "¿Te interesa crear aplicaciones, sistemas o plataformas digitales?",

      si: {
        nivel: 4,
        categoria: "Perfil técnico",
        pregunta:
          "¿Te gusta más programar y resolver errores que diseñar visualmente?",

        si: {
          nivel: 5,
          categoria: "Especialización tecnológica",
          pregunta:
            "¿Te gustaría trabajar desarrollando inteligencia artificial o automatización?",

          si: {
            carrera: "Ingeniería de Software",
            icono: "💻",
            afinidad: 98,
            descripcion:
              "Tu perfil demuestra pensamiento lógico, creatividad tecnológica y capacidad para desarrollar soluciones digitales modernas.",
            campo:
              "Podrás trabajar desarrollando aplicaciones web y móviles, sistemas empresariales, inteligencia artificial, automatización, plataformas digitales y soluciones tecnológicas para empresas y organizaciones.",
          },

          no: {
            carrera: "Ciberseguridad",
            icono: "🛡️",
            afinidad: 92,
            descripcion:
              "Tu perfil se orienta a la protección de sistemas, análisis de riesgos y seguridad informática.",
            campo:
              "Podrás desempeñarte protegiendo redes, sistemas y datos empresariales mediante auditorías de seguridad, ethical hacking, análisis de vulnerabilidades y prevención de ataques informáticos.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Creatividad digital",
          pregunta:
            "¿Te gustaría diseñar experiencias visuales modernas e interfaces atractivas?",

          si: {
            carrera: "Diseño UX/UI",
            icono: "🎨",
            afinidad: 93,
            descripcion:
              "Tu perfil combina creatividad y tecnología para crear experiencias digitales atractivas y funcionales.",
            campo:
              "Podrás trabajar diseñando interfaces para aplicaciones móviles, páginas web y plataformas digitales, mejorando la experiencia visual y funcional de los usuarios.",
          },

          no: {
            carrera: "Marketing Digital",
            icono: "📱",
            afinidad: 88,
            descripcion:
              "Tu perfil se relaciona con estrategias digitales, publicidad y comunicación online.",
            campo:
              "Podrás trabajar en campañas publicitarias, redes sociales, posicionamiento web, creación de contenido digital y estrategias de marketing para empresas.",
          },
        },
      },

      no: {
        nivel: 4,
        categoria: "Análisis de datos",
        pregunta:
          "¿Te interesa interpretar datos y descubrir patrones para tomar decisiones?",

        si: {
          nivel: 5,
          categoria: "Datos e IA",
          pregunta:
            "¿Te gustaría crear modelos inteligentes y automatizar procesos?",

          si: {
            carrera: "Ciencia de Datos e IA",
            icono: "🤖",
            afinidad: 96,
            descripcion:
              "Tu perfil está orientado al análisis de información y creación de modelos inteligentes.",
            campo:
              "Podrás trabajar en análisis de datos, inteligencia artificial, machine learning, automatización de procesos y desarrollo de modelos predictivos para empresas.",
          },

          no: {
            carrera: "Ingeniería Industrial",
            icono: "🏭",
            afinidad: 86,
            descripcion:
              "Tu perfil se relaciona con optimización de procesos y gestión organizacional.",
            campo:
              "Podrás desempeñarte en producción, logística, gestión empresarial y mejora de procesos industriales para optimizar recursos y productividad.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Gestión",
          pregunta:
            "¿Te gustaría liderar equipos y coordinar proyectos empresariales?",

          si: {
            carrera: "Administración y Negocios",
            icono: "📊",
            afinidad: 89,
            descripcion:
              "Tu perfil demuestra liderazgo, organización y capacidad de gestión.",
            campo:
              "Podrás trabajar liderando equipos, gestionando empresas, desarrollando emprendimientos y coordinando proyectos comerciales y digitales.",
          },

          no: {
            carrera: "Arquitectura",
            icono: "🏛️",
            afinidad: 84,
            descripcion:
              "Tu perfil combina creatividad, planificación y visión estructural.",
            campo:
              "Podrás diseñar espacios arquitectónicos, interiores y proyectos urbanos relacionados con construcción y planificación de ambientes.",
          },
        },
      },
    },

    no: {
      nivel: 3,
      categoria: "Vocación social",
      pregunta:
        "¿Te gustaría ayudar directamente a otras personas en su desarrollo o bienestar?",

      si: {
        nivel: 4,
        categoria: "Comprensión humana",
        pregunta:
          "¿Te interesa más comprender emociones y conducta que tratar enfermedades físicas?",

        si: {
          nivel: 5,
          categoria: "Empatía",
          pregunta:
            "¿Te consideras una persona empática y buena escuchando a otros?",

          si: {
            carrera: "Psicología",
            icono: "🧠",
            afinidad: 95,
            descripcion:
              "Tu perfil demuestra empatía, comprensión emocional y capacidad de orientación.",
            campo:
              "Podrás trabajar en clínicas, instituciones educativas, empresas y centros especializados apoyando el bienestar emocional y desarrollo personal de las personas.",
          },

          no: {
            carrera: "Educación",
            icono: "📚",
            afinidad: 86,
            descripcion:
              "Tu perfil se orienta a enseñar, guiar y formar personas.",
            campo:
              "Podrás desempeñarte en colegios, institutos, universidades y centros de capacitación desarrollando procesos de enseñanza y aprendizaje.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Área médica",
          pregunta:
            "¿Te gustaría trabajar en hospitales o centros médicos?",

          si: {
            carrera: "Enfermería",
            icono: "💉",
            afinidad: 88,
            descripcion:
              "Tu perfil se relaciona con el cuidado humano, empatía y atención directa a pacientes.",
            campo:
              "Podrás desempeñarte en hospitales, clínicas, centros médicos, campañas de salud y programas de atención comunitaria, participando activamente en el cuidado y bienestar de los pacientes.",
          },

          no: {
            carrera: "Medicina",
            icono: "🩺",
            afinidad: 94,
            descripcion:
              "Tu perfil demuestra responsabilidad, compromiso y vocación médica.",
            campo:
              "Podrás trabajar en hospitales, clínicas, investigación médica y salud pública realizando diagnóstico, tratamiento y prevención de enfermedades.",
          },
        },
      },

      no: {
        nivel: 4,
        categoria: "Comunicación",
        pregunta:
          "¿Te interesa comunicar ideas o crear contenido para otras personas?",

        si: {
          nivel: 5,
          categoria: "Contenido digital",
          pregunta:
            "¿Te gustaría trabajar creando videos o contenido multimedia?",

          si: {
            carrera: "Comunicación Audiovisual",
            icono: "🎥",
            afinidad: 90,
            descripcion:
              "Tu perfil se relaciona con creatividad, comunicación y medios digitales.",
            campo:
              "Podrás trabajar en producción audiovisual, redes sociales, fotografía, edición de video, televisión y creación de contenido multimedia.",
          },

          no: {
            carrera: "Derecho",
            icono: "⚖️",
            afinidad: 84,
            descripcion:
              "Tu perfil demuestra análisis, argumentación y capacidad de interpretación.",
            campo:
              "Podrás trabajar en asesoría legal, defensa jurídica, consultoría empresarial y resolución de conflictos legales.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Operaciones",
          pregunta:
            "¿Prefieres trabajos relacionados con organización y operaciones?",

          si: {
            carrera: "Gestión Logística",
            icono: "🚚",
            afinidad: 83,
            descripcion:
              "Tu perfil demuestra organización, coordinación y planificación.",
            campo:
              "Podrás desempeñarte en logística, almacenes, transporte, inventarios y coordinación de operaciones empresariales.",
          },

          no: {
            carrera: "Emprendimiento",
            icono: "🚀",
            afinidad: 80,
            descripcion:
              "Tu perfil se orienta a crear ideas, innovar y desarrollar proyectos propios.",
            campo:
              "Podrás desarrollar negocios propios, startups, proyectos digitales y nuevas propuestas innovadoras en distintos sectores.",
          },
        },
      },
    },
  },

  no: {
    nivel: 2,
    categoria: "Intereses creativos",
    pregunta:
      "¿Te atraen más las áreas artísticas, visuales o creativas?",

    si: {
      nivel: 3,
      categoria: "Creatividad",
      pregunta:
        "¿Te gustaría crear contenido visual o experiencias digitales?",

      si: {
        nivel: 4,
        categoria: "Diseño multimedia",
        pregunta:
          "¿Prefieres trabajar en medios digitales antes que en espacios físicos?",

        si: {
          nivel: 5,
          categoria: "Contenido creativo",
          pregunta:
            "¿Te gustaría trabajar con redes sociales y diseño visual?",

          si: {
            carrera: "Diseño Gráfico",
            icono: "🖌️",
            afinidad: 91,
            descripcion:
              "Tu perfil es creativo y orientado al diseño visual.",
            campo:
              "Podrás trabajar creando contenido gráfico, branding, ilustraciones, campañas visuales y diseño digital para empresas y marcas.",
          },

          no: {
            carrera: "Animación Digital",
            icono: "🎬",
            afinidad: 87,
            descripcion:
              "Tu perfil se relaciona con creatividad multimedia y producción visual.",
            campo:
              "Podrás desempeñarte en animación, videojuegos, producción audiovisual y creación de contenido digital interactivo.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Espacios físicos",
          pregunta:
            "¿Te gustaría diseñar ambientes o estructuras reales?",

          si: {
            carrera: "Arquitectura",
            icono: "🏗️",
            afinidad: 88,
            descripcion:
              "Tu perfil combina creatividad, diseño y planificación.",
            campo:
              "Podrás trabajar diseñando edificios, interiores, espacios urbanos y proyectos relacionados con construcción y planificación arquitectónica.",
          },

          no: {
            carrera: "Diseño de Interiores",
            icono: "🛋️",
            afinidad: 84,
            descripcion:
              "Tu perfil se orienta al diseño de ambientes y decoración.",
            campo:
              "Podrás diseñar espacios interiores, ambientes residenciales y comerciales, combinando estética y funcionalidad.",
          },
        },
      },

      no: {
        nivel: 4,
        categoria: "Arte",
        pregunta:
          "¿Disfrutas expresarte mediante dibujo, música o arte?",

        si: {
          nivel: 5,
          categoria: "Expresión artística",
          pregunta:
            "¿Te gustaría trabajar creando obras o contenido artístico?",

          si: {
            carrera: "Bellas Artes",
            icono: "🎭",
            afinidad: 86,
            descripcion:
              "Tu perfil es altamente creativo y expresivo.",
            campo:
              "Podrás trabajar en ilustración, pintura, arte digital, producción artística y proyectos culturales.",
          },

          no: {
            carrera: "Música",
            icono: "🎵",
            afinidad: 82,
            descripcion:
              "Tu perfil se relaciona con sensibilidad y expresión artística.",
            campo:
              "Podrás trabajar en producción musical, composición, interpretación y proyectos relacionados con la industria musical.",
          },
        },

        no: {
          nivel: 5,
          categoria: "Creatividad aplicada",
          pregunta:
            "¿Te gustaría aplicar creatividad en negocios o comunicación?",

          si: {
            carrera: "Publicidad",
            icono: "📢",
            afinidad: 85,
            descripcion:
              "Tu perfil combina creatividad, comunicación y estrategia.",
            campo:
              "Podrás trabajar desarrollando campañas publicitarias, marketing creativo y estrategias visuales para marcas y empresas.",
          },

          no: {
            carrera: "Turismo y Hotelería",
            icono: "✈️",
            afinidad: 80,
            descripcion:
              "Tu perfil se relaciona con atención, servicio y experiencias.",
            campo:
              "Podrás desempeñarte en hoteles, turismo, agencias de viaje y gestión de experiencias para clientes y visitantes.",
          },
        },
      },
    },

    no: {
      carrera: "Exploración Vocacional",
      icono: "🌎",
      afinidad: 70,
      descripcion:
        "Tu perfil es diverso y aún puede explorar distintas áreas profesionales antes de tomar una decisión definitiva.",
      campo:
        "Podrás participar en talleres, orientación vocacional y experiencias académicas para descubrir nuevas áreas de interés.",
    },
  },
};

export default arbolVocacional;
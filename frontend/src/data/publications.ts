import type { Category, Publication } from "@/types";

/**
 * Publicaciones ficticias con fines de demostración académica del prototipo.
 * Los contenidos son simulados: no se inventan incidentes reales, identificadores CVE,
 * estadísticas verificadas ni atribuciones a entidades reales.
 * Imágenes: recursos editoriales guardados en public/assets/images.
 */
export const PUBLICATIONS: Publication[] = [
  // ---------- AMENAZAS (6) ----------
  {
    id: "pub-01",
    slug: "phishing-correo-electronico-pymes",
    titulo:
      "Cómo reconocer un correo de phishing dirigido a su empresa",
    resumen:
      "Los mensajes fraudulentos suplantan proveedores o entidades bancarias para robar credenciales. Conoce las señales de alerta y protege el correo de tu pyme.",
    contenido:
      "El phishing por correo electrónico sigue siendo una de las amenazas más frecuentes para las pequeñas y medianas empresas. Un mensaje falso puede suplantar a un proveedor, una entidad financiera o incluso un colaborador de confianza, solicitando datos de acceso, pagos urgentes o la descarga de archivos adjuntos.\n\nPara reducir el riesgo, recomienda a tu equipo revisar siempre la dirección del remitente, evitar hacer clic en enlaces inesperados y verificar solicitudes de pago por un canal aparte, como una llamada telefónica directa. Capacitar periódicamente al personal es la primera línea de defensa.\n\nSi recibes un mensaje sospechoso, no respondas ni abras archivos adjuntos. Reporta el correo al responsable de tecnología de tu empresa y elimínalo de la bandeja de entrada y la papelera.",
    categoria: "amenazas",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-03-14",
    imagen: "assets/images/pub-01-phishing-correo.webp",
    imagenAlt: "Teléfono móvil con aplicaciones sobre un teclado de computadora",
    severidad: "alta",
    recomendaciones: [
      "Verifica la dirección de correo del remitente antes de responder.",
      "No hagas clic en enlaces inesperados ni abras archivos adjuntos desconocidos.",
      "Confirma solicitudes de pago o datos sensibles por teléfono o en persona.",
      "Capacita a los colaboradores para identificar mensajes de phishing.",
    ],
    relacionadaIds: ["pub-09", "pub-17"],
  },
  {
    id: "pub-02",
    slug: "ransomware-copias-seguridad",
    titulo:
      "Ransomware: qué es y cómo prepararse antes de que afecte a tu negocio",
    resumen:
      "El ransomware bloquea el acceso a los archivos de la empresa y exige un pago para recuperarlos. Las copias de seguridad son tu mejor protección.",
    contenido:
      "El ransomware es un tipo de software malicioso que cifra los archivos de una organización y exige un pago a cambio de la clave de descifrado. Para una pyme, un ataque así puede paralizar la operación, poner en riesgo la facturación y dañar la confianza de los clientes.\n\nLa medida más efectiva es mantener copias de seguridad actualizadas y almacenadas fuera de los equipos principales, preferiblemente en una ubicación externa o en la nube, y verificar periódicamente que se puedan restaurar. Complementa con antivirus actualizado, restricción de permisos de administración y actualización constante de sistemas.\n\nAnte un incidente, no pagues el rescate sin asesorar con el responsable de tecnología, ya que el pago no garantiza la recuperación y puede fomentar nuevos ataques.",
    categoria: "amenazas",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-04-02",
    imagen: "assets/images/pub-02-ransomware.webp",
    imagenAlt: "Candado sobre una placa de circuito electrónico",
    severidad: "critica",
    recomendaciones: [
      "Mantén copias de seguridad actualizadas fuera de los equipos principales.",
      "Prueba periódicamente que las copias se pueden restaurar.",
      "Restringe los permisos de administración a lo estrictamente necesario.",
      "Mantén antivirus y sistemas operativos actualizados.",
    ],
    relacionadaIds: ["pub-04", "pub-20"],
  },
  {
    id: "pub-03",
    slug: "ingenieria-social-llamadas-falsas",
    titulo:
      "Ingeniería social: cuando el atacante se hace pasar por soporte técnico",
    resumen:
      "Las llamadas suplantando soporte técnico buscan obtener contraseñas o acceso remoto a los equipos de la empresa. Aprende a detectarlas.",
    contenido:
      "La ingeniería social aprovecha la confianza de las personas para obtener información confidencial. Un escenario frecuente es la llamada de un supuesto técnico de soporte que solicita acceso remoto a un equipo, credenciales de usuario o la instalación de un programa \"para solucionar un problema\".\n\nLas empresas deben establecer canales oficiales de soporte y enseñar a sus colaboradores a nunca compartir contraseñas ni permitir acceso remoto sin verificar la identidad del interlocutor por un medio separado. Si la llamada genera dudas, cuelga y contacta directamente al proveedor o al área de tecnología usando los datos oficiales.\n\nLa desconfianza saludable ante solicitudes inesperadas de acceso o datos es una protección valiosa y de bajo costo.",
    categoria: "amenazas",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-04-18",
    imagen: "assets/images/pub-03-ingenieria-social.webp",
    imagenAlt: "Persona trabajando frente a una computadora en una oficina",
    severidad: "media",
    recomendaciones: [
      "Nunca compartas contraseñas ni permitas acceso remoto sin verificar la identidad.",
      "Establece canales oficiales de soporte y difúndelos entre el equipo.",
      "Ante dudas, cuelga y contacta al proveedor por sus datos oficiales.",
      "Fomenta la desconfianza saludable ante solicitudes inesperadas.",
    ],
    relacionadaIds: ["pub-01", "pub-10"],
  },
  {
    id: "pub-04",
    slug: "software-desactualizado-riesgo",
    titulo:
      "Software desactualizado: una puerta abierta para los atacantes",
    resumen:
      "No instalar actualizaciones deja sistemas expuestos a fallas conocidas que los atacantes pueden explotar para entrar a la red de la empresa.",
    contenido:
      "Mantener el software actualizado es una de las medidas de seguridad más sencillas y efectivas. Los sistemas operativos, navegadores, aplicaciones de oficina y complementos suelen publicar parches que corrigen fallas de seguridad conocidas. Cuando esos parches no se instalan, los atacantes pueden aprovechar esas vulnerabilidades para acceder a la red de la empresa.\n\nPara una pyme, programar actualizaciones periódicas y habilitar la actualización automática cuando sea posible reduce la exposición sin requerir una gran inversión. Incluye también los dispositivos móviles y los equipos de punto de venta.\n\nAntes de actualizar sistemas críticos, verifica la compatibilidad con el software de facturación o gestión que utilice tu negocio y genera una copia de seguridad previa.",
    categoria: "amenazas",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-05-05",
    imagen: "assets/images/pub-04-software-desactualizado.webp",
    imagenAlt: "Pantalla con código de software y líneas de datos",
    severidad: "alta",
    recomendaciones: [
      "Habilita la actualización automática de sistemas y aplicaciones.",
      "Programa revisiones periódicas de software desactualizado.",
      "Incluye dispositivos móviles y equipos de punto de venta.",
      "Genera una copia de seguridad antes de actualizar sistemas críticos.",
    ],
    relacionadaIds: ["pub-02", "pub-19"],
  },
  {
    id: "pub-05",
    slug: "suplantacion-identidad-correo-empresarial",
    titulo:
      "Suplantación de identidad en el correo empresarial",
    resumen:
      "Los atacantes pueden falsificar la dirección de correo de tu empresa para enviar mensajes fraudulentos a clientes y colaboradores.",
    contenido:
      "La suplantación de identidad (spoofing) permite que un atacante envíe correos que parecen enviados desde el dominio de tu empresa. Esto puede dañar la reputación del negocio y engañar a clientes o colaboradores con solicitudes falsas de pago o datos.\n\nMedidas como SPF, DKIM y DMARC ayudan a autenticar los correos enviados desde tu dominio y reducen la probabilidad de que terceros suplanten tu identidad. Consulta con el responsable de tecnología o el proveedor de correo para configurar estos registros correctamente.\nAdemás, instruye a los clientes para que desconfíen de solicitudes inusuales de pago por correo y confirmen por otro canal antes de actuar.",
    categoria: "amenazas",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-05-22",
    imagen: "assets/images/pub-05-suplantacion-correo.webp",
    imagenAlt: "Manos escribiendo en un teclado de computadora",
    severidad: "media",
    recomendaciones: [
      "Configura registros SPF, DKIM y DMARC en el dominio de correo de la empresa.",
      "Consulta al proveedor de correo para validar la autenticación de mensajes.",
      "Instruye a clientes y colaboradores para confirmar solicitudes inusuales por otro canal.",
      "Revisa periódicamente los registros de envío de correo saliente.",
    ],
    relacionadaIds: ["pub-01", "pub-17"],
  },
  {
    id: "pub-06",
    slug: "contraseñas-debiles-riesgo",
    titulo:
      "Contraseñas débiles y reutilizadas: el punto de entrada más común",
    resumen:
      "Usar contraseñas sencillas o repetirlas en varios servicios facilita el acceso no autorizado a las cuentas de la empresa.",
    contenido:
      "Las contraseñas débiles o reutilizadas son una de las causas más comunes de acceso no autorizado. Si un atacante obtiene una contraseña de un servicio externo y el colaborador la reutiliza en el correo o sistema de la empresa, puede entrar sin dificultad.\n\nSe recomienda usar contraseñas largas, únicas por servicio y almacenadas en un gestor de contraseñas. Evita compartir contraseñas por correo, chat o papel. Cuando sea posible, activa la autenticación multifactor para añadir una capa adicional de protección.\n\nEstablece una política sencilla de contraseñas para el equipo y revisa periódicamente que las cuentas críticas cuenten con acceso controlado.",
    categoria: "amenazas",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-06-08",
    imagen: "assets/images/pub-06-contrasenas-debiles.webp",
    imagenAlt: "Candado de combinación sobre un teclado",
    severidad: "alta",
    recomendaciones: [
      "Usa contraseñas largas, únicas por servicio y guárdalas en un gestor de contraseñas.",
      "No reutilices contraseñas entre servicios personales y de la empresa.",
      "Activa la autenticación multifactor cuando el servicio lo permita.",
      "Establece una política sencilla de contraseñas para el equipo.",
    ],
    relacionadaIds: ["pub-08", "pub-14"],
  },

  // ---------- VULNERABILIDADES (6) ----------
  {
    id: "pub-07",
    slug: "configuracion-wifi-invitados-insegura",
    titulo:
      "Red Wi-Fi de invitados sin aislamento: riesgo para la red de la empresa",
    resumen:
      "Permitir que clientes y visitantes usen la misma red que los equipos de la empresa expone información y dispositivos a accesos no deseados.",
    contenido:
      "Ofrecer Wi-Fi a clientes es común en comercios y oficinas, pero cuando la red de invitados no está aislada de la red interna, cualquier dispositivo conectado puede intentar acceder a impresoras, servidores o equipos de punto de venta de la empresa.\n\nConfigura una red de invitados separada con acceso solo a internet, sin posibilidad de comunicarse con los equipos internos. Cambia la contraseña predeterminada del router y revisa periódicamente qué dispositivos están conectados.\n\nEsta separación es una medida de bajo costo que protege la operación y la información del negocio sin afectar la experiencia de los visitantes.",
    categoria: "vulnerabilidades",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-03-28",
    imagen: "assets/images/pub-07-wifi-invitados.webp",
    imagenAlt: "Router de red inalámbrica sobre una superficie",
    severidad: "media",
    recomendaciones: [
      "Configura una red de invitados aislada de la red interna de la empresa.",
      "Cambia la contraseña predeterminada del router y del punto de acceso.",
      "Revisa periódicamente los dispositivos conectados a la red.",
      "Limita el acceso de la red de invitados solo a internet.",
    ],
    relacionadaIds: ["pub-13", "pub-19"],
  },
  {
    id: "pub-08",
    slug: "autenticacion-multifactorial-cuentas-criticas",
    titulo:
      "Ausencia de autenticación multifactor en cuentas de correo y banca",
    resumen:
      "Depender solo de una contraseña para el correo empresarial y la banca en línea deja estas cuentas expuestas a accesos no autorizados.",
    contenido:
      "El correo empresarial y los servicios bancarios en línea concentran información sensible y movimientos financieros. Depender únicamente de una contraseña significa que, si esta se filtra o adivina, un atacante puede entrar sin obstáculos.\n\nLa autenticación multifactor (MFA) añade un segundo paso de verificación, como un código enviado al teléfono o generado por una aplicación, dificultando mucho el acceso no autorizado incluso si la contraseña se compromete.\n\nActiva MFA en todas las cuentas críticas: correo empresarial, banca en línea, facturación y servicios en la nube que maneje la pyme. Es una de las protecciones más efectivas y de menor costo disponibles.",
    categoria: "vulnerabilidades",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-04-12",
    imagen: "assets/images/pub-08-mfa-cuentas.webp",
    imagenAlt: "Primer plano de un dedo sobre un sensor biométrico",
    severidad: "alta",
    recomendaciones: [
      "Activa la autenticación multifactor en correo empresarial y banca en línea.",
      "Extiende MFA a servicios de facturación y almacenamiento en la nube.",
      "Usa una aplicación autenticadora en lugar de SMS cuando sea posible.",
      "Capacita al equipo sobre el uso y la importancia de MFA.",
    ],
    relacionadaIds: ["pub-06", "pub-14"],
  },
  {
    id: "pub-09",
    slug: "accesos-remotos-sin-control",
    titulo:
      "Accesos remotos sin control: equipos expuestos desde internet",
    resumen:
      "Dejar equipos de escritorio o servidores accesibles desde internet sin protección adecuada es una vulnerabilidad crítica para la pyme.",
    contenido:
      "Permitir el acceso remoto a equipos de oficina o servidores desde internet puede ser útil, pero sin controles adecuados se convierte en una puerta abierta para atacantes. El uso de escritorio remoto sin contraseñas fuertes, sin autenticación multifactor o expuesto directamente a internet aumenta el riesgo de intrusión.\n\nSi el acceso remoto es necesario, utilízalo mediante una red privada virtual (VPN) o una solución de acceso remoto empresarial con autenticación multifactor, y restringe quién puede conectarse y desde qué ubicaciones.\n\nRevisa periódicamente qué equipos tienen acceso remoto habilitado y desactiva aquellos que ya no se usen.",
    categoria: "vulnerabilidades",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-04-26",
    imagen: "assets/images/pub-09-accesos-remotos.webp",
    imagenAlt: "Teléfono móvil con una pantalla de bloqueo seguro",
    severidad: "critica",
    recomendaciones: [
      "Evita exponer escritorio remoto directamente a internet.",
      "Usa VPN o soluciones de acceso remoto empresarial con MFA.",
      "Restringe qué usuarios y ubicaciones pueden conectarse de forma remota.",
      "Desactiva accesos remotos en equipos que ya no se utilicen.",
    ],
    relacionadaIds: ["pub-08", "pub-13"],
  },
  {
    id: "pub-10",
    slug: "permisos-excesivos-colaboradores",
    titulo:
      "Permisos excesivos: cuando todos pueden editar todo",
    resumen:
      "Conceder permisos de administración a todos los colaboradores aumenta el riesgo de cambios accidentales o malintencionados en sistemas críticos.",
    contenido:
      "En muchas pymes, todos los colaboradores cuentan con permisos de administración en equipos y servicios clave. Esto significa que un error, un descuido o una cuenta comprometida puede afectar la configuración de toda la operación.\n\nAplica el principio de menor privilegio: cada colaborador debe tener solo los permisos que necesita para su trabajo. Reserva los permisos de administración para el responsable de tecnología o un reducido grupo de confianza.\n\nRevisa periódicamente quién tiene acceso a qué sistemas y elimina accesos de personas que ya no laboran en la empresa.",
    categoria: "vulnerabilidades",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-05-10",
    imagen: "assets/images/pub-10-permisos-excesivos.webp",
    imagenAlt: "Teléfono inteligente encadenado y con candado",
    severidad: "media",
    recomendaciones: [
      "Aplica el principio de menor privilegio en equipos y servicios.",
      "Reserva permisos de administración al responsable de tecnología.",
      "Revisa periódicamente los accesos de cada colaborador.",
      "Elimina accesos de personal que ya no pertenece a la empresa.",
    ],
    relacionadaIds: ["pub-06", "pub-14"],
  },
  {
    id: "pub-11",
    slug: "dispositivos-movil-sin-cifrado",
    titulo:
      "Dispositivos móviles sin cifrado: información en riesgo si se pierden",
    resumen:
      "Un teléfono o tablet de trabajo perdido o robado sin cifrado puede exponer correos, contactos y documentos de la empresa.",
    contenido:
      "Los dispositivos móviles almacenan correos, contactos, documentos y acceso a servicios de la empresa. Si un dispositivo se pierde o es robado y no cuenta con cifrado ni bloqueo de pantalla, cualquiera puede acceder a esa información.\n\nActiva el cifrado del dispositivo y el bloqueo automático con contraseña o biometría. Configura la posibilidad de borrar el dispositivo de forma remota en caso de pérdida o robo.\n\nEvita almacenar información sensible únicamente en el dispositivo; usa servicios empresariales en la nube con acceso controlado y copia de seguridad.",
    categoria: "vulnerabilidades",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-05-24",
    imagen: "assets/images/pub-11-moviles-cifrado.webp",
    imagenAlt: "Teléfono inteligente con icono de candado sobre un teclado",
    severidad: "media",
    recomendaciones: [
      "Activa el cifrado del dispositivo y el bloqueo automático de pantalla.",
      "Configura el borrado remoto en caso de pérdida o robo.",
      "Evita guardar información sensible solo en el dispositivo móvil.",
      "Usa servicios empresariales en la nube con acceso controlado.",
    ],
    relacionadaIds: ["pub-04", "pub-19"],
  },
  {
    id: "pub-12",
    slug: "punto-venta-desactualizado",
    titulo:
      "Equipos de punto de venta sin actualizar: riesgo para pagos y datos",
    resumen:
      "Los equipos de punto de venta con software antiguo pueden exponer datos de tarjetas y transacciones de los clientes.",
    contenido:
      "Los equipos de punto de venta manejan información de pagos y datos de clientes, por lo que son atractivos para los atacantes. Un sistema sin actualizaciones de seguridad puede tener fallas conocidas que permiten el acceso no autorizado o el robo de información de transacciones.\n\nMantén actualizado el software del punto de venta, el sistema operativo y cualquier aplicación relacionada. Usa contraseñas únicas y fuertes para cada equipo y restringe el acceso físico a los dispositivos.\n\nContrata soporte técnico especializado para revisar la configuración de seguridad de los equipos de punto de venta de forma periódica.",
    categoria: "vulnerabilidades",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-06-15",
    imagen: "assets/images/pub-12-punto-venta.webp",
    imagenAlt: "Terminal de pago con tarjeta bancaria",
    severidad: "alta",
    recomendaciones: [
      "Mantén actualizado el software y sistema operativo del punto de venta.",
      "Usa contraseñas únicas y fuertes para cada equipo de pago.",
      "Restringe el acceso físico a los equipos de punto de venta.",
      "Contrata soporte especializado para revisar la seguridad periódicamente.",
    ],
    relacionadaIds: ["pub-02", "pub-04"],
  },

  // ---------- ALERTAS (6) ----------
  {
    id: "pub-13",
    slug: "alerta-campana-phishing-facturas-falsas",
    titulo:
      "Alerta: campaña de correos con facturas falsas dirigidas a empresas",
    resumen:
      "Se detectan correos que suplantan proveedores con facturas falsas y enlaces a sitios de pago fraudulentos dirigidos a pymes de la región.",
    contenido:
      "Se ha identificado una campaña activa de correos electrónicos que simulan facturas de proveedores conocidos. Los mensajes incluyen un enlace o un archivo adjunto que, al abrirse, dirige a un sitio de pago fraudulento o intenta instalar software no deseado en el equipo.\n\nRecomendamos a las empresas de la región revisar cuidadosamente cualquier factura recibida por correo, verificar la identidad del remitente por un canal aparte y no realizar pagos basándose únicamente en un mensaje de correo.\n\nSi tu equipo recibe una factura sospechosa, no abras enlaces ni archivos adjuntos y comunica el caso al responsable de tecnología de inmediato.",
    categoria: "alertas",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-06-01",
    imagen: "assets/images/pub-13-facturas-falsas.webp",
    imagenAlt: "Mapa digital de amenazas con nodos de red conectados",
    severidad: "alta",
    recomendaciones: [
      "Verifica facturas recibidas por correo con el proveedor por otro canal.",
      "No abras enlaces ni archivos adjuntos de facturas inesperadas.",
      "Comunica mensajes sospechosos al responsable de tecnología.",
      "Capacita al equipo de finanzas para detectar facturas falsas.",
    ],
    relacionadaIds: ["pub-01", "pub-09"],
  },
  {
    id: "pub-14",
    slug: "alerta-credenciales-filtradas-servicios-externos",
    titulo:
      "Alerta: posibles credenciales filtradas de servicios externos",
    resumen:
      "Se reportan filtraciones de credenciales de servicios en la nube que podrían afectar cuentas de correo y almacenamiento usadas por pymes.",
    contenido:
      "Se han detectado filtraciones de credenciales de usuarios de varios servicios en la nube populares. Aunque no se ha confirmado un impacto directo, existe el riesgo de que las cuentas de correo y almacenamiento de pequeñas empresas que reutilicen contraseñas queden expuestas.\n\nComo medida preventiva, cambia las contraseñas de los servicios críticos, activa la autenticación multifactor y revisa el historial de accesos recientes en busca de actividad inusual.\n\nEvita reutilizar contraseñas entre servicios personales y corporativos y utiliza un gestor de contraseñas para generar y almacenar claves seguras.",
    categoria: "alertas",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-06-10",
    imagen: "assets/images/pub-14-credenciales-filtradas.webp",
    imagenAlt: "Candado unido por una cadena sobre una superficie",
    severidad: "media",
    recomendaciones: [
      "Cambia las contraseñas de servicios críticos de correo y almacenamiento.",
      "Activa la autenticación multifactor en todas las cuentas disponibles.",
      "Revisa el historial de accesos recientes en busca de actividad inusual.",
      "Evita reutilizar contraseñas entre servicios personales y corporativos.",
    ],
    relacionadaIds: ["pub-06", "pub-08"],
  },
  {
    id: "pub-15",
    slug: "alerta-mensajes-texto-falsos-banca",
    titulo:
      "Alerta: mensajes de texto falsos que suplantan a entidades bancarias",
    resumen:
      "Se detectan mensajes SMS que imitan alertas bancarias para robar credenciales de acceso a la banca en línea de empresas y personas.",
    contenido:
      "Se reportan mensajes de texto que simulan ser de una entidad bancaria, alertando sobre supuestos movimientos o bloqueos de cuenta y solicitando hacer clic en un enlace para \"verificar la identidad\". Estos mensajes buscan robar las credenciales de acceso a la banca en línea.\n\nLos bancos no solicitan contraseñas ni códigos de verificación por mensaje de texto ni por enlace. Si recibes un mensaje de este tipo, no hagas clic en el enlace y accede a la banca en línea únicamente desde la aplicación oficial o la dirección web conocida.\n\nInforma a todo el equipo que maneje cuentas bancarias de la empresa sobre este tipo de intentos de fraude.",
    categoria: "alertas",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-06-18",
    imagen: "assets/images/pub-15-sms-banca.webp",
    imagenAlt: "Persona sosteniendo un teléfono móvil",
    severidad: "alta",
    recomendaciones: [
      "No hagas clic en enlaces de mensajes de texto que pidan datos bancarios.",
      "Accede a la banca en línea solo desde la app oficial o dirección web conocida.",
      "Los bancos no piden contraseñas ni códigos por mensaje de texto.",
      "Informa al equipo que maneja cuentas bancarias de la empresa.",
    ],
    relacionadaIds: ["pub-01", "pub-17"],
  },
  {
    id: "pub-16",
    slug: "alerta-redes-sociales-suplantacion-marca",
    titulo:
      "Alerta: perfiles falsos en redes sociales que suplantan marcas locales",
    resumen:
      "Se identifican perfiles falsos en redes sociales que se hacen pasar por empresas locales para contactar a clientes y solicitar pagos o datos.",
    contenido:
      "Se han detectado perfiles falsos en redes sociales que utilizan el nombre, el logo y los datos de empresas locales para contactar a clientes, ofrecer promociones falsas o solicitar pagos y datos personales.\n\nEstos perfiles pueden dañar la reputación del negocio y engañar a los clientes. Recomendamos a las empresas verificar periódicamente si existen perfiles no autorizados que usen su marca y reportarlos a la plataforma correspondiente.\n\nComunica a tus clientes los canales oficiales de contacto y adviérteles que la empresa no solicita pagos ni datos sensibles por mensajes directos en redes sociales.",
    categoria: "alertas",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-06-25",
    imagen: "assets/images/pub-16-redes-sociales.webp",
    imagenAlt: "Mano sosteniendo un teléfono inteligente",
    severidad: "media",
    recomendaciones: [
      "Busca periódicamente perfiles no autorizados que usen tu marca en redes sociales.",
      "Reporta los perfiles falsos a la plataforma correspondiente.",
      "Comunica a los clientes los canales oficiales de contacto.",
      "Advierte que la empresa no solicita pagos ni datos por mensajes directos.",
    ],
    relacionadaIds: ["pub-05", "pub-01"],
  },

  // ---------- RECOMENDACIONES (6) ----------
  {
    id: "pub-17",
    slug: "guia-autenticacion-multifactorial-pymes",
    titulo:
      "Guía práctica: activa la autenticación multifactor en tu empresa",
    resumen:
      "Paso a paso para configurar la autenticación multifactor en correo, banca y servicios en la nube usados por tu pyme.",
    contenido:
      "La autenticación multifactor (MFA) es una de las medidas más efectivas para proteger las cuentas de tu empresa. Consiste en requerir un segundo factor, además de la contraseña, para iniciar sesión: un código generado por una aplicación, un mensaje de texto o una llave de seguridad.\n\nPara activarla, ingresa a la configuración de seguridad de cada servicio (correo empresarial, banca en línea, facturación, almacenamiento en la nube) y busca la opción de verificación en dos pasos o autenticación multifactor. Sigue las instrucciones para vincular tu teléfono o una aplicación autenticadora.\n\nTe recomendamos priorizar las cuentas de correo y banca, capacitar al equipo sobre el uso de MFA y guardar los códigos de recuperación en un lugar seguro, accesible solo al responsable de tecnología.",
    categoria: "recomendaciones",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-03-20",
    imagen: "assets/images/pub-17-guia-mfa.webp",
    imagenAlt: "Primer plano de un dedo sobre un lector biométrico",
    recomendaciones: [
      "Activa MFA en correo empresarial, banca en línea y servicios en la nube.",
      "Usa una aplicación autenticadora en lugar de SMS cuando sea posible.",
      "Capacita al equipo sobre el uso y la importancia de MFA.",
      "Guarda los códigos de recuperación en un lugar seguro y controlado.",
    ],
    relacionadaIds: ["pub-06", "pub-08"],
  },
  {
    id: "pub-18",
    slug: "copias-seguridad-plan-recuperacion",
    titulo:
      "Copias de seguridad y plan de recuperación para pequeñas empresas",
    resumen:
      "Define qué información respaldar, con qué frecuencia y cómo restaurarla ante un incidente o falla técnica.",
    contenido:
      "Una estrategia de copias de seguridad protege la información de tu empresa ante ataques de ransomware, fallas de hardware o errores humanos. Identifica la información crítica: facturación, contratos, base de clientes, correos y documentos contables.\n\nEstablece copias periódicas (diarias o semanales según el volumen de operación) y almacénalas en una ubicación diferente a los equipos principales, como un disco externo guardado fuera de la oficina o un servicio en la nube empresarial.\n\nPrueba al menos una vez al trimestre que puedes restaurar los archivos desde la copia. Un plan de recuperación sencillo incluye quién es responsable, qué pasos seguir y cuánto tiempo debe tardar la restauración.\n\nDocumenta el plan y compártelo con el equipo para que todos sepan qué hacer ante un incidente.",
    categoria: "recomendaciones",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-04-05",
    imagen: "assets/images/pub-18-copias-seguridad.webp",
    imagenAlt: "Disco duro abierto sobre una mesa",
    recomendaciones: [
      "Identifica la información crítica: facturación, contratos, base de clientes, correos.",
      "Programa copias periódicas y almacénalas fuera de los equipos principales.",
      "Prueba la restauración de archivos al menos una vez al trimestre.",
      "Documenta un plan de recuperación sencillo y compártelo con el equipo.",
    ],
    relacionadaIds: ["pub-02", "pub-20"],
  },
  {
    id: "pub-19",
    slug: "actualizaciones-seguridad-programadas",
    titulo:
      "Mantén actualizados los sistemas: calendario de seguridad sencillo",
    resumen:
      "Crea un calendario de actualizaciones para sistemas operativos, navegadores y aplicaciones usados en la empresa.",
    contenido:
      "Las actualizaciones de seguridad corrigen fallas conocidas que los atacantes pueden explotar. Para una pyme, un calendario sencillo ayuda a no descuidar esta tarea.\n\nAnota en un calendario las revisiones mensuales de: sistemas operativos de equipos de oficina, navegadores, aplicaciones de oficina, equipos de punto de venta y dispositivos móviles. Habilita la actualización automática cuando el software lo permita.\n\nAntes de actualizar sistemas críticos, genera una copia de seguridad y verifica la compatibilidad con el software de gestión o facturación que utilice el negocio.\n\nDesigna a una persona responsable de supervisar que las actualizaciones se realicen y de registrar cualquier incidencia.",
    categoria: "recomendaciones",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-04-19",
    imagen: "assets/images/pub-19-actualizaciones.webp",
    imagenAlt: "Pantalla con código de programación",
    recomendaciones: [
      "Revisa mensualmente sistemas operativos, navegadores y aplicaciones de oficina.",
      "Habilita la actualización automática cuando el software lo permita.",
      "Genera una copia de seguridad antes de actualizar sistemas críticos.",
      "Designa a una persona responsable de supervisar las actualizaciones.",
    ],
    relacionadaIds: ["pub-04", "pub-12"],
  },
  {
    id: "pub-20",
    slug: "proteccion-datos-clientes-pyme",
    titulo:
      "Protección de datos de clientes: buenas prácticas para tu negocio",
    resumen:
      "Maneja la información personal de tus clientes con cuidado: recopila solo lo necesario, almacénala de forma segura y limita el acceso.",
    contenido:
      "Los datos de tus clientes son un activo valioso y también una responsabilidad. Recopila solo la información que realmente necesitas para operar, informa a los clientes cómo se usará y almacena los datos de forma segura.\n\nLimita el acceso a la información de clientes al personal que lo necesita para su trabajo. Usa contraseñas fuertes y autenticación multifactor en los sistemas que almacenen datos personales.\n\nCuando ya no necesites ciertos datos, elimínalos de forma segura en lugar de conservarlos indefinidamente. Estas prácticas generan confianza en los clientes y reducen el impacto ante una posible filtración.\n\nSi manejas datos sensibles, considera asesorarte sobre el tratamiento de datos personales aplicable en Colombia.",
    categoria: "recomendaciones",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-05-03",
    imagen: "assets/images/pub-20-datos-clientes.webp",
    imagenAlt: "Teléfono móvil con icono de candado sobre fondo azul",
    recomendaciones: [
      "Recopila solo la información de clientes que realmente necesitas.",
      "Limita el acceso a datos de clientes al personal necesario.",
      "Usa contraseñas fuertes y autenticación multifactor en sistemas de datos.",
      "Elimina de forma segura los datos que ya no necesites conservar.",
    ],
    relacionadaIds: ["pub-10", "pub-14"],
  },
  {
    id: "pub-21",
    slug: "seguridad-correo-electronico-empresarial",
    titulo:
      "Seguridad del correo electrónico empresarial para pymes",
    resumen:
      "Configura autenticación de dominio, capacita al equipo y establece reglas claras para el uso del correo de la empresa.",
    contenido:
      "El correo electrónico es la principal herramienta de comunicación y también un vector frecuente de ataques. Protejerlo requiere medidas técnicas y de concientización.\n\nConfigura los registros de autenticación de dominio (SPF, DKIM y DMARC) para reducir la suplantación de identidad. Capacita al equipo para reconocer correos de phishing, enlaces sospechosos y archivos adjuntos inesperados.\n\nEstablece reglas claras: no usar el correo corporativo para registros personales, no enviar información sensible sin cifrar y verificar solicitudes de pago por un canal aparte.\n\nRevisa periódicamente los accesos al correo y desactiva cuentas de colaboradores que ya no pertenecen a la empresa.",
    categoria: "recomendaciones",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-05-17",
    imagen: "assets/images/pub-21-seguridad-correo.webp",
    imagenAlt: "Personas trabajando con documentos y una computadora",
    recomendaciones: [
      "Configura SPF, DKIM y DMARC en el dominio de correo de la empresa.",
      "Capacita al equipo para reconocer phishing y enlaces sospechosos.",
      "No uses el correo corporativo para registros personales.",
      "Verifica solicitudes de pago por un canal aparte antes de actuar.",
    ],
    relacionadaIds: ["pub-01", "pub-05"],
  },
  {
    id: "pub-22",
    slug: "plan-respuesta-incidentes-pequena-empresa",
    titulo:
      "Qué hacer ante un incidente de seguridad: plan sencillo para pymes",
    resumen:
      "Un plan de respuesta sencillo ayuda a actuar con rapidez y orden ante una posible filtración o ataque de seguridad.",
    contenido:
      "Ninguna empresa está exenta de un incidente de seguridad. Tener un plan sencillo y conocido por el equipo marca la diferencia entre una recuperación rápida y un impacto prolongado.\n\nEl plan debe incluir: a quién avisar primero (responsable de tecnología), cómo aislar el equipo afectado (desconectar de la red, no apagarlo de golpe si se necesita evidencia), qué cuentas cambiar y cómo restaurar la información desde copias de seguridad.\n\nDocumenta los contactos de soporte técnico, proveedores y entidades a notificar. Realiza un simulacro al menos una vez al año para que el equipo sepa qué hacer.\n\nDespués del incidente, revisa qué falló y ajusta las medidas de seguridad para evitar que se repita.",
    categoria: "recomendaciones",
    fuente: "Boletín CiberSeguro Risaralda",
    fecha: "2026-05-31",
    imagen: "assets/images/pub-22-respuesta-incidentes.webp",
    imagenAlt: "Mapa digital de red con alertas de seguridad",
    recomendaciones: [
      "Designa a un responsable de tecnología como primer punto de contacto.",
      "Aisla el equipo afectado de la red sin apagarlo de golpe si se necesita evidencia.",
      "Cambia las cuentas comprometidas y restaura desde copias de seguridad.",
      "Realiza un simulacro de respuesta al menos una vez al año.",
    ],
    relacionadaIds: ["pub-02", "pub-18"],
  },
  {
    id: "pub-23",
    slug: "gestor-contrasenas-equipo",
    titulo:
      "Usa un gestor de contraseñas para proteger las cuentas del equipo",
    resumen:
      "Un gestor de contraseñas permite generar, almacenar y compartir de forma segura las claves de acceso de la empresa.",
    contenido:
      "Recordar contraseñas seguras para múltiples servicios es difícil, lo que lleva a muchos equipos a usar contraseñas débiles o repetidas. Un gestor de contraseñas resuelve este problema al generar claves largas y únicas para cada servicio y almacenarlas cifradas.\n\nElige un gestor de contraseñas empresarial o personal de buena reputación, protege el acceso con una contraseña maestra fuerte y activa la autenticación multifactor en el gestor mismo.\n\nComparte las credenciales de servicios comunes solo con el personal que las necesita, usando las funciones de uso compartido seguro del gestor, y nunca envíes contraseñas por correo electrónico o chat.\n\nDesigna a una persona responsable de administrar el acceso y de revisar periódicamente qué contraseñas siguen vigentes.",
    categoria: "recomendaciones",
    fuente: "Oficina de Seguridad Digital Pyme",
    fecha: "2026-06-12",
    imagen: "assets/images/pub-23-gestor-contrasenas.webp",
    imagenAlt: "Patrón de candados sobre fondo azul",
    recomendaciones: [
      "Usa un gestor de contraseñas para generar y almacenar claves seguras.",
      "Protege el gestor con una contraseña maestra fuerte y autenticación multifactor.",
      "Comparte credenciales solo con el personal que las necesita, de forma segura.",
      "Nunca envíes contraseñas por correo electrónico ni chat.",
    ],
    relacionadaIds: ["pub-06", "pub-10"],
  },
  {
    id: "pub-24",
    slug: "conciencia-ciberseguridad-colaboradores",
    titulo:
      "Concientización en ciberseguridad para el equipo de tu pyme",
    resumen:
      "Capacitar periódicamente a los colaboradores reduce el riesgo de errores humanos y fortalece la cultura de seguridad del negocio.",
    contenido:
      "El factor humano es una parte importante de la seguridad de la información. Un colaborador bien informado puede detectar un intento de phishing, evitar descargar un archivo malicioso o reportar una actividad sospechosa antes de que cause daño.\n\nImplementa sesiones breves y periódicas de concientización sobre temas como contraseñas seguras, correos sospechosos, navegación segura y uso de dispositivos móviles. No necesitas un programa extenso: charlas cortas de 15 a 30 minutos cada mes son suficientes para mantener el tema presente.\n\nRefuerza los mensajes con recordatorios visuales en áreas comunes y establece un canal sencillo para que los colaboradores reporten dudas o incidentes sin temor a represalias.\n\nEvalúa periódicamente qué tan bien el equipo aplica lo aprendido y ajusta los temas según los riesgos detectados.",
    categoria: "recomendaciones",
    fuente: "Centro de Respuesta Cibernética Pereira",
    fecha: "2026-06-20",
    imagen: "assets/images/pub-24-concientizacion.webp",
    imagenAlt: "Grupo de personas en una sesión de capacitación",
    recomendaciones: [
      "Implementa sesiones breves y periódicas de concientización en seguridad.",
      "Trata contraseñas seguras, correos sospechosos y navegación segura.",
      "Establece un canal sencillo para reportar dudas o incidentes.",
      "Evalúa periódicamente la aplicación de lo aprendido por el equipo.",
    ],
    relacionadaIds: ["pub-01", "pub-03", "pub-06"],
  },
] satisfies Publication[];

export function getPublicationBySlug(slug: string): Publication | undefined {
  return PUBLICATIONS.find((p) => p.slug === slug);
}

export function getRelatedPublications(
  ids: string[] | undefined,
  excludeId: string,
): Publication[] {
  if (!ids) return [];
  return ids
    .map((id) => PUBLICATIONS.find((p) => p.id === id && p.id !== excludeId))
    .filter((p): p is Publication => !!p);
}

export function getAllCategories(): Category[] {
  return ["amenazas", "vulnerabilidades", "alertas", "recomendaciones"];
}

export function getCategoryLabel(category: Category): string {
  const labels: Record<Category, string> = {
    amenazas: "Amenazas",
    vulnerabilidades: "Vulnerabilidades",
    alertas: "Alertas",
    recomendaciones: "Recomendaciones",
  };
  return labels[category];
}

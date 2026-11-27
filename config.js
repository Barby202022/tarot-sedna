/* ============================================================
   CONFIGURACIÓN DE TAROT SEDNA
   Es el único archivo que hay que tocar para cobrar.

   1) Creá un link de pago por servicio en Mercado Pago
      (Tu negocio > Cobrar > Link de pago) y pegalo abajo
      entre las comillas, en "mpLink".
   2) Mientras un link esté vacío (""), el botón de ese servicio
      abre WhatsApp con el mensaje armado. La web funciona igual.

   IMPORTANTE: acá solo van LINKS de pago públicos.
   Nunca pegues claves, tokens ni credenciales de Mercado Pago.
   ============================================================ */
window.SEDNA = {
  whatsapp: "5491127586483",   // con código de país, sin + ni espacios
  instagram: "tarot.sedna",
  email: "tarotsedna@gmail.com",
  alias: "tarot.sedna",        // alias para donaciones

  mpLinks: {
    sesion:    "https://mpago.la/1HboMTe",  // Sesión de 1 hora        — $25.000
    pregunta1: "https://mpago.la/2v8UzUY",  // 1 pregunta              — $5.000
    pregunta2: "https://mpago.la/1Ni353f",  // 2 preguntas             — $8.000
    pregunta3: "https://mpago.la/1xJB3at"   // 3 preguntas             — $12.000
  },

  // Fotos de tus tiradas. Subí las imágenes al repositorio y listalas acá.
  // Si queda vacío, la sección no se muestra.
  // Ejemplo: { src: "tirada1.jpg", alt: "Tirada de cruz celta" }
  tiradas: [],

  // Testimonios reales, con permiso de la persona.
  // Si queda vacío, la sección no se muestra.
  // Ejemplo: { texto: "…", autor: "Nombre o inicial" }
  testimonios: []
};

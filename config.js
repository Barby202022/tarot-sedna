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
    sesion:    "",  // Sesión de 1 hora        — $25.000
    pregunta1: "",  // 1 pregunta              — $5.000
    pregunta2: "",  // 2 preguntas             — $8.000
    pregunta3: ""   // 3 preguntas             — $12.000
  },

  // Testimonios reales, con permiso de la persona.
  // Si queda vacío, la sección no se muestra.
  // Ejemplo: { texto: "…", autor: "Nombre o inicial" }
  testimonios: []
};

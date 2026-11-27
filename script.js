(function () {
  var cfg = window.SEDNA || {};
  var wa = cfg.whatsapp || "";
  var ig = cfg.instagram || "tarot.sedna";

  function waLink(text) {
    return "https://wa.me/" + wa + "?text=" + encodeURIComponent(text);
  }

  // Botones de servicio: Mercado Pago si hay link, WhatsApp si todavía no.
  document.querySelectorAll("[data-service]").forEach(function (a) {
    var id = a.getAttribute("data-service");
    var name = a.getAttribute("data-name");
    var price = a.getAttribute("data-price");
    var mp = cfg.mpLinks && cfg.mpLinks[id];
    if (mp) {
      a.href = mp;
      a.textContent = "Pagar con Mercado Pago";
      a.rel = "noopener";
    } else {
      a.href = waLink("Hola Sedna! Quiero reservar " + name + " (" + price + ").");
      a.textContent = "Reservar por WhatsApp";
      a.rel = "noopener";
    }
  });

  // Links genéricos de WhatsApp
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-msg") || "Hola Sedna!");
    a.rel = "noopener";
  });

  // Instagram
  document.querySelectorAll("[data-ig]").forEach(function (a) {
    a.href = "https://ig.me/m/" + ig;
  });

  // Testimonios (solo si hay)
  var list = cfg.testimonios || [];
  if (list.length) {
    var box = document.getElementById("quotes");
    list.forEach(function (t) {
      var bq = document.createElement("blockquote");
      var p = document.createElement("p");
      p.textContent = t.texto;
      var c = document.createElement("cite");
      c.textContent = t.autor || "";
      bq.appendChild(p);
      bq.appendChild(c);
      box.appendChild(bq);
    });
    document.getElementById("testimonios").hidden = false;
  }

  // Galería de tiradas (solo si hay fotos en config.js)
  var tiradas = cfg.tiradas || [];
  if (tiradas.length) {
    var gal = document.getElementById("gallery");
    tiradas.forEach(function (t) {
      var fig = document.createElement("figure");
      var im = document.createElement("img");
      im.src = t.src;
      im.alt = t.alt || "Tirada de tarot";
      im.loading = "lazy";
      im.onerror = function () { fig.remove(); };
      fig.appendChild(im);
      gal.appendChild(fig);
    });
    document.getElementById("tiradas").hidden = false;
  }

  // Copiar alias
  var btn = document.getElementById("copy-alias");
  var status = document.getElementById("copy-status");
  if (btn) {
    btn.addEventListener("click", function () {
      var alias = btn.getAttribute("data-alias");
      function done(ok) {
        status.textContent = ok ? "Alias copiado. ¡Gracias!" : "No se pudo copiar. El alias es: " + alias;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(alias).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }
})();

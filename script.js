(function () {
  "use strict";

  // Canal de recepción configurable. Déjalo vacío mientras el sitio sea solo estático.
  // Cuando exista un correo de seguimiento, asígnalo aquí. No publiques un teléfono inventado.
  var CONTACTO = {
    correoRecepcion: ""
  };

  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("menu-principal");
  var form = document.getElementById("demo-form");
  var success = document.getElementById("form-success");
  var successCopy = document.getElementById("success-copy");
  var summary = document.getElementById("success-summary");
  var copyButton = document.getElementById("copy-request");
  var newButton = document.getElementById("new-request");
  var lastSummaryText = "";

  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  function setError(name, message) {
    var field = document.getElementById(name);
    var error = document.querySelector('[data-error-for="' + name + '"]');
    if (field) {
      field.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (error) {
      error.textContent = message || "";
    }
  }

  function valueOf(name) {
    var field = document.getElementById(name);
    return field ? String(field.value || "").trim() : "";
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    var ok = true;
    var nombre = valueOf("nombre");
    var empresa = valueOf("empresa");
    var cargo = valueOf("cargo");
    var correo = valueOf("correo");
    var ciudad = valueOf("ciudad");
    var interes = valueOf("interes");
    var consentimiento = document.getElementById("consentimiento");

    setError("nombre", "");
    setError("empresa", "");
    setError("cargo", "");
    setError("correo", "");
    setError("ciudad", "");
    setError("interes", "");
    setError("consentimiento", "");

    if (nombre.length < 3) {
      setError("nombre", "Escribe tu nombre completo.");
      ok = false;
    }
    if (empresa.length < 2) {
      setError("empresa", "Indica el nombre de la empresa.");
      ok = false;
    }
    if (cargo.length < 2) {
      setError("cargo", "Indica tu cargo.");
      ok = false;
    }
    if (!isEmail(correo)) {
      setError("correo", "Escribe un correo de trabajo válido.");
      ok = false;
    }
    if (ciudad.length < 2) {
      setError("ciudad", "Indica la ciudad.");
      ok = false;
    }
    if (!interes) {
      setError("interes", "Selecciona el tema de la demostración.");
      ok = false;
    }
    if (!consentimiento || !consentimiento.checked) {
      setError("consentimiento", "Necesitamos tu autorización para contactarte.");
      ok = false;
    }

    return ok;
  }

  function collect() {
    return {
      nombre: valueOf("nombre"),
      empresa: valueOf("empresa"),
      cargo: valueOf("cargo"),
      correo: valueOf("correo"),
      ciudad: valueOf("ciudad"),
      interes: valueOf("interes"),
      mensaje: valueOf("mensaje")
    };
  }

  function encodeRecord(data) {
    return [
      data.nombre,
      data.empresa,
      data.cargo,
      data.correo,
      data.ciudad,
      data.interes,
      data.mensaje
    ].map(function (part) {
      return encodeURIComponent(part);
    }).join("|");
  }

  function summaryText(data) {
    var lines = [
      "Solicitud de demostración — ConfIA Colombia",
      "Nombre: " + data.nombre,
      "Empresa: " + data.empresa,
      "Cargo: " + data.cargo,
      "Correo: " + data.correo,
      "Ciudad: " + data.ciudad,
      "Interés: " + data.interes
    ];
    if (data.mensaje) {
      lines.push("Mensaje: " + data.mensaje);
    }
    return lines.join("\n");
  }

  function renderSummary(data) {
    var rows = [
      ["Nombre", data.nombre],
      ["Empresa", data.empresa],
      ["Cargo", data.cargo],
      ["Correo", data.correo],
      ["Ciudad", data.ciudad],
      ["Interés", data.interes]
    ];
    if (data.mensaje) {
      rows.push(["Mensaje", data.mensaje]);
    }

    summary.innerHTML = "";
    rows.forEach(function (row) {
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      summary.appendChild(wrap);
    });
  }

  function persist(data) {
    window.confiaSolicitudDemo = encodeRecord(data);
  }

  function showSuccess(data) {
    lastSummaryText = summaryText(data);
    renderSummary(data);
    form.hidden = true;
    success.hidden = false;

    if (CONTACTO.correoRecepcion) {
      successCopy.textContent = "Tu solicitud quedó lista. Puedes copiar el resumen o enviarlo al correo de recepción configurado para ConfIA Colombia.";
    } else {
      successCopy.textContent = "Tu solicitud quedó lista en esta página. El canal de recepción de ConfIA Colombia se configura al publicar el sitio; mientras tanto, puedes copiar el resumen para compartirlo con un asesor.";
    }

    success.setAttribute("tabindex", "-1");
    success.focus();
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        var firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = collect();
      persist(data);
      showSuccess(data);

      if (CONTACTO.correoRecepcion) {
        var mailto = "mailto:" + encodeURIComponent(CONTACTO.correoRecepcion) +
          "?subject=" + encodeURIComponent("Solicitud de demostración — ConfIA Colombia") +
          "&body=" + encodeURIComponent(summaryText(data));
        window.location.href = mailto;
      }
    });
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      if (!lastSummaryText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummaryText).then(function () {
          copyButton.textContent = "Resumen copiado";
        }).catch(function () {
          window.prompt("Copia el resumen de tu solicitud:", lastSummaryText);
        });
      } else {
        window.prompt("Copia el resumen de tu solicitud:", lastSummaryText);
      }
    });
  }

  if (newButton) {
    newButton.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      copyButton.textContent = "Copiar resumen";
      ["nombre", "empresa", "cargo", "correo", "ciudad", "interes", "consentimiento"].forEach(function (name) {
        setError(name, "");
      });
      document.getElementById("nombre").focus();
    });
  }
})();

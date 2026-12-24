/*!
 * SITALIQ · calendario de reservas para la web del negocio
 *
 * Uso (pegar en la web, donde se quiera ver el calendario):
 *   <div id="sitaliq-reservas"></div>
 *   <script src=".../sitaliq.js" data-negocio="identificador" data-url="https://xxxx.supabase.co"
 *           data-key="clave-publica" data-idioma="es" data-color="#5E4636" defer></script>
 *
 * Opcionales: data-destino="#otro-id"  data-privacidad="https://.../privacidad"
 *             data-fondo="#ffffff"  data-texto="#2B2019"
 * Estilo desde la web: #sitaliq-reservas::part(contenedor), ::part(titulo) y ::part(boton) { … }
 */
(function () {
  'use strict';
  var script = document.currentScript;
  if (!script) return;
  var ds = script.dataset;
  var cfg = {
    negocio: ds.negocio, url: (ds.url || '').replace(/\/+$/, ''), key: ds.key || '',
    idioma: ['es', 'en', 'fr'].indexOf(ds.idioma) >= 0 ? ds.idioma : 'es',
    color: ds.color || '#333333', fondo: ds.fondo || 'transparent', texto: ds.texto || 'inherit',
    privacidad: ds.privacidad || '', destino: ds.destino || '#sitaliq-reservas'
  };

  var T = {
    es: {
      personas: 'Personas', elegirDia: 'Elija un día', elijaDiaMsg: 'Elija un día en el calendario para ver las horas libres.', susDatos: 'Sus datos', persona1: 'persona', personasN: 'personas', turnos: ['Desayuno', 'Almuerzo', 'Comida', 'Merienda', 'Cena'], otras: 'Otras horas', horas: 'Horas disponibles', sinHoras: 'No quedan mesas libres este día. Pruebe otro día.',
      cargando: 'Cargando…', nombre: 'Nombre y apellidos', contacto: 'Correo electrónico', telefono: 'Teléfono', comentarios: 'Comentarios (opcional)',
      comentariosPh: 'Alergias, trona, celebración…', reservar: 'Reservar', enviando: 'Enviando…',
      confirmada: '¡Reserva confirmada!', pendiente: 'Solicitud recibida', pendienteTxt: 'El restaurante confirmará su reserva en breve.',
      codigo: 'Código de reserva', otra: 'Hacer otra reserva', cambiar: 'Cambiar', grupo: 'Para grupos de más de {n} personas, contacte con nosotros',
      llamar: 'llamando al', privacidad: 'Sus datos se usarán solo para gestionar esta reserva.', politica: 'Política de privacidad',
      error: 'No se ha podido conectar. Inténtelo de nuevo en unos minutos.', pers: 'pers.',
      pausado: 'Ahora mismo no aceptamos reservas online.', pausadoTel: 'Puede reservar llamando al',
      E: { HORA: 'Elija un día y una hora.', NOMBRE: 'Escriba su nombre y apellidos.', CONTACTO: 'Escriba un correo electrónico válido.', TELEFONO: 'Escriba un teléfono válido.', PERSONAS: 'Número de personas no válido.',
        HORA_NO_DISPONIBLE: 'Lo sentimos, esa hora acaba de ocuparse. Elija otra.', LIMITE_CLIENTE: 'Ya tiene el máximo de reservas para ese día.',
        DEMASIADAS: 'Hay muchas solicitudes ahora mismo. Inténtelo en unos minutos.', NEGOCIO_NO_EXISTE: 'Calendario mal configurado (negocio no encontrado).', ONLINE_PAUSADO: 'Ahora mismo no aceptamos reservas online.',
        COMENTARIOS: 'El comentario es demasiado largo.' }
    },
    en: {
      personas: 'Guests', elegirDia: 'Choose a day', elijaDiaMsg: 'Choose a day on the calendar to see available times.', susDatos: 'Your details', persona1: 'guest', personasN: 'guests', turnos: ['Breakfast', 'Brunch', 'Lunch', 'Afternoon', 'Dinner'], otras: 'Other times', horas: 'Available times', sinHoras: 'No tables left on this day. Please try another day.',
      cargando: 'Loading…', nombre: 'Full name', contacto: 'Email', telefono: 'Phone', comentarios: 'Comments (optional)',
      comentariosPh: 'Allergies, high chair, celebration…', reservar: 'Book', enviando: 'Sending…',
      confirmada: 'Booking confirmed!', pendiente: 'Request received', pendienteTxt: 'The restaurant will confirm your booking shortly.',
      codigo: 'Booking code', otra: 'Make another booking', cambiar: 'Change', grupo: 'For groups of more than {n}, please contact us',
      llamar: 'by calling', privacidad: 'Your details will only be used to manage this booking.', politica: 'Privacy policy',
      error: 'Could not connect. Please try again in a few minutes.', pers: 'guests',
      pausado: 'We are not taking online bookings right now.', pausadoTel: 'You can book by calling',
      E: { HORA: 'Please choose a day and a time.', NOMBRE: 'Please enter your full name.', CONTACTO: 'Please enter a valid email address.', TELEFONO: 'Please enter a valid phone number.', PERSONAS: 'Invalid number of guests.',
        HORA_NO_DISPONIBLE: 'Sorry, that time has just been taken. Please choose another.', LIMITE_CLIENTE: 'You already have the maximum bookings for that day.',
        DEMASIADAS: 'Too many requests right now. Please try again in a few minutes.', NEGOCIO_NO_EXISTE: 'Booking calendar misconfigured (business not found).', ONLINE_PAUSADO: 'We are not taking online bookings right now.',
        COMENTARIOS: 'The comment is too long.' }
    },
    fr: {
      personas: 'Personnes', elegirDia: 'Choisissez un jour', elijaDiaMsg: 'Choisissez un jour dans le calendrier pour voir les horaires libres.', susDatos: 'Vos coordonnées', persona1: 'personne', personasN: 'personnes', turnos: ['Petit-déjeuner', 'Brunch', 'Déjeuner', 'Goûter', 'Dîner'], otras: 'Autres horaires', horas: 'Horaires disponibles', sinHoras: 'Plus de tables libres ce jour-là. Essayez un autre jour.',
      cargando: 'Chargement…', nombre: 'Nom et prénom', contacto: 'E-mail', telefono: 'Téléphone', comentarios: 'Commentaires (facultatif)',
      comentariosPh: 'Allergies, chaise haute, anniversaire…', reservar: 'Réserver', enviando: 'Envoi…',
      confirmada: 'Réservation confirmée !', pendiente: 'Demande reçue', pendienteTxt: 'Le restaurant confirmera votre réservation sous peu.',
      codigo: 'Code de réservation', otra: 'Faire une autre réservation', cambiar: 'Modifier', grupo: 'Pour les groupes de plus de {n} personnes, contactez-nous',
      llamar: 'au', privacidad: 'Vos données ne serviront qu’à gérer cette réservation.', politica: 'Politique de confidentialité',
      error: 'Connexion impossible. Réessayez dans quelques minutes.', pers: 'pers.',
      pausado: 'Nous ne prenons pas de réservations en ligne pour le moment.', pausadoTel: 'Vous pouvez réserver en appelant le',
      E: { HORA: 'Choisissez un jour et un horaire.', NOMBRE: 'Indiquez vos nom et prénom.', CONTACTO: 'Indiquez une adresse e-mail valide.', TELEFONO: 'Indiquez un numéro de téléphone valide.', PERSONAS: 'Nombre de personnes non valide.',
        HORA_NO_DISPONIBLE: 'Désolé, cet horaire vient d’être pris. Choisissez-en un autre.', LIMITE_CLIENTE: 'Vous avez déjà le maximum de réservations pour ce jour.',
        DEMASIADAS: 'Trop de demandes en ce moment. Réessayez dans quelques minutes.', NEGOCIO_NO_EXISTE: 'Calendrier mal configuré (établissement introuvable).', ONLINE_PAUSADO: 'Nous ne prenons pas de réservations en ligne pour le moment.',
        COMENTARIOS: 'Le commentaire est trop long.' }
    }
  }[cfg.idioma];
  var LOCALE = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR' }[cfg.idioma];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // Fechas como texto AAAA-MM-DD y cálculos en UTC: sin saltos por zona horaria
  function aFecha(s) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function aTexto(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function sumar(s, n) { var d = aFecha(s); d.setUTCDate(d.getUTCDate() + n); return aTexto(d); }
  function fmt(s, op) { var t = new Intl.DateTimeFormat(LOCALE, Object.assign({ timeZone: 'UTC' }, op)).format(aFecha(s)); return t.charAt(0).toUpperCase() + t.slice(1); }

  function rpc(nombre, cuerpo) {
    var h = { 'Content-Type': 'application/json', apikey: cfg.key };
    if (/^eyJ/.test(cfg.key)) h.Authorization = 'Bearer ' + cfg.key; // clave "anon" antigua (JWT)
    return fetch(cfg.url + '/rest/v1/rpc/' + nombre, { method: 'POST', headers: h, body: JSON.stringify(cuerpo) })
      .then(function (r) {
        return r.json().catch(function () { return null; }).then(function (j) {
          if (!r.ok) { var e = new Error((j && j.message) || 'HTTP ' + r.status); e.codigo = (j && j.message) || ''; throw e; }
          return j;
        });
      });
  }
  function textoError(e) { return (e && T.E[e.codigo]) || T.error; }

  // ------------------------------------------------------------ montaje
  var host = document.querySelector(cfg.destino);
  if (!host) { host = document.createElement('div'); script.parentNode.insertBefore(host, script); }
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

  // Estilo genérico: sin caja propia, hereda letra, tamaño y colores de la web; medidas en em
  var L = 'rgba(127,127,127,.3)', SUAVE = 'rgba(127,127,127,.1)';
  var CSS = ':host{all:initial;display:block;font:inherit;color:' + cfg.texto + '}' +
    '*{box-sizing:border-box}.rw{font:inherit;color:inherit;background:' + cfg.fondo + ';max-width:40em;margin:0 auto;line-height:1.35;font-size:.92em;container-type:inline-size}' +
    '.eleccion{display:grid;gap:1.1em}@container (min-width:30em){.eleccion{grid-template-columns:1.3fr 1fr;gap:1.6em;align-items:start}}' +
    '.col-cal,.col-horas{min-width:0}.aviso-dia{font-size:.88em;opacity:.65;margin:.2em 0;padding:.2em 0}' +
    '.dia-elegido{font-size:.85em;opacity:.7;margin:0 0 .45em;display:inline-block}.dia-elegido::first-letter{text-transform:uppercase}.turno{font-size:.8em;opacity:.6;margin:.7em 0 .3em;font-weight:600}.col-horas h3+.turno{margin-top:0}.eleccion{margin-top:1em}form{margin-top:1.4em;display:grid;column-gap:1em}form>*{grid-column:1/-1}@container (min-width:30em){form{grid-template-columns:1fr 1fr}form>label:nth-of-type(2),form>label:nth-of-type(3){grid-column:auto}}' +
    '.rw h3{font-size:1em;margin:.9em 0 .35em;font-weight:600}.rw h3:first-child{margin-top:0}' +
    '.fila-pers{display:flex;align-items:center;gap:.6em;margin:0;opacity:1;font-size:1em}.fila-pers span{font-weight:600}.pers{display:inline-flex;align-items:center;border:1px solid ' + L + ';border-radius:4px}.pers button{width:2em;height:1.9em;border:0;background:transparent;color:inherit;font:inherit;font-size:1.05em;cursor:pointer;line-height:1}.pers button:hover:not(:disabled){background:' + SUAVE + '}.pers button:disabled{opacity:.3;cursor:default}.pers b{min-width:1.8em;text-align:center;font-weight:600}' +
    '.mes{display:flex;align-items:center;justify-content:space-between;margin-bottom:.25em}.mes b{font-weight:600;display:inline-block}.mes b::first-letter{text-transform:uppercase}' +
    '.mes button{border:0;background:transparent;font:inherit;font-size:1.6em;line-height:1;cursor:pointer;color:' + cfg.color + ';padding:0 .35em .1em;border-radius:4px}.mes button:hover:not(:disabled){background:' + SUAVE + '}.mes button:disabled{opacity:.2;cursor:default}' +
    '.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;text-align:center}.cal .dsem{font-size:.75em;opacity:.55;padding:.15em 0}' +
    '.cal button{height:1.95em;border:1px solid transparent;border-radius:4px;background:transparent;color:inherit;font:inherit;font-size:.95em;cursor:pointer;padding:0}' +
    '.cal button:hover:not(:disabled){border-color:' + L + '}.cal button:disabled{opacity:.25;cursor:default}' +
    '.cal button.sel{background:' + cfg.color + ';border-color:' + cfg.color + ';color:#fff}.cal .hoy{font-weight:700}' +
    '@container (max-width:30em){.rw input,.rw textarea{font-size:16px}.rw .cal button{height:38px}.rw .horas button{min-height:40px}.rw .pers button{width:40px;height:36px}}' +
    '.horas{display:grid;grid-template-columns:repeat(auto-fill,minmax(3.6em,1fr));gap:.3em}.horas button{border:1px solid ' + L + ';background:transparent;color:inherit;border-radius:4px;padding:.3em 0;font:inherit;font-size:.88em;cursor:pointer}' +
    '.horas button:hover{background:' + SUAVE + '}.horas button.sel{background:' + cfg.color + ';border-color:' + cfg.color + ';color:#fff}' +
    '.nota{font-size:.9em;opacity:.7;margin:.4em 0}.err{color:#B42318;font-size:.9em;margin:.5em 0}' +
    'label{display:block;font-size:.85em;margin:.8em 0 0;opacity:.8}input,textarea{display:block;width:100%;margin-top:.3em;font:inherit;font-size:1em;color:inherit;background:transparent;border:1px solid ' + L + ';border-radius:4px;padding:.5em .65em}' +
    'textarea{min-height:4em;resize:vertical}input:focus,textarea:focus{outline:1px solid ' + cfg.color + ';outline-offset:0;border-color:' + cfg.color + '}' +
    '.resumen{margin:0 0 .2em;font-size:.9em}' +
    '.resumen button,.enlace{border:0;background:none;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:0}' +
    '.enviar{width:100%;margin-top:1em;border:0;border-radius:4px;background:' + cfg.color + ';color:#fff;font:inherit;font-weight:600;padding:.75em;cursor:pointer}.enviar:hover{opacity:.9}.enviar:disabled{opacity:.6}' +
    '.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}.ok{text-align:center;padding:.5em 0}.ok .cod{font-size:1.5em;font-weight:700;letter-spacing:.1em;margin:.25em 0 .8em}' +
    '.priv{font-size:.75em;opacity:.6;margin-top:.7em}.priv a{color:inherit}' +
    '.mensaje{margin:0 0 .8em;padding:.6em .75em;border-left:2px solid ' + L + ';font-size:.9em;line-height:1.45}' +
    '.reserva{min-height:13em}' +
    '.pie{margin:1em 0 0;padding-top:.7em;border-top:1px solid ' + L + ';font-size:.8em;opacity:.7}';

  var E = { info: null, personas: 2, mes: null, fecha: null, horas: null, hora: null, cargandoHoras: false, error: '', fin: null };

  function enlaceTel() {
    return '<a class="enlace" href="tel:' + esc(E.info.telefono.replace(/[^\d+]/g, '')) + '">' + esc(E.info.telefono) + '</a>';
  }
  function pintar() {
    var h = '<style>' + CSS + '</style><div class="rw" part="contenedor">';
    if (!E.info) { h += '<p class="nota">' + (E.error ? esc(E.error) : T.cargando) + '</p></div>'; root.innerHTML = h; return; }
    if (E.fin) { root.innerHTML = h + pintarFin() + '</div>'; enlazar(); return; }
    if (E.info.mensaje) h += '<p class="mensaje">' + esc(E.info.mensaje) + '</p>';
    if (E.info.online === false) {
      h += '<p class="nota">' + T.pausado + (E.info.telefono ? ' ' + T.pausadoTel + ' ' + enlaceTel() + '.' : '') + '</p>';
      root.innerHTML = h + '</div>'; enlazar(); return;
    }
    var max = E.info.max_personas;
    // Personas: − número + en una sola línea
    h += '<div class="fila-pers"><span part="titulo">' + T.personas + '</span><div class="pers"><button type="button" data-p="-1" aria-label="−" ' + (E.personas <= 1 ? 'disabled' : '') + '>−</button>' +
      '<b aria-live="polite">' + E.personas + '</b><button type="button" data-p="1" aria-label="+" ' + (E.personas >= max ? 'disabled' : '') + '>+</button></div></div>';
    if (E.personas >= max && !E.info.provisional) {
      h += '<p class="nota">' + esc(T.grupo.replace('{n}', max)) + (E.info.telefono ? ' ' + T.llamar + ' <a class="enlace" href="tel:' +
        esc(E.info.telefono.replace(/[^\d+]/g, '')) + '">' + esc(E.info.telefono) + '</a>' : '') + '.</p>';
    }
    // Calendario a la izquierda y horas a la derecha (una debajo de otra si no cabe)
    h += '<div class="eleccion"><div class="col-cal"><h3 part="titulo">' + T.elegirDia + '</h3>' + pintarMes() + '</div><div class="col-horas' + (E.info.provisional ? ' reserva' : '') + '"><h3 part="titulo">' + T.horas + '</h3>';
    if (E.info.provisional) h += '';
    else if (!E.fecha) h += '<p class="aviso-dia">' + T.elijaDiaMsg + '</p>';
    else {
      if (E.cargandoHoras) h += '<p class="nota">' + T.cargando + '</p>';
      else if (E.horas && !E.horas.length) h += '<p class="aviso-dia">' + T.sinHoras + '</p>';
      else if (E.horas) h += gruposHoras().map(function (g) {
        return (g.nombre ? '<p class="turno">' + esc(g.nombre) + '</p>' : '') + '<div class="horas">' +
          g.horas.map(function (x) { return '<button data-h="' + x + '" class="' + (x === E.hora ? 'sel' : '') + '">' + x + '</button>'; }).join('') + '</div>';
      }).join('');
    }
    h += '</div></div>';
    {
      h += '<form novalidate><h3 part="titulo">' + T.susDatos + '</h3>' +
        '<label>' + T.nombre + '<input name="nombre" required maxlength="120" autocomplete="name"></label>' +
        '<label>' + T.contacto + '<input name="contacto" type="email" required maxlength="200" autocomplete="email" inputmode="email"></label>' +
        '<label>' + T.telefono + '<input name="telefono" type="tel" required maxlength="40" autocomplete="tel" inputmode="tel"></label>' +
        '<label>' + T.comentarios + '<textarea name="comentarios" maxlength="1000" placeholder="' + esc(T.comentariosPh) + '"></textarea></label>' +
        '<input class="hp" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="err" role="alert">' + esc(E.error) + '</p>' +
        '<button class="enviar" part="boton" type="submit">' + T.reservar + '</button>' +
        '<p class="priv">' + T.privacidad + (cfg.privacidad ? ' <a href="' + esc(cfg.privacidad) + '" target="_blank" rel="noopener">' + T.politica + '</a>' : '') + '</p></form>';
    }
    // Lo que el cliente ya ha escrito se mantiene al cambiar de día u hora
    var antes = root.querySelector('form'), escrito = {};
    if (antes) ['nombre', 'contacto', 'telefono', 'comentarios'].forEach(function (k) { escrito[k] = antes[k].value; });
    root.innerHTML = h + '</div>';
    var ahora = root.querySelector('form');
    if (ahora) Object.keys(escrito).forEach(function (k) { ahora[k].value = escrito[k]; });
    enlazar();
  }

  // Horas del día elegido separadas por turno (el nombre que puso el negocio o, si no, el de la hora)
  function gruposHoras() {
    var dsem = (aFecha(E.fecha).getUTCDay() + 6) % 7 + 1, quedan = E.horas.slice(), grupos = [];
    (E.info.turnos || []).filter(function (t) { return t.dia === dsem; }).forEach(function (t) {
      var hs = quedan.filter(function (x) { return x >= t.i && x <= t.u; });
      if (!hs.length) return;
      quedan = quedan.filter(function (x) { return hs.indexOf(x) < 0; });
      grupos.push({ nombre: t.nombre || T.turnos[t.i < '11:00' ? 0 : t.i < '12:30' ? 1 : t.i < '16:30' ? 2 : t.i < '19:30' ? 3 : 4], horas: hs });
    });
    if (quedan.length) grupos.push({ nombre: grupos.length ? T.otras : '', horas: quedan });
    return grupos;
  }

  function abierto(f) {
    var i = E.info, dsem = (aFecha(f).getUTCDay() + 6) % 7 + 1;
    return f >= i.hoy && f <= sumar(i.hoy, i.max_dias) && i.dias.indexOf(dsem) >= 0 && i.cerrados.indexOf(f) < 0;
  }

  function pintarMes() {
    var i = E.info, m = aFecha(E.mes), ini = aTexto(m);
    var primero = (m.getUTCDay() + 6) % 7; // lunes = 0
    var finMes = aFecha(ini); finMes.setUTCMonth(finMes.getUTCMonth() + 1); finMes.setUTCDate(0);
    var ant = aTexto(new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() - 1, 1)));
    var sig = aTexto(new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1)));
    var h = '<div class="mes"><button data-mes="' + ant + '" aria-label="‹" ' + (ini <= i.hoy.slice(0, 8) + '01' ? 'disabled' : '') + '>‹</button><b>' +
      esc(fmt(ini, { month: 'long', year: 'numeric' })) + '</b><button data-mes="' + sig + '" aria-label="›" ' + (sig > sumar(i.hoy, i.max_dias) ? 'disabled' : '') + '>›</button></div><div class="cal">';
    for (var k = 0; k < 7; k++) h += '<span class="dsem">' + esc(fmt(sumar('2024-01-01', k), { weekday: 'narrow' })) + '</span>';
    for (k = 0; k < primero; k++) h += '<span></span>';
    for (var d = 1; d <= finMes.getUTCDate(); d++) {
      var f = ini.slice(0, 8) + pad(d);
      h += '<button data-f="' + f + '" class="' + (f === E.fecha ? 'sel ' : '') + (f === i.hoy ? 'hoy' : '') + '" ' + (abierto(f) ? '' : 'disabled') +
        ' aria-label="' + esc(fmt(f, { weekday: 'long', day: 'numeric', month: 'long' })) + '">' + d + '</button>';
    }
    return h + '</div>';
  }

  function pintarFin() {
    var r = E.fin, ok = r.estado === 'confirmada';
    return '<div class="ok"><h3 part="titulo">' + (ok ? T.confirmada : T.pendiente) + '</h3>' + (ok ? '' : '<p class="nota">' + T.pendienteTxt + '</p>') +
      '<p><b>' + esc(fmt(r.fecha, { weekday: 'long', day: 'numeric', month: 'long' })) + ' · ' + esc(r.hora) + ' · ' + r.personas + ' ' + T.pers + '</b></p>' +
      '<p class="nota">' + T.codigo + '</p><div class="cod">' + esc(r.codigo) + '</div><button class="enlace" data-otra>' + T.otra + '</button></div>';
  }

  function enlazar() {
    var ponerPers = function (n) { E.personas = Math.max(1, Math.min(E.info.max_personas, n)); E.hora = null; E.error = ''; if (E.fecha) cargarHoras(); else pintar(); };
    each('[data-p]', function (b) { b.onclick = function () { ponerPers(E.personas + +b.dataset.p); }; });
    each('[data-mes]', function (b) { b.onclick = function () { E.mes = b.dataset.mes; pintar(); }; });
    each('[data-f]', function (b) { b.onclick = function () { E.fecha = b.dataset.f; E.hora = null; E.error = ''; cargarHoras(); }; });
    each('[data-h]', function (b) { b.onclick = function () { E.hora = b.dataset.h; E.error = ''; pintar(); var n = root.querySelector('input[name=nombre]'); if (n) n.focus(); }; });
    each('[data-cambiar]', function (b) { b.onclick = function () { E.hora = null; E.error = ''; pintar(); }; });
    each('[data-otra]', function (b) { b.onclick = function () { E.fin = null; E.fecha = null; E.horas = null; E.hora = null; pintar(); }; });
    var f = root.querySelector('form');
    if (f) f.onsubmit = enviar;
  }
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }

  function cargarHoras() {
    E.auto = false; E.cargandoHoras = true; E.horas = null; pintar();
    var pedido = E.fecha + '|' + E.personas;
    rpc('reservas_horas', { p_slug: cfg.negocio, p_fecha: E.fecha, p_personas: E.personas })
      .then(function (h) { if (pedido === E.fecha + '|' + E.personas) { E.horas = h || []; } })
      .catch(function (e) { E.horas = null; E.error = textoError(e); })
      .then(function () { E.cargandoHoras = false; pintar(); });
  }

  function enviar(ev) {
    ev.preventDefault();
    var f = ev.target, btn = f.querySelector('.enviar');
    if (f.web.value) return; // trampa para robots
    var datos = { nombre: f.nombre.value.trim(), contacto: f.contacto.value.trim(), telefono: f.telefono.value.trim(), comentarios: f.comentarios.value.trim() };
    if (!E.fecha || !E.hora) return mostrarError(f, T.E.HORA);
    if (datos.nombre.length < 2) return mostrarError(f, T.E.NOMBRE);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(datos.contacto)) return mostrarError(f, T.E.CONTACTO);
    if (!/^\+?[0-9 ().-]{6,25}$/.test(datos.telefono)) return mostrarError(f, T.E.TELEFONO);
    btn.disabled = true; btn.textContent = T.enviando;
    rpc('reservas_crear', { p_slug: cfg.negocio, p_fecha: E.fecha, p_hora: E.hora, p_personas: E.personas, p_nombre: datos.nombre,
      p_contacto: datos.contacto, p_comentarios: datos.comentarios || null, p_idioma: cfg.idioma, p_telefono: datos.telefono || null })
      .then(function (r) { E.fin = r; E.error = ''; pintar(); host.scrollIntoView({ behavior: 'smooth', block: 'start' }); })
      .catch(function (e) {
        btn.disabled = false; btn.textContent = T.reservar;
        if (e.codigo === 'HORA_NO_DISPONIBLE') { E.hora = null; E.error = textoError(e); cargarHoras(); return; }
        mostrarError(f, textoError(e));
      });
  }
  function mostrarError(f, msg) { E.error = msg; f.querySelector('.err').textContent = msg; }

  // ------------------------------------------------------------ inicio
  if (!cfg.negocio || !/^https:\/\//.test(cfg.url) || !cfg.key) { E.error = T.E.NEGOCIO_NO_EXISTE; pintar(); return; }

  // Para que se vea al instante: se dibuja ya la forma final (con lo guardado de la última visita, si lo hay)
  // y los datos de los días y las horas de hoy se piden a la vez; al llegar se rellenan sin mover nada.
  var ahora = new Date(), HOY = ahora.getFullYear() + '-' + pad(ahora.getMonth() + 1) + '-' + pad(ahora.getDate());
  var CLAVE = 'sitaliq:' + cfg.negocio + ':' + cfg.idioma, guardado = null;
  try { guardado = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) {}
  var horasHoy = rpc('reservas_horas', { p_slug: cfg.negocio, p_fecha: HOY, p_personas: 2 }).catch(function () { return null; });

  if (guardado && guardado.info && guardado.info.hoy === HOY) {
    E.info = guardado.info; E.mes = HOY.slice(0, 8) + '01'; E.personas = Math.min(2, E.info.max_personas);
    var gh = guardado.horas;
    if (gh && gh.fecha && gh.horas && gh.horas.length && abierto(gh.fecha)) { // del mismo día: se muestran ya y se actualizan enseguida
      var yaHora = pad(ahora.getHours()) + ':' + pad(ahora.getMinutes());
      E.horas = gh.fecha === HOY ? gh.horas.filter(function (x) { return x > yaHora; }) : gh.horas; // sin las horas que ya han pasado
      if (E.horas.length) { E.fecha = gh.fecha; E.auto = true; E.mes = gh.fecha.slice(0, 8) + '01'; } else E.horas = null;
    }
  } else {
    E.info = { provisional: true, max_personas: 99, hoy: HOY, max_dias: 0, dias: [], cerrados: [], turnos: [] };
    E.mes = HOY.slice(0, 8) + '01';
  }
  pintar();

  rpc('reservas_info', { p_slug: cfg.negocio }).then(function (info) {
    if (!info) throw Object.assign(new Error('x'), { codigo: 'NEGOCIO_NO_EXISTE' });
    var antes = E.info;
    E.info = info;
    E.personas = Math.min(E.personas, info.max_personas);
    if (E.fecha && !abierto(E.fecha)) { E.fecha = null; E.horas = null; E.hora = null; E.auto = false; }
    if (!E.fecha) E.mes = info.hoy.slice(0, 8) + '01';
    pintar();
    guardar();
    if (!E.fecha || E.auto) primerDiaLibre(); // también refresca las horas que venían de la visita anterior
  }).catch(function (e) { E.info = null; E.error = textoError(e); pintar(); });

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify({ t: Date.now(), info: E.info, horas: E.auto ? { fecha: E.fecha, horas: E.horas } : null })); } catch (e) {}
  }

  // Al abrir, se elige solo el primer día con horas libres (hoy o los siguientes, hasta 14 días abiertos)
  function primerDiaLibre() {
    var f = E.info.hoy, intentos = 0, fin = sumar(E.info.hoy, E.info.max_dias);
    function probar() {
      while (f <= fin && !abierto(f)) f = sumar(f, 1);
      if (f > fin || ++intentos > 14 || (E.fecha && !E.auto)) return;
      var dia = f, pers = E.personas;
      var pedido = (dia === HOY && pers === 2) ? horasHoy : rpc('reservas_horas', { p_slug: cfg.negocio, p_fecha: dia, p_personas: pers });
      pedido.then(function (h) {
        if ((E.fecha && !E.auto) || pers !== E.personas) return; // el cliente ya ha elegido algo
        if (h && h.length) {
          var igual = E.fecha === dia && JSON.stringify(E.horas) === JSON.stringify(h);
          E.fecha = dia; E.horas = h; E.auto = true; E.mes = dia.slice(0, 8) + '01';
          if (E.hora && h.indexOf(E.hora) < 0) E.hora = null;
          if (!igual) pintar();
          guardar();
        } else { f = sumar(dia, 1); probar(); }
      }).catch(function () {});
    }
    probar();
  }
})();

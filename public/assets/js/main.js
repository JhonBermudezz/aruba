/* One Happy Picnic Aruba */
(() => {
  'use strict';

  // Contact settings. Fill these in to switch the booking flow to WhatsApp and show the email.
  const CONFIG = {
    whatsapp: '',            // digits only with country code, for example '2975551234'
    phone: '',               // digits only with country code, for the call button
    email: '',               // for example 'hello@onehappypicnicaruba.com'
    instagram: 'onehappypicnic.aruba',
  };

  const ARUBA = { lat: 12.52, lon: -70.03, utcOffset: -4 }; // Aruba keeps UTC-4 all year, no daylight saving
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.__ohpReady = true;
  const ES = document.documentElement.lang === 'es';
  const tr = (en, es) => (ES ? es : en);

  /* ---------- Sunset time (NOAA almanac method, accurate to about two minutes) ---------- */
  function sunsetHour(y, m, d) {
    const R = Math.PI / 180;
    const N = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
    const lngHour = ARUBA.lon / 15;
    const t = N + (18 - lngHour) / 24;
    const M = 0.9856 * t - 3.289;
    const L = (M + 1.916 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R) + 282.634 + 360) % 360;
    let RA = (Math.atan(0.91764 * Math.tan(L * R)) / R + 360) % 360;
    RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    const sinDec = 0.39782 * Math.sin(L * R);
    const cosDec = Math.cos(Math.asin(sinDec));
    const cosH = (Math.cos(90.833 * R) - sinDec * Math.sin(ARUBA.lat * R)) / (cosDec * Math.cos(ARUBA.lat * R));
    const H = Math.acos(cosH) / R / 15;
    const T = H + RA - 0.06571 * t - 6.622;
    return (((T - lngHour + ARUBA.utcOffset) % 24) + 24) % 24;
  }
  function fmtHour(h) {
    let mins = Math.round(h * 60);
    const hh = Math.floor(mins / 60) % 24; mins %= 60;
    const suffix = hh >= 12 ? 'PM' : 'AM';
    return `${((hh + 11) % 12) + 1}:${String(mins).padStart(2, '0')} ${suffix}`;
  }
  const roundQuarter = (h) => Math.round(h * 4) / 4;
  function arubaNow() {
    const now = new Date(Date.now() + ARUBA.utcOffset * 3600e3);
    return { y: now.getUTCFullYear(), m: now.getUTCMonth() + 1, d: now.getUTCDate(), h: now.getUTCHours() + now.getUTCMinutes() / 60 };
  }
  function addDays({ y, m, d }, n) {
    const t = new Date(Date.UTC(y, m - 1, d + n));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }
  const isoDate = ({ y, m, d }) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const fmtDate = ({ y, m, d }, opts) => new Intl.DateTimeFormat(ES ? 'es-ES' : 'en-US', { timeZone: 'UTC', ...opts }).format(new Date(Date.UTC(y, m - 1, d)));

  // After sunset in Aruba, every live time on the page switches to tomorrow's sunset.
  const sunsetDay = (() => {
    const now = arubaNow();
    const late = now.h > sunsetHour(now.y, now.m, now.d) + 0.5;
    return { ...(late ? addDays(now, 1) : now), tomorrow: late, year: now.y };
  })();

  (function paintSunset() {
    const day = sunsetDay;
    const todayLabel = day.tomorrow ? tr('Sunset tomorrow', 'Atardecer mañana') : tr('Sunset today', 'Atardecer hoy');
    const finalLabel = day.tomorrow ? tr('Tomorrow’s sunset in Aruba', 'Atardecer de mañana en Aruba') : tr('Tonight’s sunset in Aruba', 'Atardecer de hoy en Aruba');
    const time = fmtHour(sunsetHour(day.y, day.m, day.d));
    $$('[data-sunset-today]').forEach((el) => { el.textContent = time; });
    $$('[data-sunset-label]').forEach((el) => { el.textContent = todayLabel; });
    $$('[data-final-sunset]').forEach((el) => { el.textContent = `${finalLabel}: ${time}`; });
    $$('[data-year]').forEach((el) => { el.textContent = String(day.year); });
  })();

  /* ---------- Contact links ---------- */
  const igDm = `https://ig.me/m/${CONFIG.instagram}`;
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  if (CONFIG.whatsapp) {
    $$('[data-wa]').forEach((a) => { a.href = waLink(tr('Hi One Happy Picnic, I have a question about a picnic.', 'Hola One Happy Picnic, tengo una pregunta sobre un picnic.')); a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; });
    $$('[data-wa-item]').forEach((li) => { li.hidden = false; });
  }
  if (CONFIG.phone) {
    $$('[data-call]').forEach((a) => { a.href = `tel:+${CONFIG.phone}`; a.hidden = false; });
    $$('[data-phone-item]').forEach((li) => { li.hidden = false; });
  }
  const dock = $('[data-dock]');
  if (dock && (CONFIG.whatsapp || CONFIG.phone)) { dock.hidden = false; document.body.classList.add('has-dock'); }
  if (CONFIG.email) {
    $$('[data-email]').forEach((a) => { a.href = `mailto:${CONFIG.email}`; a.hidden = false; });
    $$('[data-email-text]').forEach((el) => { el.textContent = CONFIG.email; });
    $$('[data-email-item]').forEach((li) => { li.hidden = false; });
  }
  if (CONFIG.phone) $$('[data-phone-text]').forEach((el) => { el.textContent = `+${CONFIG.phone}`; });

  // Where a composed message goes: WhatsApp when configured, otherwise Instagram chat.
  function wireSendLink(link, message) {
    const icon = $('[data-send-icon]', link);
    const label = $('[data-send-label]', link);
    if (CONFIG.whatsapp) {
      link.href = waLink(message);
      if (icon) icon.setAttribute('href', '#i-whatsapp-logo');
      if (label) label.textContent = tr('Open WhatsApp', 'Abrir WhatsApp');
      window.open(link.href, '_blank', 'noopener');
    } else {
      link.href = igDm;
      if (icon) icon.setAttribute('href', '#i-instagram-logo');
      if (label) label.textContent = tr('Send on Instagram', 'Enviar por Instagram');
    }
  }
  function copyText(text, labelEl, reset) {
    const done = (msg) => { labelEl.textContent = msg; setTimeout(() => { labelEl.textContent = reset; }, 2400); };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove(); done(ok ? tr('Copied', 'Copiado') : tr('Copy failed. Select the text instead.', 'No se pudo copiar. Selecciona el texto.'));
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => done(tr('Copied', 'Copiado')), fallback);
    else fallback();
  }

  /* ---------- Mobile menu with morphing burger ---------- */
  const burger = $('.burger');
  const menu = $('#menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? tr('Close menu', 'Cerrar menú') : tr('Open menu', 'Abrir menú'));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(() => $('a', menu)?.focus({ preventScroll: true }), 300);
  }
  burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Tagline: words light up one at a time ---------- */
  const tagline = $('[data-reveal-words]');
  if (tagline) {
    const words = [];
    const wrap = (node, accent) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const span = document.createElement('span');
            span.className = `w${accent ? ' w--accent' : ''}`;
            span.textContent = part;
            words.push(span); frag.appendChild(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          wrap(child, accent || child.hasAttribute('data-accent'));
        }
      });
    };
    wrap(tagline, false);
    if (reduceMotion) {
      words.forEach((w) => w.classList.add('is-lit'));
    } else {
      let ticking = false;
      const update = () => {
        ticking = false;
        const line = window.innerHeight * 0.66;
        words.forEach((w) => w.classList.toggle('is-lit', w.getBoundingClientRect().top < line));
      };
      const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      const watch = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); update(); }
        else { window.removeEventListener('scroll', onScroll); update(); }
      });
      watch.observe(tagline);
    }
  }

  /* ---------- How it works: timelines synced to the day's sunset ---------- */
  const S = sunsetHour(sunsetDay.y, sunsetDay.m, sunsetDay.d);
  const start = roundQuarter(S - 1.75);
  const nightStart = roundQuarter(S + 0.5);
  const times = { today: tr('Today', 'Hoy'), sameday: tr('Same day', 'El mismo día'), start: fmtHour(start), sunset: fmtHour(S), end: fmtHour(start + 2), nstart: fmtHour(nightStart), nend: fmtHour(nightStart + 2) };
  $$('.how').forEach((how) => {
    $$('[data-time]', how).forEach((el) => { if (times[el.dataset.time]) el.textContent = times[el.dataset.time]; });
    const dayLabel = $('[data-how-day]', how);
    if (dayLabel && sunsetDay.tomorrow) dayLabel.textContent = tr('tomorrow’s', 'de mañana');

    const steps = $$('.how__step', how);
    const frames = $$('.how__frame img', how);
    const clock = $('[data-how-clock]', how);
    const rail = $('.how__rail', how);
    const list = $('.how__steps', how);
    const setActive = (i) => {
      steps.forEach((st, j) => { st.classList.toggle('is-active', j === i); st.classList.toggle('is-passed', j < i); });
      frames.forEach((img, j) => img.classList.toggle('is-active', j === i));
      if (clock) clock.textContent = $('.how__time', steps[i]).textContent;
    };
    setActive(0);
    if (!('IntersectionObserver' in window)) return;
    const stepWatch = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(Number(entry.target.dataset.step)); });
    }, { rootMargin: '-48% 0px -48% 0px' });
    steps.forEach((st) => stepWatch.observe(st));

    let ticking = false;
    const paintRail = () => {
      ticking = false;
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
      rail.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paintRail); } };
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); paintRail(); }
      else { window.removeEventListener('scroll', onScroll); paintRail(); }
    }).observe(list);
  });

  /* ---------- Gallery lightbox ---------- */
  const lightbox = $('#lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const img = $('img', lightbox);
    $$('.gallery button').forEach((btn) => btn.addEventListener('click', () => {
      const thumb = $('img', btn);
      img.src = btn.dataset.full; img.alt = thumb.alt;
      lightbox.showModal();
    }));
    $('.lightbox__close', lightbox).addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  }

  /* ---------- Contact and review forms: compose a message to send ---------- */
  const MAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $$('form[data-compose]').forEach((cform) => {
    const done = cform.nextElementSibling;
    const topic = $$('option[data-topic]', cform).find((o) => o.dataset.topic === location.hash.slice(1));
    if (topic) topic.selected = true;
    const status = $('.form-status', cform);
    let message = '';
    const check = (input) => {
      const v = input.value.trim();
      let msg = '';
      if (input.required && !v) msg = input.type === 'email' ? tr('Enter your email address.', 'Escribe tu correo.') : tr(`Fill in ${(input.dataset.label || 'this field').toLowerCase()}.`, `Completa ${(input.dataset.label || 'este campo').toLowerCase()}.`);
      else if (input.type === 'email' && v && !MAIL_RE.test(v)) msg = tr('Check your email address, it looks incomplete.', 'Revisa tu correo, parece incompleto.');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      const err = $(`#${input.id}-error`);
      if (err) err.textContent = msg;
      return !msg;
    };
    const required = $$('[required]', cform);
    required.forEach((input) => {
      input.addEventListener('blur', () => { if (input.value || input.getAttribute('aria-invalid') === 'true') check(input); });
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(input); });
    });
    cform.addEventListener('submit', (e) => {
      e.preventDefault();
      if (required.map(check).includes(false)) {
        status.textContent = tr('Some details are missing. Check the highlighted fields.', 'Faltan datos. Revisa los campos marcados.');
        status.hidden = false;
        $('[aria-invalid="true"]', cform)?.focus();
        return;
      }
      status.hidden = true;
      const lines = [];
      $$('[data-label]', cform).forEach((el) => {
        if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
        const v = el.value.trim();
        if (v) lines.push(`${el.dataset.label}: ${v}`);
      });
      message = [cform.dataset.intro, '', ...lines].join('\n');
      const copy = $('[data-success-copy]', done);
      if (copy && !CONFIG.whatsapp) copy.textContent = tr(`Copy your ${cform.dataset.subject || 'message'}, then paste it in our Instagram chat.`, 'Copia tu mensaje y pégalo en nuestro chat de Instagram.');
      wireSendLink($('[data-send-link]', done), message);
      cform.hidden = true; done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
    $('[data-copy]', done)?.addEventListener('click', (e) => { const label = $('span', e.currentTarget); copyText(message, label, label.textContent); });
    $('[data-edit]', done)?.addEventListener('click', () => { done.hidden = true; cform.hidden = false; $('input, select, textarea', cform)?.focus(); });
  });

  /* ---------- Booking form ---------- */
  const form = $('#booking-form');
  if (!form) return;
  const success = $('#booking-success');
  const fields = {
    experience: $('#f-experience'), date: $('#f-date'), guests: $('#f-guests'), occasion: $('#f-occasion'),
    name: $('#f-name'), email: $('#f-email'), phone: $('#f-phone'), notes: $('#f-notes'), allergies: $('#f-allergies'), terms: $('#f-terms'),
  };
  const FEE = Number(form.dataset.fee) || 0;
  const dateHint = $('[data-date-hint]');
  const soonNote = $('[data-soon]', form);
  const submitLabel = $('[data-submit-label]', form);
  const heartField = $('[data-heart-field]', form);
  const guestsField = $('[data-guests-field]', form);
  const priceRows = $('[data-price-rows]', form);
  const priceNote = $('[data-price-note]', form);
  const today = arubaNow();
  // Bookings need 48 hours. Today and tomorrow can still be sent, as an availability question.
  const firstBookable = isoDate(addDays(today, Math.ceil((Number(form.dataset.minHours) || 48) / 24)));
  fields.date.min = isoDate(today);
  const isSoon = () => Boolean(fields.date.value) && fields.date.value < firstBookable;

  const money = (n) => {
    const opts = { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 };
    return ES ? `USD ${n.toLocaleString('de-DE', opts)}` : `$${n.toLocaleString('en-US', opts)}`;
  };
  const choice = () => fields.experience.selectedOptions[0];
  const guestCount = () => Math.min(40, Math.max(2, Math.round(Number(fields.guests.value) || 2)));
  const checkedExtras = () => $$('input[name="extras"]:checked', form).filter((x) => !x.closest('[hidden]'));

  function quote() {
    const opt = choice();
    const per = opt.dataset.per;
    const amount = Number(opt.dataset.amount) || 0;
    const lines = [];
    let subtotal = 0;
    if (per === 'person') { subtotal = amount * guestCount(); lines.push([`${opt.value}, ${guestCount()} × ${money(amount)}`, subtotal]); }
    if (per === 'package') { subtotal = amount; lines.push([opt.value, amount]); }
    const pending = [];
    checkedExtras().forEach((x) => {
      const p = Number(x.dataset.price);
      if (p) { subtotal += p; lines.push([`${x.value} (${x.dataset.hourly ? tr('from, 1 hour', 'desde, 1 hora') : tr('from', 'desde')})`, p]); } else pending.push(x.value);
    });
    const fee = Math.round(subtotal * FEE) / 100;
    return { per, lines, subtotal, fee, total: subtotal + fee, pending };
  }

  function paintPrice() {
    const q = quote();
    const rows = [];
    const add = (k, v, cls) => {
      const row = document.createElement('div');
      if (cls) row.className = cls;
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd); rows.push(row);
    };
    if (q.per === 'quote') add(choice().value, tr('Quote on WhatsApp', 'Cotización por WhatsApp'));
    q.lines.forEach(([k, v]) => add(k, money(v)));
    if (q.subtotal) {
      add(tr(`Payment link fee (${FEE}%)`, `Recargo por pago con link (${FEE}%)`), money(q.fee));
      add(q.per === 'quote' ? tr('Extras so far', 'Extras hasta ahora') : tr('Total', 'Total'), money(q.total), 'is-total');
    }
    priceRows.replaceChildren(...rows);
    const notes = [];
    if (q.per === 'quote') notes.push(tr('We send your quote on WhatsApp. Extras are added to it.', 'Te mandamos la cotización por WhatsApp. Los extras se suman a ella.'));
    if (q.pending.length) notes.push(tr(`We confirm the price of ${q.pending.join(', ').toLowerCase()} on WhatsApp.`, `Te confirmamos por WhatsApp el precio de ${q.pending.join(', ').toLowerCase()}.`));
    if (q.subtotal && q.per !== 'quote') notes.push(tr('You pay a deposit now and the rest as we agree on WhatsApp.', 'Pagas un abono ahora y el resto como acordemos por WhatsApp.'));
    priceNote.textContent = notes.join(' ');
  }

  function applyExperience() {
    const opt = choice();
    heartField.hidden = !opt.dataset.heart;
    const time = form.querySelector(`input[name="time"][data-kind="${opt.dataset.time || 'golden'}"]`);
    if (time && !time.checked) { time.checked = true; paintHint(); }
    guestsField.hidden = opt.dataset.per === 'package';
    const allowed = (opt.dataset.extras || '').split(' ');
    $$('[data-extra-chip]', form).forEach((chip) => {
      const on = allowed.includes(chip.dataset.extraChip);
      chip.hidden = !on;
      if (!on) $('input', chip).checked = false;
    });
    $('[data-extras-field]', form).hidden = !allowed.filter(Boolean).length;
    paintPrice();
  }

  function paintSoon() {
    const soon = isSoon();
    soonNote.hidden = !soon;
    submitLabel.textContent = soon ? submitLabel.dataset.ask : submitLabel.dataset.send;
  }

  const preselect = () => {
    const slug = decodeURIComponent(location.hash.slice(1));
    const option = $$('option', fields.experience).find((o) => o.dataset.slug === slug);
    if (option) fields.experience.value = option.value;
    applyExperience();
  };
  fields.experience.addEventListener('change', applyExperience);
  fields.guests.addEventListener('input', paintPrice);
  $$('input[name="extras"]', form).forEach((x) => x.addEventListener('change', paintPrice));

  const parseISO = (v) => { const [y, m, d] = v.split('-').map(Number); return y && m && d ? { y, m, d } : null; };
  const timeInput = () => form.querySelector('input[name="time"]:checked');
  const timeChoice = () => (timeInput() || {}).dataset?.kind || 'golden';
  function plannedTime(day) {
    const sunset = sunsetHour(day.y, day.m, day.d);
    const kind = timeChoice();
    if (kind === 'golden') return { sunset, text: tr(`Golden hour bookings start around ${fmtHour(roundQuarter(sunset - 1.75))}.`, `Las reservas en la hora dorada empiezan hacia las ${fmtHour(roundQuarter(sunset - 1.75))}.`) };
    if (kind === 'stars') return { sunset, text: tr(`Bookings after sunset start around ${fmtHour(roundQuarter(sunset + 0.5))}.`, `Las reservas después del atardecer empiezan hacia las ${fmtHour(roundQuarter(sunset + 0.5))}.`) };
    return { sunset, text: tr('Morning bookings are planned around your schedule.', 'Las reservas de mañana se planean según tu horario.') };
  }
  function paintHint() {
    const day = parseISO(fields.date.value);
    if (!day) { dateHint.textContent = tr('Pick a date to see that day’s sunset time in Aruba.', 'Elige una fecha para ver a qué hora es el atardecer ese día en Aruba.'); return; }
    const { sunset, text } = plannedTime(day);
    dateHint.textContent = tr(`Sunset on ${fmtDate(day, { weekday: 'short', month: 'short', day: 'numeric' })} is at ${fmtHour(sunset)}. ${text}`, `El ${fmtDate(day, { weekday: 'short', day: 'numeric', month: 'short' })} el sol se pone a las ${fmtHour(sunset)}. ${text}`);
  }
  fields.date.addEventListener('change', () => { paintHint(); paintSoon(); });
  fields.date.addEventListener('input', paintSoon);
  $$('input[name="time"]', form).forEach((r) => r.addEventListener('change', paintHint));
  preselect();
  window.addEventListener('hashchange', preselect);

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function setError(input, message) {
    const err = $(`#${input.id}-error`);
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (err) err.textContent = message || '';
    return !message;
  }
  function validate(input) {
    const v = input.type === 'checkbox' ? '' : input.value.trim();
    if (input === fields.name) return setError(input, v ? '' : tr('Enter your name so we know who to reply to.', 'Escribe tu nombre para saber a quién responder.'));
    if (input === fields.email) {
      if (!v) return setError(input, tr('Enter your email address.', 'Escribe tu correo.'));
      return setError(input, EMAIL_RE.test(v) ? '' : tr('Check your email address, it looks incomplete.', 'Revisa tu correo, parece incompleto.'));
    }
    if (input === fields.phone) {
      if (!v) return setError(input, tr('Enter your WhatsApp number so we can confirm your booking.', 'Escribe tu número de WhatsApp para confirmar tu reserva.'));
      return setError(input, v.replace(/\D/g, '').length >= 7 ? '' : tr('Check the number, include the country code.', 'Revisa el número, con el código del país.'));
    }
    if (input === fields.date) {
      if (!v) return setError(input, tr('Choose the date for your booking.', 'Elige la fecha de tu reserva.'));
      return setError(input, v < input.min ? tr('Choose a date from today onward.', 'Elige una fecha desde hoy.') : '');
    }
    if (input === fields.guests) {
      if (guestsField.hidden) return setError(input, '');
      const n = Number(v);
      return setError(input, Number.isInteger(n) && n >= 2 && n <= 40 ? '' : tr('Enter a number of guests from 2 to 40.', 'Escribe un número de personas entre 2 y 40.'));
    }
    if (input === fields.allergies) return setError(input, v ? '' : tr('Tell us about allergies, or write none.', 'Cuéntanos de alergias, o escribe ninguna.'));
    if (input === fields.terms) return setError(input, input.checked ? '' : tr('Accept the booking terms to continue.', 'Acepta los términos de reserva para continuar.'));
    return true;
  }
  [fields.name, fields.email, fields.phone, fields.date, fields.guests, fields.allergies].forEach((input) => {
    input.addEventListener('blur', () => { if (input.value || input.getAttribute('aria-invalid') === 'true') validate(input); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(input); });
  });
  fields.terms.addEventListener('change', () => validate(fields.terms));

  let lastMessage = '';
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = $('#form-status');
    const order = [fields.date, fields.guests, fields.allergies, fields.name, fields.phone, fields.email, fields.terms];
    if (order.map(validate).includes(false)) {
      status.textContent = tr('Some details are missing. Check the highlighted fields.', 'Faltan datos. Revisa los campos marcados.');
      status.hidden = false;
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    status.hidden = true;

    const soon = isSoon();
    const day = parseISO(fields.date.value);
    const { sunset } = plannedTime(day);
    const longDate = fmtDate(day, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const time = (timeInput() || {}).value || '';
    const q = quote();
    const heart = heartField.hidden ? '' : (form.querySelector('input[name="heart"]:checked') || {}).value;
    const extras = checkedExtras().map((x) => x.value);
    const now = new Date();
    const accepted = `${now.toISOString().slice(0, 16).replace('T', ' ')} UTC`;
    const totalText = q.per === 'quote'
      ? tr('Quote on WhatsApp', 'Cotización por WhatsApp')
      : `${money(q.total)} (${money(q.subtotal)} + ${money(q.fee)} ${tr('link fee', 'recargo')})${q.pending.length ? tr(', plus extras to confirm', ', más extras por confirmar') : ''}`;
    const rows = [
      [tr('Experience', 'Experiencia'), fields.experience.value],
      ...(heart ? [[tr('Heart color', 'Color del corazón'), heart]] : []),
      [tr('Date', 'Fecha'), longDate],
      [tr('Time', 'Momento'), timeChoice() === 'morning' ? time : `${time} (${tr('sunset', 'atardecer')} ${fmtHour(sunset)})`],
      ...(guestsField.hidden ? [] : [[tr('Guests', 'Personas'), String(guestCount())]]),
      [tr('Total', 'Total'), totalText],
      [tr('Occasion', 'Ocasión'), fields.occasion.value],
      ...(extras.length ? [[tr('Extras', 'Extras'), extras.join(', ')]] : []),
      [tr('Allergies', 'Alergias'), fields.allergies.value.trim()],
      [tr('Name', 'Nombre'), fields.name.value.trim()],
      ['WhatsApp', fields.phone.value.trim()],
      [tr('Email', 'Correo'), fields.email.value.trim()],
    ];
    if (fields.notes.value.trim()) rows.push([tr('Notes', 'Notas'), fields.notes.value.trim()]);
    rows.push([tr('Terms accepted', 'Términos aceptados'), accepted]);

    const intro = soon
      ? tr('Hi One Happy Picnic, is this date still available? I know it is less than 48 hours away.', 'Hola One Happy Picnic, ¿tienen disponible esta fecha? Sé que faltan menos de 48 horas.')
      : tr('Hi One Happy Picnic, I would like to book.', 'Hola One Happy Picnic, quiero hacer una reserva.');
    lastMessage = [intro, '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');

    const summary = $('#booking-summary');
    const shown = rows.filter(([k]) => [tr('Experience', 'Experiencia'), tr('Date', 'Fecha'), tr('Guests', 'Personas'), tr('Total', 'Total')].includes(k));
    summary.replaceChildren(...shown.map(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd); return row;
    }));

    const when = fmtDate(day, ES ? { day: 'numeric', month: 'long' } : { month: 'long', day: 'numeric' });
    const sendLink = $('#send-link');
    if (CONFIG.whatsapp) {
      sendLink.href = waLink(lastMessage);
      $('[data-send-label]').textContent = tr('Open WhatsApp', 'Abrir WhatsApp');
      $('[data-send-icon]').setAttribute('href', '#i-whatsapp-logo');
      $('[data-success-copy]').textContent = tr(`Send it on WhatsApp and we will reply with availability for ${when}.`, `Envíalo por WhatsApp y te respondemos con la disponibilidad para el ${when}.`);
      window.open(sendLink.href, '_blank', 'noopener');
    } else {
      sendLink.href = igDm;
      $('[data-send-label]').textContent = tr('Send on Instagram', 'Enviar por Instagram');
      $('[data-send-icon]').setAttribute('href', '#i-instagram-logo');
      $('[data-success-copy]').textContent = tr(`Copy your message, then paste it in our Instagram chat. We will reply with availability for ${when}.`, `Copia tu mensaje y pégalo en nuestro chat de Instagram. Te respondemos con la disponibilidad para el ${when}.`);
    }

    form.hidden = true;
    success.hidden = false;
    success.focus({ preventScroll: true });
    success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });

  $('#copy-message').addEventListener('click', (e) => {
    const label = $('span', e.currentTarget);
    copyText(lastMessage, label, tr('Copy message', 'Copiar mensaje'));
  });

  $('#edit-request').addEventListener('click', () => {
    success.hidden = true; form.hidden = false; fields.experience.focus();
  });
})();

'use strict';
(function () {
  var API = location.hostname === 'localhost' ? 'http://localhost:4317/api/book' : 'https://tiruppur-visit.vercel.app/api/book';
  var DAY = { '2027-01-03': ['3', 'Sunday', '10 am to 6 pm'], '2027-01-04': ['4', 'Monday', 'Until 12:30 pm'] };
  var $ = function (s) { return document.querySelector(s); }, days = [], day = '2027-01-03', slot = '', form = $('#form'), mine = null;
  try { mine = JSON.parse(localStorage.getItem('el-tiruppur')); } catch (e) {}
  function clock(t) { var h = +t.slice(0, 2); return (h % 12 || 12) + ':' + t.slice(3); }
  function full(s) { var t = s.slice(11); return DAY[s.slice(0, 10)][1] + ' ' + clock(t) + (+t.slice(0, 2) < 12 ? ' am' : ' pm'); }
  function el(tag, props, text) { var e = document.createElement(tag); for (var k in props) e.setAttribute(k, props[k]); if (text != null) e.textContent = text; return e; }
  function draw() {
    var box = $('#days'); box.textContent = '';
    days.forEach(function (d) {
      var n = DAY[d.date], any = d.times.some(function (x) { return x.free; }), b = el('button', { type: 'button', 'aria-pressed': d.date === day });
      b.append(el('b', {}, n[0]), el('span', {}, n[1]), el('small', {}, any ? n[2] : 'No times left'));
      b.onclick = function () { if (day === d.date) return; day = d.date; slot = ''; draw(); }; box.append(b);
    });
    var T = $('#times'); T.textContent = ''; var now = days.find(function (d) { return d.date === day; });
    [['Morning', function (t) { return t < '12'; }], ['Afternoon', function (t) { return t >= '12'; }]].forEach(function (p) {
      var L = now.times.filter(function (x) { return p[1](x.t); }); if (!L.length) return;
      var g = el('div', { class: 'grid', role: 'group', 'aria-label': p[0] }); T.append(el('h3', {}, p[0]), g);
      L.forEach(function (x) {
        var id = day + 'T' + x.t, b = el('button', { type: 'button', 'aria-pressed': id === slot }, clock(x.t)); b.disabled = !x.free; if (!x.free) b.setAttribute('aria-label', clock(x.t) + ', taken');
        b.onclick = function () {
          var first = !slot; slot = id; T.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); ready();
          if (first) { var r = form.getBoundingClientRect(); if (r.top > innerHeight - 220) form.scrollIntoView({ block: 'center' }); }
        }; g.append(b);
      });
    });
    ready();
  }
  function ready() { form.hidden = !slot; if (slot) $('#send').textContent = 'Book ' + full(slot); }
  function load() {
    return fetch(API, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      days = j.days; if (!slot && !days.find(function (d) { return d.date === day; }).times.some(function (x) { return x.free; })) day = days[1].date; draw();
    }).catch(function () {
      if (days.length) return; var T = $('#times'), p = el('p', { class: 'wait' }, 'The times did not load. Check your network and try again, or write to hello@eyelevelstudio.in.'), b = el('button', { type: 'button', class: 'plain' }, 'Try again');
      b.onclick = load; T.textContent = ''; T.append(p, b);
    });
  }
  var SAY = { company: 'Write your company name.', stall: 'Write your stall number as it is on your stall, for example B7 or D52.', name: 'Write your name.', phone: 'That mobile number does not look right. Write all 10 digits.', slot: 'Pick another time.', taken: 'Someone just took that time. Please pick another one.', busy: 'Too many bookings came from this network. Try again in an hour, or write to hello@eyelevelstudio.in.' };
  function fail(k) {
    form.querySelectorAll('input').forEach(function (i) { i.setAttribute('aria-invalid', i.name === k); }); $('#err').textContent = k ? SAY[k] || 'It was not booked. Check your network and press the button again.' : '';
    var i = k && form.elements[k]; if (i) i.focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var q = { slot: slot }; ['company', 'stall', 'name', 'phone', 'website'].forEach(function (k) { q[k] = form.elements[k].value.trim(); });
    for (var k of ['company', 'stall', 'name', 'phone']) if (!q[k]) return fail(k);
    fail(''); var b = $('#send'); b.disabled = true; b.textContent = 'Booking';
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) { if (j.error === 'taken') { slot = ''; return load().then(function () { var n = el('p', { class: 'err', role: 'alert' }, SAY.taken); $('#times').prepend(n); n.scrollIntoView({ block: 'center' }); }); } return fail(j.error || 'x'); }
      mine = { slot: j.slot, stall: j.stall, company: q.company, name: q.name, phone: q.phone }; try { localStorage.setItem('el-tiruppur', JSON.stringify(mine)); } catch (x) {} done(true);
    }).catch(function () { fail('x'); }).then(function () { b.disabled = false; ready(); });
  });
  function utc(s, add) { return new Date(Date.parse(s + ':00+05:30') + add * 6e4).toISOString().replace(/[-:]|\.\d+/g, ''); }
  function done(move) {
    var D = $('#done'), a = el('div', { class: 'acts' }), t = 'EyeLevel at stall ' + mine.stall, w = 'Stall ' + mine.stall + ', Tiruppur Apparels Connect, IKF Complex, Tiruppur';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EyeLevel//Tiruppur//EN', 'BEGIN:VEVENT', 'UID:' + mine.slot + mine.stall + '@eyelevelstudio.in', 'DTSTAMP:' + utc(mine.slot, 0), 'DTSTART:' + utc(mine.slot, 0), 'DTEND:' + utc(mine.slot, 15), 'SUMMARY:' + t, 'LOCATION:' + w.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    a.append(el('a', { class: 'go', target: '_blank', rel: 'noopener', href: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t) + '&dates=' + utc(mine.slot, 0) + '/' + utc(mine.slot, 15) + '&location=' + encodeURIComponent(w) }, 'Add to Google Calendar'), el('a', { class: 'go alt', download: 'EyeLevel_meeting.ics', href: 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics) }, 'Other calendar'));
    var c = el('button', { type: 'button', class: 'plain' }, 'Change the time');
    c.onclick = function () { ['company', 'stall', 'name', 'phone'].forEach(function (k) { form.elements[k].value = mine[k]; }); slot = ''; D.hidden = true; $('#pick').hidden = false; load(); };
    D.textContent = ''; D.append(el('h2', {}, 'Booked. See you at your stall.'), el('p', { class: 'when' }, full(mine.slot)), el('p', {}, 'EyeLevel will come to stall ' + mine.stall + ' on ' + DAY[mine.slot.slice(0, 10)][1] + ' ' + DAY[mine.slot.slice(0, 10)][0] + ' January and meet ' + mine.name + '. You do not have to go anywhere.'), a, c);
    $('#pick').hidden = true; D.hidden = false; if (move) { $('#book').scrollIntoView({ block: 'start' }); D.focus({ preventScroll: true }); }
  }
  if (mine && DAY[String(mine.slot).slice(0, 10)]) done(); load();
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !slot && !$('#pick').hidden) load(); });
  $('.play').addEventListener('click', function () {
    var f = el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + this.dataset.film + '?autoplay=1&rel=0&playsinline=1', title: 'EyeLevel film for garment makers', allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' }), d = el('div', { class: 'play' });
    d.append(f); this.replaceWith(d); f.focus();
  });
})();

/* VERSION DÉMO — même site, même verrou temporel, mais une case s'ouvre toutes les 10 minutes.
 * Tirages FICTIFS (fichier demo-scelles.json), sans aucun lien avec les vrais tirages de décembre. */
(function () {
  'use strict';
  var A = window.AQM, T = window.AQMTlock;
  var STEP = 10 * 60 * 1000, SCALE = 144;            // 10 min réelles = 1 journée du calendrier
  var V0 = A.scheduled(1).getTime();                  // « 1er décembre 9 h » virtuel
  var data = null, cache = {};

  function fmtTime(ms, withDay) {
    var o = { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' };
    if (withDay) { o.weekday = 'short'; o.day = 'numeric'; }
    return new Intl.DateTimeFormat('fr-FR', o).format(new Date(ms)).replace(':', ' h ');
  }
  function parseStart() {
    var q = location.search.match(/debut=(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/);
    if (q) return A.wallToUtc(+q[1], +q[2], +q[3], +q[4], +q[5]).getTime();
    var p = A.paris(new Date());                       // par défaut : début du créneau de 4 h en cours
    return A.wallToUtc(p.year, p.month, p.day, p.hour - (p.hour % 4), 0).getTime();
  }
  var START = parseStart();
  function realTimeOf(day) { return START + (day - 1) * STEP; }
  function now() { return new Date(V0 + (Date.now() - START) * SCALE); }

  try { cache = JSON.parse(localStorage.getItem('aqm-demo-cache') || '{}') || {}; } catch (e) { cache = {}; }
  function load() {
    var p = data ? Promise.resolve(data) : fetch('data/demo-scelles.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { data = j; return j; });
    return p.then(function (j) {
      var byT = {}; j.slots.forEach(function (s) { byT[s.t] = s; });
      var errors = 0;
      var jobs = [];
      for (var d = 1; d <= 24; d++) (function (day) {
        var s = byT[realTimeOf(day)];
        if (!s || T.timeOf(s.round) > Date.now()) return;
        var job = cache[s.round] ? Promise.resolve(cache[s.round]) : T.decrypt(s.ciphertext).then(function (txt) {
          var r = JSON.parse(txt); cache[s.round] = r;
          try { localStorage.setItem('aqm-demo-cache', JSON.stringify(cache)); } catch (e) {}
          return r;
        });
        jobs.push(job.then(function (r) { return { schema: 2, demo: true, date: A.ds(day), day: day, winners: r.winners }; }, function () { errors++; return null; }));
      })(d);
      return Promise.all(jobs).then(function (l) { var out = l.filter(Boolean); out.unlockErrors = errors; return out; });
    });
  }

  var app = A.start({
    photoBase: '../photos/',
    now: now,
    timeScale: SCALE,
    seenKey: 'aqm-demo-vus-' + START,
    whenText: function (day) {
      var t = realTimeOf(day), same = A.paris(new Date(t)).date === A.paris(new Date()).date;
      return 'à ' + fmtTime(t, !same);
    },
    loadDraws: load
  });

  // ---- Bandeau démo ----
  var bar = document.getElementById('demo-bar');
  var first = null, last = null;
  fetch('data/demo-scelles.json').then(function (r) { return r.json(); }).then(function (j) {
    first = j.slots[0].t; last = j.slots[j.slots.length - 1].t;
    if (START < first || realTimeOf(24) > last) {
      bar.querySelector('.demo-info').textContent = '⚠ Ce départ est hors de la période de démo (' + fmtTime(first, true) + ' → ' + fmtTime(last, true) + ').';
    }
  });
  bar.querySelector('.demo-info').textContent = 'VERSION DÉMO · 1 case toutes les 10 min · départ ' + fmtTime(START, true);
  bar.querySelector('#demo-new').addEventListener('click', function () {
    var s = Math.ceil(Date.now() / STEP) * STEP, p = A.paris(new Date(s)), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    location.href = location.pathname + '?debut=' + p.year + '-' + pad(p.month) + '-' + pad(p.day) + 'T' + pad(p.hour) + ':' + pad(p.minute);
  });
  bar.querySelector('#demo-share').addEventListener('click', function () {
    var url = location.href.split('#')[0];
    if (!/debut=/.test(url)) {
      var p = A.paris(new Date(START)), pad = function (n) { return (n < 10 ? '0' : '') + n; };
      url = location.origin + location.pathname + '?debut=' + p.year + '-' + pad(p.month) + '-' + pad(p.day) + 'T' + pad(p.hour) + ':' + pad(p.minute);
    }
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { app.toast('Lien copié ! Toutes les personnes qui l\'ouvrent verront les mêmes résultats.'); },
      function () { window.prompt('Copiez ce lien :', url); });
  });
})();

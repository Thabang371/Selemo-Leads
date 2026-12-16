/* Festive season touches for Selemo Leads Direct.
   - Only shows from 1 December to 6 January (or add ?festive=1 to any page to preview).
   - A slim greeting bar at the top (can be closed; stays closed for the season on that device).
   - Gentle falling gold stars and sparkles. On the CRM they fall for a few seconds once a day, so they never get in
     the way of work; on the website they fall softly the whole visit. Nobody sees motion if their device asks for less.
   Use: <script src="festive.js" data-mode="site" defer></script>  (data-mode="crm" for the CRM) */
(function () {
  var me = document.currentScript, mode = (me && me.getAttribute('data-mode')) || 'site';
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var preview = /[?&]festive=1\b/.test(location.search);
  var inSeason = (m === 11) || (m === 0 && d <= 6);
  if (!inSeason && !preview) return;

  var year = m === 0 ? now.getFullYear() : now.getFullYear() + 1;          // the New Year being welcomed
  var newYear = (m === 11 && d >= 27) || m === 0;
  var season = 'festive-' + (m === 0 ? now.getFullYear() - 1 : now.getFullYear());
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- greeting bar ----------
  var css = '.fx-bar{position:relative;z-index:60;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 44px 8px 14px;' +
    'background:linear-gradient(90deg,#0b0b0b,#1c1c1c 50%,#0b0b0b);color:#fff;font:500 14px/1.35 "Segoe UI",Arial,sans-serif;text-align:center;' +
    'border-bottom:2px solid #c9a227;letter-spacing:.2px}' +
    '.fx-bar b{color:#e8c766;font-weight:600}.fx-bar .fx-tn{color:#d6d6d6;font-style:italic}' +
    '.fx-bar .fx-ic{font-size:17px}' +
    '.fx-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#bdbdbd;font-size:20px;cursor:pointer;line-height:1;padding:4px 8px}' +
    '.fx-x:hover{color:#fff}' +
    '.fx-sky{position:fixed;inset:0;pointer-events:none;z-index:2147483000}' +
    '@media (max-width:640px){.fx-bar{font-size:12.5px;padding-right:38px}.fx-bar .fx-tn{display:block}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function bar() {
    if (store.get(season + '-bar') === 'closed') return;
    var b = document.createElement('div'); b.className = 'fx-bar'; b.setAttribute('role', 'note');
    b.innerHTML = newYear
      ? '<span class="fx-ic" aria-hidden="true">✨</span><span><b>Happy New Year ' + year + '!</b> Thank you for growing with Selemo Leads Direct. ' +
        '<span class="fx-tn">Ngwaga o Mošwa o o itumedisang!</span></span><span class="fx-ic" aria-hidden="true">🎆</span>'
      : '<span class="fx-ic" aria-hidden="true">🎄</span><span><b>Season\'s greetings</b> from all of us at Selemo Leads Direct. ' +
        '<span class="fx-tn">Keresemose e e monate le Ngwaga o Mošwa o o itumedisang!</span></span><span class="fx-ic" aria-hidden="true">✨</span>';
    var x = document.createElement('button'); x.className = 'fx-x'; x.type = 'button'; x.setAttribute('aria-label', 'Close the greeting'); x.textContent = '×';
    x.onclick = function () { b.remove(); store.set(season + '-bar', 'closed'); };
    b.appendChild(x);
    document.body.insertBefore(b, document.body.firstChild);
  }

  // ---------- falling stars ----------
  function sky(seconds, count) {
    if (calm) return;
    var c = document.createElement('canvas'); c.className = 'fx-sky'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var g = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var colours = ['#e8c766', '#c9a227', '#ffffff', '#b3262e', '#2e7d4f'];
    function make(top) {
      return { x: Math.random() * W, y: top ? -20 - Math.random() * H * 0.3 : Math.random() * H, r: 2 + Math.random() * 4,
               vy: 0.35 + Math.random() * 0.8, vx: -0.3 + Math.random() * 0.6, rot: Math.random() * 6.28, vr: -0.02 + Math.random() * 0.04,
               star: Math.random() < 0.55, col: colours[(Math.random() * colours.length) | 0], a: 0.55 + Math.random() * 0.4, ph: Math.random() * 6.28 };
    }
    var ps = []; for (var i = 0; i < count; i++) ps.push(make(seconds > 0));
    function star(p) {
      g.beginPath();
      for (var k = 0; k < 10; k++) { var rr = k % 2 ? p.r * 0.45 : p.r, an = p.rot + k * Math.PI / 5;
        g.lineTo(p.x + Math.cos(an) * rr, p.y + Math.sin(an) * rr); }
      g.closePath(); g.fill();
    }
    var start = performance.now(), end = seconds > 0 ? start + seconds * 1000 : Infinity, raf;
    function tick(t) {
      g.clearRect(0, 0, W, H);
      var fading = t > end, alive = 0;
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; p.ph += 0.02; p.x += p.vx + Math.sin(p.ph) * 0.3; p.y += p.vy; p.rot += p.vr;
        if (p.y > H + 10) { if (fading) continue; ps[i] = p = make(true); }
        alive++;
        g.globalAlpha = p.a * (0.75 + 0.25 * Math.sin(p.ph * 2)); g.fillStyle = p.col;
        if (p.star) star(p); else { g.beginPath(); g.arc(p.x, p.y, p.r * 0.5, 0, 6.28); g.fill(); }
      }
      if (fading && !alive) { cancelAnimationFrame(raf); c.remove(); return; }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', function () { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(tick); });
  }

  function go() {
    bar();
    if (mode === 'crm') {
      var today = now.toISOString().slice(0, 10);
      if (store.get(season + '-sky') !== today || preview) { store.set(season + '-sky', today); sky(8, 70); }
    } else {
      sky(0, innerWidth < 640 ? 18 : 32);
    }
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

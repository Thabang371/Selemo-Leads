/* Festive season touches for Selemo Leads Direct.
   - Only shows from 1 December to 6 January (or add ?festive=1 to any page to preview).
   - A greeting bar at the top with twinkling string lights, a shimmering gold greeting and a countdown
     to Christmas / the New Year. It can be closed and stays closed for the season on that device.
   - Glowing gold stars, sparkles and snowflakes drifting down. On the CRM they fall for a few seconds once a day,
     so they never get in the way of work; on the website they fall softly the whole visit.
   - Nobody sees motion if their device asks for less.
   Use: <script src="festive.js" data-mode="site" defer></script>  (data-mode="crm" for the CRM) */
(function () {
  var me = document.currentScript, mode = (me && me.getAttribute('data-mode')) || 'site';
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var preview = /[?&]festive=1\b/.test(location.search);
  var inSeason = (m === 11) || (m === 0 && d <= 6);
  if (!inSeason && !preview) return;

  var y = now.getFullYear();
  var nextYear = m === 0 ? y : y + 1;                      // the New Year being welcomed
  var newYear = (m === 11 && d >= 27) || m === 0;
  var season = 'festive-' + (m === 0 ? y - 1 : y);
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function daysTo(month, day, year) {
    var a = new Date(y, m, d), b = new Date(year, month, day);
    return Math.round((b - a) / 86400000);
  }
  function countdown() {
    if (m === 11 && d < 25) { var n = daysTo(11, 25, y); return '🎁 ' + n + (n === 1 ? ' day' : ' days') + ' to Christmas'; }
    if (m === 11 && d <= 26) return '🎁 Merry Christmas!';
    if (m === 11) { var k = daysTo(0, 1, y + 1); return '🥂 ' + k + (k === 1 ? ' day' : ' days') + ' to ' + nextYear; }
    return '🥂 Welcome, ' + nextYear + '!';
  }


  // ---------- a festive pep-talk for the CRM's sign-in welcome (a different one each time) ----------
  var CHEERS = {
    xmas: [
      '🎄 Enter Christmas with a bang, {n}! Every call today counts.',
      '✨ Finish {y} strong, {n}. Let\'s close the year on a high!',
      '🎁 Every "yes" today is a gift to a family\'s future. Let\'s go!',
      '🦌 Santa isn\'t the only one delivering this month. Let\'s deliver sales!',
      '🔔 Big finish energy, {n}! Make today the day you remember.',
      '📞 Ho-ho-hold that line! Your next sale could be one call away.',
      '🌟 The best stretch of the year is right now. End it with a bang!',
      '🎄 Fill those stockings with sales, {n}. You\'ve got this!',
      '😊 Dial with a smile. Happy clients make happy holidays.',
      '🏆 Champions finish strong. Let\'s make December your best month!',
      '🎉 Pula, {n}! Let\'s bring the rain of sales before Christmas.'
    ],
    day: [
      '🎄 Merry Christmas, {n}! Thank you for showing up. Let\'s make it count.',
      '🎁 Thank you for everything you gave this year, {n}. Merry Christmas!'
    ],
    gap: [
      '🎆 Finish {y} strong and enter {ny} with a bang, {n}!',
      '🚀 Last stretch of the year. Make it legendary, {n}!',
      '🥂 New year, new targets. Let\'s warm up today!',
      '✨ Every call now sets up a flying start to {ny}. Let\'s go!'
    ],
    jan: [
      '🎆 Happy New Year, {n}! Let\'s start {ny} with a bang!',
      '🚀 Fresh year, fresh leads. Set the pace from the very first call!',
      '🌟 {ny} is yours, {n}. Make the first week count!',
      '🥂 New year, new records. Let\'s go, {n}!'
    ]
  };
  function pick(list, tag) {
    // a shuffled deck: every message is used once before any comes round again, and never the same one twice in a row
    var key = season + '-' + tag + '-' + list.length + '-' + list[0].length, deck = [];
    try { deck = JSON.parse(store.get(key) || '[]'); } catch (e) { deck = []; }
    if (!deck.length) {
      var last = parseInt(store.get(key + '-last') || '-1', 10);
      for (var k = 0; k < list.length; k++) deck.push(k);
      for (k = deck.length - 1; k > 0; k--) { var r = (Math.random() * (k + 1)) | 0, t = deck[k]; deck[k] = deck[r]; deck[r] = t; }
      if (deck.length > 1 && deck[0] === last) { deck.push(deck.shift()); }
    }
    var i = deck.shift();
    store.set(key, JSON.stringify(deck)); store.set(key + '-last', String(i));
    return list[i];
  }
  function cheer(name) {
    var list = m === 0 ? CHEERS.jan : (d === 25 || d === 26) ? CHEERS.day : d >= 27 ? CHEERS.gap : CHEERS.xmas;
    var msg = pick(list, 'cheer');
    var first = String(name || '').trim().split(/\s+/)[0] || 'team';
    return msg.replace(/\{n\}/g, first).replace(/\{ny\}/g, nextYear).replace(/\{y\}/g, nextYear - 1);
  }
  window.SelemoFestive = { cheer: cheer };


  // ---------- website: a festive note for visitors, different on every visit ----------
  var VISIT = {
    xmas: [
      ['🎄 This festive season, give your family the gift of peace of mind.', 'Talk to us about cover'],
      ['🎁 The best gifts last for years. Plan for your family\'s future today.', 'Get in touch'],
      ['✨ End the year on a strong note. Let\'s get your plans in place before Christmas.', 'Talk to us'],
      ['🌟 Growing your business in ' + nextYear + '? Let\'s build the team and the leads now.', 'See how we help'],
      ['🔔 Before the holidays: is your family covered if the unexpected happens?', 'Ask us'],
      ['🎄 Celebrate with the people you love, knowing they\'re protected.', 'Find out how'],
      ['🤝 Thank you, Botswana, for a wonderful year. Here\'s to an even better ' + nextYear + '!', 'Say hello']
    ],
    day: [
      ['🎄 Merry Christmas from all of us at Selemo Leads Direct!', 'Say hello'],
      ['🎁 Wishing you a joyful Christmas with the people you love.', 'Say hello']
    ],
    ny: [
      ['🎆 New year, new goals. Start ' + nextYear + ' with your plans in place.', 'Talk to us'],
      ['🚀 Make ' + nextYear + ' your year of growth. Let\'s talk.', 'Get in touch'],
      ['🥂 A fresh start for your family\'s future. We\'re here to help.', 'Talk to us'],
      ['🤝 Thank you for an amazing year. Here\'s to a prosperous ' + nextYear + '!', 'Say hello']
    ]
  };
  function visitorNote() {
    try { if (sessionStorage.getItem('fx-note')) return; sessionStorage.setItem('fx-note', '1'); } catch (e) {}   // once per visit
    var list = (m === 11 && (d === 25 || d === 26)) ? VISIT.day : newYear ? VISIT.ny : VISIT.xmas;
    var it = pick(list, 'visit');
    var ca = document.querySelector('a[href*="contact"]'), href = ca ? ca.getAttribute('href') : 'contact.html';
    var n = document.createElement('div'); n.className = 'fx-note'; n.setAttribute('role', 'status');
    n.innerHTML = '<button type="button" class="fx-nx" aria-label="Close">×</button><div class="fx-nt"></div><a class="fx-na"></a>';
    n.querySelector('.fx-nt').textContent = it[0];
    var a = n.querySelector('.fx-na'); a.textContent = it[1] + ' →'; a.href = href || 'contact.html';
    n.querySelector('.fx-nx').onclick = function () { n.classList.remove('in'); setTimeout(function () { n.remove(); }, 400); };
    document.body.appendChild(n);
    setTimeout(function () { n.classList.add('in'); }, 2200);
    setTimeout(function () { if (!n.matches(':hover')) { n.classList.remove('in'); setTimeout(function () { n.remove(); }, 400); } }, 16000);
  }

  // ---------- styles ----------
  var css =
    '.fx-bar{position:relative;z-index:60;padding:10px 46px 16px 14px;color:#fff;text-align:center;overflow:hidden;' +
      'font:500 14px/1.4 "Segoe UI",Arial,sans-serif;letter-spacing:.2px;' +
      'background:radial-gradient(120% 140% at 50% -20%,#2a2a2a 0%,#111 55%,#050505 100%);border-bottom:1px solid #c9a227}' +
    '.fx-row{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 12px}' +
    '.fx-hi{font-weight:700;background:linear-gradient(90deg,#b8860b,#f7e08a,#c9a227,#fff3c4,#b8860b);background-size:250% 100%;' +
      '-webkit-background-clip:text;background-clip:text;color:transparent;animation:fxShine 6s linear infinite}' +
    '.fx-tn{color:#d9d9d9;font-style:italic}' +
    '.fx-cd{display:inline-block;padding:2px 10px;border:1px solid rgba(232,199,102,.55);border-radius:999px;color:#f3dc8f;' +
      'font-size:12.5px;background:rgba(201,162,39,.08);white-space:nowrap}' +
    '.fx-lights{position:absolute;left:0;right:0;bottom:3px;height:10px;display:flex;justify-content:space-around;pointer-events:none}' +
    '.fx-lights:before{content:"";position:absolute;left:0;right:0;top:1px;height:1px;background:rgba(255,255,255,.18)}' +
    '.fx-lights i{position:relative;width:6px;height:8px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;margin-top:2px;' +
      'background:var(--c);box-shadow:0 0 6px 1px var(--c);animation:fxTw 2.4s ease-in-out infinite;animation-delay:var(--dl)}' +
    '.fx-x{position:absolute;right:10px;top:50%;transform:translateY(-55%);background:transparent;border:0;color:#bdbdbd;font-size:20px;' +
      'cursor:pointer;line-height:1;padding:4px 8px;border-radius:6px}' +
    '.fx-x:hover{color:#fff;background:rgba(255,255,255,.08)}' +
    '.fx-note{position:fixed;left:18px;bottom:18px;z-index:2147483001;max-width:340px;padding:16px 18px 14px;border-radius:14px;color:#fff;' +
      'font:500 14.5px/1.45 "Segoe UI",Arial,sans-serif;background:linear-gradient(160deg,#1d1d1d,#0b0b0b);border:1px solid rgba(232,199,102,.55);' +
      'box-shadow:0 12px 34px rgba(0,0,0,.35),0 0 24px rgba(201,162,39,.18);opacity:0;transform:translateY(24px);transition:opacity .4s,transform .4s;pointer-events:none}' +
    '.fx-note.in{opacity:1;transform:none;pointer-events:auto}' +
    '.fx-nt{padding-right:18px}' +
    '.fx-na{display:inline-block;margin-top:10px;color:#f3dc8f;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(243,220,143,.5)}' +
    '.fx-na:hover{color:#fff;border-color:#fff}' +
    '.fx-nx{position:absolute;right:8px;top:6px;background:transparent;border:0;color:#aaa;font-size:18px;cursor:pointer;padding:2px 6px}' +
    '.fx-nx:hover{color:#fff}' +
    '@media (max-width:640px){.fx-note{left:10px;right:10px;bottom:10px;max-width:none;font-size:13.5px}}' +
    '.fx-sky{position:fixed;inset:0;pointer-events:none;z-index:2147483000}' +
    '@keyframes fxShine{to{background-position:-250% 0}}' +
    '@keyframes fxTw{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.35;filter:brightness(.7)}}' +
    '@media (max-width:640px){.fx-bar{font-size:12.5px;padding:8px 36px 15px 10px}.fx-row{gap:4px 8px}.fx-long{display:none}.fx-tn{display:block;width:100%}.fx-cd{font-size:11.5px}}' +
    '@media (prefers-reduced-motion:reduce){.fx-hi,.fx-lights i{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- greeting bar ----------
  function bar() {
    if (store.get(season + '-bar') === 'closed') return;
    var b = document.createElement('div'); b.className = 'fx-bar'; b.setAttribute('role', 'note');
    var msg = newYear
      ? '<span><span aria-hidden="true">✨ </span><span class="fx-hi">Happy New Year ' + nextYear + '!</span><span class="fx-long"> Thank you for growing with Selemo Leads Direct.</span></span>' +
        '<span class="fx-tn">Ngwaga o Mošwa o o itumedisang!</span>'
      : '<span><span aria-hidden="true">🎄 </span><span class="fx-hi">Season\'s greetings</span><span class="fx-long"> from all of us at Selemo Leads Direct.</span></span>' +
        '<span class="fx-tn">Keresemose e e monate le Ngwaga o Mošwa o o itumedisang!</span>';
    b.innerHTML = '<div class="fx-row">' + msg + '<span class="fx-cd">' + countdown() + '</span></div>';

    var lights = document.createElement('div'); lights.className = 'fx-lights'; lights.setAttribute('aria-hidden', 'true');
    var cols = ['#f2c84b', '#d23c3c', '#3fae6a', '#ffffff', '#f08a24'];
    var n = Math.max(12, Math.min(60, Math.round(innerWidth / 30)));
    for (var i = 0; i < n; i++) {
      var dot = document.createElement('i');
      dot.style.setProperty('--c', cols[i % cols.length]);
      dot.style.setProperty('--dl', ((i * 0.37) % 2.4).toFixed(2) + 's');
      lights.appendChild(dot);
    }
    b.appendChild(lights);

    var x = document.createElement('button'); x.className = 'fx-x'; x.type = 'button'; x.setAttribute('aria-label', 'Close the greeting'); x.textContent = '×';
    b.appendChild(x);
    document.body.insertBefore(b, document.body.firstChild);

    // If the page pins a header to the top of the screen, pin the greeting above it and move the header down,
    // so neither covers the other.
    var pinned = [].filter.call(document.body.querySelectorAll('header,nav,div,section'), function (el) {
      if (el === b || b.contains(el)) return false;
      var cs = getComputedStyle(el);
      return cs.position === 'fixed' && parseFloat(cs.top) === 0 && el.offsetWidth >= innerWidth * 0.8;
    });
    var bodyPad = document.body.style.paddingTop;
    function fit() {
      if (!pinned.length || !b.isConnected) return;
      var h = b.offsetHeight;
      b.style.position = 'fixed'; b.style.top = '0'; b.style.left = '0'; b.style.right = '0'; b.style.zIndex = '2147482000';
      pinned.forEach(function (el) { el.style.top = h + 'px'; });
      document.body.style.paddingTop = h + 'px';
    }
    if (pinned.length) { fit(); addEventListener('resize', fit); }
    x.onclick = function () {
      b.remove(); store.set(season + '-bar', 'closed');
      pinned.forEach(function (el) { el.style.top = ''; });
      if (pinned.length) document.body.style.paddingTop = bodyPad;
    };
  }

  // ---------- falling stars, sparkles and snowflakes ----------
  function sky(seconds, count) {
    if (calm) return;
    var c = document.createElement('canvas'); c.className = 'fx-sky'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var g = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var golds = ['#f7e08a', '#e8c766', '#c9a227'], others = ['#ffffff', '#d23c3c', '#3fae6a'];
    function make(top) {
      var kind = Math.random(), gold = Math.random() < 0.7;
      return { x: Math.random() * W, y: top ? -20 - Math.random() * H * 0.4 : Math.random() * H,
               r: kind < 0.15 ? 5 + Math.random() * 4 : 3 + Math.random() * 4,
               vy: 0.4 + Math.random() * 0.9, vx: -0.25 + Math.random() * 0.5, rot: Math.random() * 6.28, vr: -0.015 + Math.random() * 0.03,
               kind: kind < 0.5 ? 'star' : kind < 0.72 ? 'flake' : 'dot',
               col: gold ? golds[(Math.random() * 3) | 0] : others[(Math.random() * 3) | 0],
               a: 0.6 + Math.random() * 0.4, ph: Math.random() * 6.28, tw: 0.03 + Math.random() * 0.05 };
    }
    var ps = []; for (var i = 0; i < count; i++) ps.push(make(seconds > 0));
    function star(p) {
      g.beginPath();
      for (var k = 0; k < 10; k++) { var rr = k % 2 ? p.r * 0.42 : p.r, an = p.rot + k * Math.PI / 5;
        g.lineTo(p.x + Math.cos(an) * rr, p.y + Math.sin(an) * rr); }
      g.closePath(); g.fill();
    }
    function flake(p) {
      g.lineWidth = 1.2; g.lineCap = 'round'; g.beginPath();
      for (var k = 0; k < 6; k++) {
        var an = p.rot + k * Math.PI / 3, ex = p.x + Math.cos(an) * p.r, ey = p.y + Math.sin(an) * p.r;
        g.moveTo(p.x, p.y); g.lineTo(ex, ey);
        var bx = p.x + Math.cos(an) * p.r * 0.6, by = p.y + Math.sin(an) * p.r * 0.6;
        g.moveTo(bx, by); g.lineTo(bx + Math.cos(an + 0.7) * p.r * 0.35, by + Math.sin(an + 0.7) * p.r * 0.35);
        g.moveTo(bx, by); g.lineTo(bx + Math.cos(an - 0.7) * p.r * 0.35, by + Math.sin(an - 0.7) * p.r * 0.35);
      }
      g.stroke();
    }
    var end = seconds > 0 ? performance.now() + seconds * 1000 : Infinity, raf;
    function tick(t) {
      g.clearRect(0, 0, W, H);
      var fading = t > end, alive = 0;
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; if (!p) continue;
        p.ph += p.tw; p.x += p.vx + Math.sin(p.ph) * 0.35; p.y += p.vy; p.rot += p.vr;
        if (p.y > H + 12) { if (fading) { ps[i] = null; continue; } ps[i] = p = make(true); }
        alive++;
        var tw = 0.7 + 0.3 * Math.sin(p.ph * 2);
        g.globalAlpha = p.a * tw; g.fillStyle = g.strokeStyle = p.col;
        g.shadowColor = p.col; g.shadowBlur = p.kind === 'flake' ? 4 : 10 * tw;
        if (p.kind === 'star') star(p); else if (p.kind === 'flake') flake(p);
        else { g.beginPath(); g.arc(p.x, p.y, p.r * 0.45, 0, 6.28); g.fill(); }
      }
      if (fading && !alive) { cancelAnimationFrame(raf); c.remove(); return; }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', function () { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); });
  }

  function go() {
    bar();
    if (mode === 'crm') {
      var today = y + '-' + (m + 1) + '-' + d;
      if (store.get(season + '-sky') !== today || preview) { store.set(season + '-sky', today); sky(8, 70); }
    } else {
      sky(0, innerWidth < 640 ? 22 : 40);
      visitorNote();
    }
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

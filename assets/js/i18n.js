/* ============================================================
   UniAtlas — translation layer

   How it works
   • The site is written and rendered in English. When another
     language is active, every text node (and the placeholder /
     aria-label / title attributes) is looked up in that language's
     dictionary and replaced — including text added later, via a
     MutationObserver.
   • Dictionary keys are the English text itself, so data files never
     need to change. Anything without a translation simply stays in
     English, so a missing entry can never break the page.
   • Keys may contain placeholders {0} {1} … for text with numbers or
     names in it, e.g. "{#0} universities" → "{0} университетов".
     {#n} only matches a number; {n} matches any text.
     Captured values are translated too when an entry exists.

   Dictionaries live in data/i18n/<lang>.js and register themselves in
   window.UNIPATH_I18N.<lang>.

   Language choice: ?lang=xx in the URL → saved choice → browser
   language → English.

   Debugging: add ?i18n=collect to the URL; untranslated strings are
   gathered in I18N.missing (a Set).

   Packed dictionaries: the published site (build-artifact.py →
   tools/i18n_pack.js) replaces each plain key by keyHash(key), an
   11-character fingerprint, in window.UNIPATH_I18N.<lang>H; keys with
   placeholders stay as they are. That makes the Russian file about a
   third smaller. Long texts that occur in the records of one country only
   are in <lang>.<country>.js (listed in UNIPATH_I18N.<lang>Chunks): the
   router asks I18N.need([...countries]) before it renders a page, and all
   of them are fetched in the background after the first page. The source
   file in data/i18n/ keeps the English keys and has no chunks.
   ============================================================ */
(function (global) {
  'use strict';

  var SUPPORTED = ['en', 'ru'];
  var LABELS = { en: 'EN', ru: 'RU' };
  var KEY = 'unipath.lang';
  var doc = global.document;

  function pickLang() {
    var m = /[?&]lang=([a-z]{2})\b/.exec(global.location.search);
    if (m && SUPPORTED.indexOf(m[1]) > -1) {
      try { global.localStorage.setItem(KEY, m[1]); } catch (e) {}
      return m[1];
    }
    try {
      var saved = global.localStorage.getItem(KEY);
      if (saved && SUPPORTED.indexOf(saved) > -1) return saved;
    } catch (e) {}
    var nav = (global.navigator.languages && global.navigator.languages[0]) || global.navigator.language || 'en';
    nav = String(nav).slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) > -1 ? nav : 'en';
  }

  var lang = pickLang();
  var collect = /[?&]i18n=collect\b/.test(global.location.search);
  var missing = new Set();

  var exact = null, templates = null, packed = null;

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  /* Fingerprint of a normalised key: two FNV-1a hashes over UTF-16 code
     units, 32 + 20 bits, written as 7 + 4 base-36 digits. */
  function keyHash(s) {
    var a = 0x811c9dc5, b = 0x9747b28c;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      a = Math.imul(a ^ c, 16777619);
      b = Math.imul(b ^ c, 0x01000193) ^ (b >>> 15);
    }
    var x = (a >>> 0).toString(36), y = ((b >>> 0) & 0xfffff).toString(36);
    return ('0000000' + x).slice(-7) + ('0000' + y).slice(-4);
  }
  function getExact(key) {
    if (exact.has(key)) return exact.get(key);
    if (packed) { var v = packed[keyHash(key)]; if (v != null) return v; }
    return undefined;
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function build() {
    if (exact) return;
    exact = new Map();
    templates = [];
    var dict = (global.UNIPATH_I18N && global.UNIPATH_I18N[lang]) || {};
    packed = (global.UNIPATH_I18N && global.UNIPATH_I18N[lang + 'H']) || null;
    Object.keys(dict).forEach(function (k) {
      var key = norm(k);
      if (/\{#?\d+\}/.test(key)) {
        var order = [];
        /* {0} matches any text; {#0} matches only a number such as 1,334 or 7.5 */
        var src = escRe(key).replace(/\\\{(#?)(\d+)\\\}/g, function (_, num, n) {
          order.push(+n);
          return num ? '([0-9][0-9,.]*)' : '(.+?)';
        });
        templates.push({ re: new RegExp('^' + src + '$'), order: order, out: dict[k] });
      } else {
        exact.set(key, dict[k]);
      }
    });
    /* Longer templates first, so the most specific pattern wins. */
    templates.sort(function (a, b) { return b.re.source.length - a.re.source.length; });
  }

  /* Translate a whole string; returns null when there is no entry. */
  function lookup(text, depth) {
    if (lang === 'en') return null;
    build();
    depth = depth || 0;
    var key = norm(text);
    if (!key) return null;
    var hit = getExact(key);
    if (hit !== undefined) return hit;
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i], m = t.re.exec(key);
      if (!m) continue;
      var out = t.out;
      t.order.forEach(function (n, idx) {
        var part = m[idx + 1];
        /* A captured part may itself match a template (e.g. a date inside
           "{0}, 23:59 applicant’s local time"); one level of nesting is enough. */
        var tr = getExact(norm(part));
        if (tr == null && depth < 1 && /[A-Za-z]{2}/.test(part)) tr = lookup(part, depth + 1);
        out = out.split('{' + n + '}').join(tr != null ? tr : part);
      });
      return out;
    }
    return null;
  }

  /* Text that never needs translating: numbers, money, URLs, codes, symbols. */
  function ignorable(key) {
    if (!/[A-Za-z]{2}/.test(key)) return true;           // no words at all
    if (/^(https?:\/\/|www\.)\S+$/.test(key)) return true;
    if (/[Ѐ-ӿ]/.test(key)) return true;        // already Cyrillic
    if (/^(CN¥[\d,.]+(–[\d,.]+)?|CNY)$/.test(key)) return true;  // yuan amounts and the currency code read the same in every language
    return false;
  }

  function t(text) {
    var r = lookup(text);
    if (r == null) {
      if (collect && lang !== 'en' && !ignorable(norm(text))) missing.add(norm(text));
      return text;
    }
    return r;
  }


  /* ---- every price in US dollars ----
     Records keep each amount exactly as the university publishes it (€, £,
     C$, ¥, ₩, CN¥…). On screen, after translation, such an amount is
     replaced by its approximate value in US dollars at the European Central
     Bank reference rates in window.UNIPATH.rates (data/countries.js), shown
     as "≈$3,900". Verbatim quotes (data-no-i18n) keep the original. The
     English source of each converted node is remembered, so a dictionary
     part that arrives later still finds its key. */
  var SYM = { 'CN¥': 'CNY', 'C$': 'CAD', '€': 'EUR', '£': 'GBP', '¥': 'JPY', '₩': 'KRW' };
  var CODE = { EUR: 'EUR', GBP: 'GBP', CAD: 'CAD', JPY: 'JPY', KRW: 'KRW', CNY: 'CNY', RMB: 'CNY',
    euro: 'EUR', euros: 'EUR', yuan: 'CNY', yen: 'JPY',
    'евро': 'EUR', 'юаней': 'CNY', 'юаня': 'CNY', 'юань': 'CNY', 'иен': 'JPY', 'иены': 'JPY', 'иена': 'JPY', 'вон': 'KRW', 'воны': 'KRW' };
  var NUM = '(\\d{1,3}(?:[,\\u00a0\\u202f ]\\d{3})+(?!\\d)(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)';
  var MULT = '(?:\\s?(million|billion|bn|m|млн|млрд)(?![A-Za-zА-Яа-яЁё]))?';
  var NOT_LETTER = '(?![A-Za-zА-Яа-яЁё])';
  var RE_SYM = new RegExp('(CN¥|C\\$|€|£|¥|₩)' + NUM + MULT + '(?:(\\s?[–—-]\\s?|\\s(?:to|до)\\s)(?:CN¥|C\\$|€|£|¥|₩)?' + NUM + MULT + ')?', 'g');
  var RE_CODE_BEFORE = new RegExp('\\b(EUR|GBP|CAD|JPY|KRW|CNY|RMB)\\s?' + NUM + MULT + '(?:(\\s?[–—-]\\s?|\\s(?:to|до)\\s)' + NUM + MULT + ')?', 'g');
  var RE_CODE_AFTER = new RegExp('(?:' + NUM + MULT + '(\\s?[–—-]\\s?|\\s(?:to|до)\\s))?' + NUM + MULT + '\\s?(EUR|GBP|CAD|JPY|KRW|CNY|RMB|euros?|yuan|yen|евро|юаней|юаня|юань|иены|иена|иен|воны|вон)' + NOT_LETTER, 'g');
  var HINT = /CN¥|C\$|[€£¥₩]|EUR|GBP|CAD|JPY|KRW|CNY|RMB|euro|yuan|yen|евро|юан|иен|вон/;

  function rate(cur) {
    var r = global.UNIPATH && global.UNIPATH.rates && global.UNIPATH.rates.perEUR;
    return r && typeof r[cur] === 'number' && r[cur] > 0 && typeof r.USD === 'number' ? r.USD / r[cur] : null;
  }
  function amountOf(num, mult) {
    var n = parseFloat(String(num).replace(/[,   ]/g, ''));
    if (!isFinite(n)) return null;
    if (mult === 'million' || mult === 'm' || mult === 'млн') n *= 1e6;
    else if (mult === 'billion' || mult === 'bn' || mult === 'млрд') n *= 1e9;
    return n;
  }
  /* Approximate, so rounded: $1–99 to the dollar, up to $9,999 to ten dollars, above that to a hundred. */
  function dollars(x) {
    var step = x < 100 ? 1 : x < 10000 ? 10 : 100;
    return (Math.round(x / step) * step).toLocaleString('en-US');
  }
  function toUsd(cur, num, mult) {
    var k = rate(cur), n = amountOf(num, mult);
    if (k === null || n === null) return null;
    return n === 0 ? '0' : dollars(n * k);
  }
  function usdText(s) {
    if (!s || !HINT.test(s)) return s;
    s = s.replace(RE_SYM, function (all, sym, a, ma, sep, b, mb) {
      var cur = SYM[sym], x = toUsd(cur, a, ma);
      if (x === null) return all;
      if (b === undefined) return (x === '0' ? '$' : '≈$') + x;
      var y = toUsd(cur, b, mb);
      return y === null ? all : '≈$' + x + (/\s(to|до)\s/.test(sep) ? sep + '$' : '–') + y;
    });
    s = s.replace(RE_CODE_BEFORE, function (all, code, a, ma, sep, b, mb) {
      var x = toUsd(CODE[code], a, ma);
      if (x === null) return all;
      if (b === undefined) return (x === '0' ? '$' : '≈$') + x;
      var y = toUsd(CODE[code], b, mb);
      return y === null ? all : '≈$' + x + '–' + y;
    });
    s = s.replace(RE_CODE_AFTER, function (all, a, ma, sep, b, mb, code) {
      var y = toUsd(CODE[code], b, mb);
      if (y === null) return all;
      if (a === undefined) return (y === '0' ? '$' : '≈$') + y;
      var x = toUsd(CODE[code], a, ma);
      return x === null ? all : '≈$' + x + '–' + y;
    });
    return s;
  }
  /* The same for HTML: text between tags only, never inside a tag. */
  function usdHtml(h) {
    if (!h || !HINT.test(h)) return h;
    return h.split(/(<[^>]*>)/).map(function (part) { return part.charAt(0) === '<' ? part : usdText(part); }).join('');
  }
  var shownText = new WeakMap();   // text node -> { src: English text, out: what is shown }
  var shownHtml = new WeakMap();   // data-i18n-html element -> { src, out }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'title'];

  function translateText(node) {
    var v = node.nodeValue;
    if (!v || !/\S/.test(v)) return;
    var p = node.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[data-no-i18n]'))) return;
    if (p.closest && p.closest('[data-i18n-html]')) return;
    var memo = shownText.get(node);
    var src = memo && memo.out === v ? memo.src : v;
    var r = lang === 'en' ? null : lookup(src);
    if (r == null && collect && lang !== 'en' && !ignorable(norm(src))) missing.add(norm(src));
    var next = src;
    if (r != null) {
      var lead = /^\s*/.exec(src)[0], trail = /\s*$/.exec(src)[0];
      next = lead + r + trail;
    }
    next = usdText(next);
    if (next !== v) node.nodeValue = next;
    if (next !== src) shownText.set(node, { src: src, out: next });
  }

  /* Sentences with inline markup (<strong>, <em>, <a>) are marked with
     data-i18n-html and translated as one HTML string. */
  function translateHtml(el) {
    if (el.getAttribute('data-i18n-html') === 'done') return;
    var memo = shownHtml.get(el);
    var key = memo && memo.out === el.innerHTML ? memo.src : el.innerHTML;
    var r = lang === 'en' ? null : lookup(key);
    if (r == null && collect && lang !== 'en' && !ignorable(norm(key))) missing.add(norm(key));
    if (r != null) el.setAttribute('data-i18n-html', 'done');
    var out = usdHtml(r != null ? r : key);
    if (out !== el.innerHTML) el.innerHTML = out;
    if (r == null && out !== key) shownHtml.set(el, { src: key, out: el.innerHTML });
  }

  function translateEl(el) {
    if (el.nodeType !== 1 || SKIP[el.nodeName]) return;
    if (el.closest && el.closest('[data-no-i18n]')) return;
    if (el.hasAttribute('data-i18n-html')) translateHtml(el);
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      if (lang === 'en') return;
      var r = lookup(el.getAttribute(a));
      if (r != null) el.setAttribute(a, r);
      else if (collect && !ignorable(norm(el.getAttribute(a)))) missing.add(norm(el.getAttribute(a)));
    });
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1) return;
    translateEl(root);
    var walker = doc.createTreeWalker(root, 1 | 4 /* elements + text */);
    var n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 3) translateText(n); else translateEl(n);
    }
  }

  function translateTitle() {
    var r = lookup(doc.title);
    if (r != null && r !== doc.title) doc.title = r;
  }

  function start() {
    doc.documentElement.setAttribute('lang', lang);
    /* English is not translated, but its prices are still shown in dollars. */
    translateTree(doc.body);
    if (lang !== 'en') translateTitle();
    var obs = new MutationObserver(function (records) {
      records.forEach(function (rec) {
        if (rec.type === 'characterData') translateText(rec.target);
        else if (rec.type === 'attributes') translateEl(rec.target);
        else rec.addedNodes.forEach(translateTree);
      });
    });
    obs.observe(doc.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    var titleEl = doc.querySelector('title');
    if (titleEl) new MutationObserver(translateTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
  }

  /* ---- dictionary parts loaded on demand (published site only) ---- */
  var revision = 0;
  var chunkState = {};   // country -> 'loading' | 'done' | 'error'
  var chunkTimer = {};
  var chunkWait = {};    // country -> [callbacks]
  function chunkList() { var I = global.UNIPATH_I18N || {}; return I[lang + 'Chunks'] || []; }
  function chunkSrc(cc) {
    var own = doc.querySelector('script[src*="assets/js/i18n.js"]');
    var q = own ? (own.getAttribute('src').split('?')[1] || '') : '';
    var meta = doc.querySelector('meta[name="unipath-root"]');
    return (meta ? meta.content : '') + 'data/i18n/' + lang + '.' + cc + '.js' + (q ? '?' + q : '');
  }
  function chunkStatus() {
    if (!doc.body) return;
    var failed = Object.keys(chunkState).filter(function (cc) { return chunkState[cc] === 'error'; });
    var box = doc.getElementById('translation-status');
    if (!failed.length) { if (box) box.remove(); return; }
    if (!box) {
      box = doc.createElement('div'); box.id = 'translation-status'; box.className = 'wrap small';
      box.setAttribute('role', 'status');
      box.innerHTML = '<p><span>Some university descriptions could not be translated. The available information is shown below.</span> <button type="button" class="btn btn-sm">Retry translations</button></p>';
      box.querySelector('button').addEventListener('click', function () {
        failed = Object.keys(chunkState).filter(function (cc) { return chunkState[cc] === 'error'; });
        failed.forEach(function (cc) { if (chunkState[cc] === 'error') delete chunkState[cc]; });
        box.querySelector('button').disabled = true;
        need(failed, function () { chunkStatus(); if (doc.body) translateTree(doc.body); });
      });
      doc.body.insertBefore(box, doc.getElementById('main'));
    }
    box.querySelector('button').disabled = false;
    translateTree(box);
  }
  global.UNIPATH_I18N_ADD = function (l, cc, entries) {
    if (l !== lang) return;
    build();
    if (!packed) packed = {};
    for (var h in entries) if (Object.prototype.hasOwnProperty.call(entries, h)) packed[h] = entries[h];
    revision++;
    global.clearTimeout(chunkTimer[cc]);
    chunkState[cc] = 'done';
    chunkStatus();
    if (doc.body) { translateTree(doc.body); translateTitle(); }
    (chunkWait[cc] || []).forEach(function (f) { f(); });
    delete chunkWait[cc];
  };
  function loadChunk(cc, done) {
    if (chunkState[cc] === 'done' || chunkState[cc] === 'error') { done(); return; }
    (chunkWait[cc] = chunkWait[cc] || []).push(done);
    if (chunkState[cc] === 'loading') return;
    chunkState[cc] = 'loading';
    var el = doc.createElement('script');
    el.src = chunkSrc(cc);
    el.async = true;
    /* Errors and stalled requests release the router, but remain retryable. */
    function fail() {
      if (chunkState[cc] !== 'loading') return;
      global.clearTimeout(chunkTimer[cc]);
      el.remove(); chunkState[cc] = 'error'; chunkStatus();
      var waiting = chunkWait[cc] || []; delete chunkWait[cc];
      waiting.forEach(function (f) { f(); });
    }
    el.onerror = fail;
    chunkTimer[cc] = global.setTimeout(fail, 12000);
    doc.head.appendChild(el);
  }
  /* True when the parts for these countries ('all' = every part) are in.
     Otherwise starts loading them, returns false and calls done() later. */
  function need(countries, done) {
    var all = chunkList();
    if (lang === 'en' || !all.length) return true;
    var want = (countries === 'all' || collect) ? all : (countries || []).filter(function (c) { return all.indexOf(c) > -1; });
    var left = want.filter(function (c) { return chunkState[c] !== 'done' && chunkState[c] !== 'error'; });
    if (!left.length) return true;
    var n = left.length;
    left.forEach(function (c) { loadChunk(c, function () { if (--n === 0) done(); }); });
    return false;
  }
  function prefetchAll() {
    chunkList().forEach(function (c) { loadChunk(c, function () {}); });
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) === -1 || next === lang) return;
    try { global.localStorage.setItem(KEY, next); } catch (e) {}
    /* Drop ?lang= so the saved choice applies; the hash route is kept. */
    var search = global.location.search
      .replace(/([?&])lang=[a-z]{2}(&|$)/, function (_, a, b) { return b ? a : ''; })
      .replace(/[?&]$/, '');
    if (search !== global.location.search) global.location.search = search;
    else global.location.reload();
  }

  global.I18N = {
    get lang() { return lang; },
    get revision() { return revision; },
    supported: SUPPORTED,
    labels: LABELS,
    t: t,
    lookup: lookup,
    setLang: setLang,
    translateTree: translateTree,
    usdText: usdText,
    missing: missing,
    keyHash: keyHash,
    need: need,
    prefetchAll: prefetchAll,
    start: start
  };

  doc.documentElement.setAttribute('lang', lang);
})(window);

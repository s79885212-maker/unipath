/* Every price on screen is in US dollars (December 2026). The records keep
   each amount in the university's own currency; assets/js/i18n.js converts
   it at the ECB rates in data/countries.js after translation. */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = function ({ DB, ok }) {
  var ROOT = path.join(__dirname, '..');
  var sb = {
    location: { search: '', hash: '' }, localStorage: { getItem: function () { return null; }, setItem: function () {} },
    navigator: { language: 'en' }, document: { documentElement: { setAttribute: function () {} }, querySelector: function () { return null; } },
    UNIPATH: { rates: DB.rates }, WeakMap: WeakMap, Set: Set, Map: Map, Math: Math
  };
  sb.window = sb; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/i18n.js'), 'utf8'), sb, { filename: 'assets/js/i18n.js' });
  var f = sb.I18N.usdText, r = DB.rates.perEUR;
  ok(DB.rates && /^\d{4}-\d\d-\d\d$/.test(DB.rates.date) && DB.match.rates === DB.rates &&
     ['USD', 'CAD', 'GBP', 'JPY', 'KRW', 'CNY'].every(function (c) { return typeof r[c] === 'number' && r[c] > 0; }),
    'One set of dated ECB rates, loaded with every page and shared with the match page');
  function usd(n, cur) { var x = n / r[cur] * r.USD, s = x < 100 ? 1 : x < 10000 ? 10 : 100; return (Math.round(x / s) * s).toLocaleString('en-US'); }
  var cases = [
    ['€3,500 per year', '≈$' + usd(3500, 'EUR') + ' per year'],
    ['CN¥26,000–30,000 a year', '≈$' + usd(26000, 'CNY') + '–' + usd(30000, 'CNY') + ' a year'],
    ['C$21,667.54–C$31,582.15 tuition', '≈$' + usd(21667.54, 'CAD') + '–' + usd(31582.15, 'CAD') + ' tuition'],
    ['₩4.6m', '≈$' + usd(4600000, 'KRW')],
    ['KRW 4,977,400', '≈$' + usd(4977400, 'KRW')],
    ['1 455 000 иен', '≈$' + usd(1455000, 'JPY')],
    ['£25,700 to £32,150', '≈$' + usd(25700, 'GBP') + ' to $' + usd(32150, 'GBP')],
    ['No tuition fee €0', 'No tuition fee $0'],
    ['US$46,356 and $5,000', 'US$46,356 and $5,000'],
    ['Fees in yuan (CNY), Fall 2027', 'Fees in yuan (CNY), Fall 2027']
  ];
  var bad = cases.filter(function (c) { return f(c[0]) !== c[1]; }).map(function (c) { return c[0] + ' → ' + f(c[0]); });
  ok(!bad.length, 'Prices in €, £, C$, ¥, ₩ and CN¥ (and their codes) are shown as approximate US dollars; dollar amounts and plain words stay', bad.join(' | '));
};

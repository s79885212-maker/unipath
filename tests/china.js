/* China (December 2026): 20 universities from research/china/country-cn.json.
   Tuition is in yuan per year, deadlines in Beijing time, routes taught in Chinese. */
'use strict';
module.exports = function ({ U, DB, M, ok, manifest }) {
  const ids = manifest.cn, recs = ids.map(id => U.uniById(id));
  const country = DB.countries.find(c => c.code === 'cn');
  ok(ids.length === 20 && recs.every(u => u && u.country === 'cn') && country && country.currency === 'CNY',
    'China has 20 reviewed records and a CNY country description');
  ok(recs.every(u => u.sources.length && /^2026-12-\d\d$/.test(u.lastVerified) && u.admissions.applicationFee.currency === 'CNY' &&
    ['confirmed', 'not-checked', 'not-published', 'previous-cycle', 'conflict'].includes(u.costs.status) && u.costs.currency === 'CNY'),
    'Every Chinese record keeps sources, a December 2026 check date and costs in CNY');
  const annual = DB.match.annualCost;
  ok(recs.every(u => (u.costs.status === 'confirmed') === !!annual[u.id]) && recs.filter(u => annual[u.id]).every(u => annual[u.id].currency === 'CNY' && annual[u.id].min <= annual[u.id].max),
    'Exactly the Chinese records with a confirmed published tuition have a CNY annualCost entry');
  ok(typeof DB.match.rates.perEUR.CNY === 'number' && U.money(23000, 'CNY') === 'CN¥23,000', 'Yuan amounts are shown as CN¥ and convert through the ECB rate');
  const bnu = U.uniById('beijing-normal-university');
  ok(bnu.costs.status === 'conflict' && !annual[bnu.id], 'BNU: per-semester and yearly tuition that disagree stay a conflict, not a yearly figure');
  const pku = U.uniById('peking-university');
  ok(pku.costs.status === 'not-published' && !annual[pku.id], 'PKU: tuition to be announced is not published, not guessed');
  const th = U.uniById('tsinghua-university').admissions.deadlines.find(d => d.dateISO === '2027-02-28');
  ok(U.roundStatus(th) === 'confirmed' && U.deadlineEnd(th).at === Date.parse('2027-02-28T09:00:00Z'), 'Tsinghua round 2 closes at 17:00 Beijing time (09:00 UTC)');
  const ruc = U.uniById('renmin-university-of-china');
  ok(!ruc.admissionRequirements && U.roundStatus(ruc.admissions.deadlines[0]) === 'not-confirmed', 'Renmin: a guide served only over http is not presented as a confirmed date or reviewed route');
  ok(['wuhan-university', 'sun-yat-sen-university', 'sichuan-university'].every(id => U.uniById(id).admissions.deadlines.every(d => d.status === 'previous-cycle')),
    'Universities with only a 2026 guide keep previous-cycle dates');
  ok(recs.filter(u => u.admissionRequirements).every(u => u.admissionRequirements[0].language === 'zh' && u.admissionRequirements[0].english.ielts.min === null),
    'Chinese-taught routes carry no English minimum of the English-taught programmes');
  ok(recs.filter(u => u.languageOfInstruction === 'Chinese').every(u => !u.englishTaught), 'Chinese-only universities are not marked as English-taught');
};

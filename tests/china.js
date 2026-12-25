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
  ok(recs.filter(u => u.admissionRequirements).every(u => u.admissionRequirements[0].language === 'zh' && !u.admissionRequirements[0].english.ielts),
    'Chinese-taught routes carry no English minimum of the English-taught programmes');
  ok(recs.filter(u => u.languageOfInstruction === 'Chinese').every(u => !u.englishTaught), 'Chinese-only universities are not marked as English-taught');

  /* 25 December 2026: awards and English-taught routes are separate, sourced entries. */
  const merit = u => u.scholarships.merit;
  ok(recs.every(u => merit(u).length && merit(u).every(m => /^https?:/.test(m.source) && /^2026-12-\d\d$/.test(m.verified) && m.amount && m.eligibility && m.basis)),
    'Every Chinese record lists its awards with amount, eligibility, source and check date');
  const kind = id => U.awardKind(U.uniById(id));
  ok(['fudan-university', 'peking-university', 'shanghai-jiao-tong-university', 'tongji-university', 'beijing-normal-university', 'harbin-institute-of-technology', 'tianjin-university'].every(id => kind(id) === 'tuition-stipend') &&
    ['tsinghua-university', 'zhejiang-university', 'xian-jiaotong-university'].every(id => kind(id) === 'full-tuition') && recs.every(u => kind(u.id) !== 'full-ride'),
    'Chinese awards are called tuition plus stipend or full tuition as the page itemises them, never a full ride without meals');
  ok(['nanjing-university', 'renmin-university-of-china', 'wuhan-university', 'sichuan-university', 'huazhong-university-of-science-and-technology'].every(id => !U.uniById(id).scholarships.fullRide.available) && !kind('sun-yat-sen-university'),
    'Where the page does not itemise coverage, or shows only 2026 terms, no largest award is claimed');
  ok(recs.every(u => merit(u).filter(m => m.deadlineScope !== 'no-separate-application').every(m => m.deadline || u.admissions.deadlines.some(d => d.awardId === m.id))),
    'Every award shows its deadline, a sentence about it, or automatic consideration');
  ok(recs.every(u => !/see profile/i.test(U.satLabel(u) + U.ieltsLabel(u)) || !u.admissionRequirements), 'Chinese cards state the CSCA/SAT and IELTS rule instead of pointing to the profile');
  const en = id => (U.uniById(id).admissionRequirements || []).find(r => r.language === 'en');
  ok(en('fudan-university').english.ielts.min === 6.5 && en('shanghai-jiao-tong-university').english.ielts.min === 6 && en('tongji-university').english.ielts.min === 6.5 && en('huazhong-university-of-science-and-technology').english.ielts.min === 5.5 && en('tsinghua-university').english.ielts.min === null,
    'English-taught routes carry the IELTS minimum of the university page; Tsinghua keeps none');
  ok(['wuhan-university', 'huazhong-university-of-science-and-technology', 'sichuan-university'].every(id => merit(U.uniById(id)).some(m => m.basis === 'external' && m.cardLabel === 'Chinese Government Scholarship')),
    'Universities with only the embassy-run award name it on the card instead of "Aid not checked"');
};

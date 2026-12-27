# -*- coding: utf-8 -*-
"""v317: Tohoku, Okayama and POSTECH — awards, fees and the autumn 2027 dates, read on 25 December 2026."""
import io, json, re
from us200_std import L, flush, ROOT
D = '2026-12-25'
j = lambda v: json.dumps(v, ensure_ascii=False)

def edit(path, pairs):
    p = ROOT + '/' + path; s = io.open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (path, s.count(a), a[:90])
        s = s.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s)

def block(path, uid, pairs, start="id: '%s'"):
    """Replace inside one record only."""
    p = ROOT + '/' + path; s = io.open(p, encoding='utf-8').read()
    i = s.index(start % uid); e = s.find("lastVerified:", i); part = s[i:e]
    for a, b in pairs:
        assert part.count(a) == 1, (uid, part.count(a), a[:90])
        part = part.replace(a, b)
    io.open(p, 'w', encoding='utf-8').write(s[:i] + part + s[e:])

def cut(s, a, b):
    i = s.index(a); return s[i:s.index(b, i)]

def main():
    jp = io.open(ROOT + '/data/universities.jp.js', encoding='utf-8').read()
    # --- Tohoku ---------------------------------------------------------------------------------------------------
    T_S = 'https://www.insc.tohoku.ac.jp/english/scholarships-for-international-students-tohoku-university-international-excellence-scholarship/'
    T_G = 'https://admissions.tohoku.ac.jp/en/adcms/wp-content/uploads/2026/08/ApplicationGuideGWC2027Fall.pdf'
    T_A = 'https://admissions.tohoku.ac.jp/en/admissions/undergraduate/gateway_college/'
    rec = jp[jp.index("id: 'tohoku-university'"):]
    old_links = cut(rec, "    admissions: 'https", "  },\n")
    old_sch = cut(rec, "    fullRide: {", "    needBased: {")
    how = L('Tick “Wish to apply for the scholarship” in the Gateway College application.', 'Отметьте «Wish to apply for the scholarship» в заявке Gateway College.')
    full = {'available': True, 'internationalEligible': True, 'basis': 'merit', 'covers': {'tuition': True, 'housing': False, 'meals': False, 'insurance': False, 'books': False, 'stipend': False},
            'renewable': None, 'competitiveness': L('Half or full tuition goes to about the top third of students.', 'Половину или всю оплату обучения получает примерно верхняя треть студентов.'), 'howToApply': how,
            'note': L('Travel and living costs are not covered. It cannot be combined with another government or public scholarship.', 'Проезд и расходы на жизнь не покрываются. Не совмещается с другой государственной или общественной стипендией.'),
            'tiers': L('Full or half tuition.', 'Полная или половинная оплата обучения.'), 'source': T_S, 'verified': D, 'detailsSource': T_S, 'detailsVerified': D}
    merit = [{'name': 'Tohoku University International Excellence Scholarship', 'amount': L('Half or full tuition', 'Половина или вся стоимость обучения'),
              'eligibility': L('International students of Gateway College; no limit on nationality or age', 'Иностранные студенты Gateway College; без ограничений по гражданству и возрасту'), 'basis': 'merit', 'deadline': None, 'deadlineScope': 'no-separate-application',
              'application': how, 'renewable': None, 'note': None, 'internationalEligible': True, 'firstYearEligible': True, 'source': T_S, 'verified': D}]
    block('data/universities.jp.js', 'tohoku-university', [
        (old_links, "    admissions: '%s',\n    internationalAdmissions: '%s',\n    applicationPortal: '%s',\n    scholarships: '%s',\n    financialAid: '%s',\n    programs: '%s',\n    cost: '%s'\n" % (T_A, T_A, T_A, T_S, T_S, T_A, T_G)),
        (old_sch, '    fullRide: %s,\n    merit: %s,\n' % (j(full), j(merit))),
        ("platforms: ['Tohoku University FGL application']", 'platforms: [%s]' % j(L('Gateway College online application', 'Онлайн-заявка Gateway College'))),
        ("housingNote: 'All FGL students are given a room at University House Aobayama for the first two years; from the third year they live in private apartments.'", 'housingNote: null'),
        ("    { label: 'Gateway College — admissions'", "    { label: 'Tohoku University International Excellence Scholarship', url: '%s' },\n    { label: 'Gateway College Application Guide, fall 2027 (PDF)', url: '%s' },\n    { label: 'Gateway College — admissions'" % (T_S, T_G)),
    ])
    p2 = io.open(ROOT + '/data/admission-profiles.js', encoding='utf-8').read()
    pt = p2[p2.index("  patch('tohoku-university', {"):]; pt = pt[:pt.index("\n  });")]
    costs = {'academicYear': L('2027 entry (planned amounts)', 'Поступление 2027 (планируемые суммы)'), 'currency': 'JPY', 'headline': L('¥900,000 tuition per year (planned)', '¥900 000 за обучение в год (план)'),
             'breakdown': {'tuition': 900000, 'billed': 1182000, 'includes': L('planned annual tuition of ¥900,000 for international students and a one-time admission fee of ¥282,000', 'планируемая стоимость обучения ¥900 000 в год для иностранцев и разовый вступительный взнос ¥282 000')},
             'items': [{'label': 'Admission fee — one-time', 'amount': 282000}, {'label': 'Tuition per year', 'amount': 900000}], 'billedSubtotal': 1182000,
             'totalText': L('¥900,000 a year plus a one-time ¥282,000 admission fee', '¥900 000 в год и разовый вступительный взнос ¥282 000'),
             'note': L('The Application Guide for fall 2027 gives ¥900,000 a year as the planned tuition for international students; Japanese students pay ¥535,800.', 'Руководство по поступлению осенью 2027 указывает ¥900 000 в год как планируемую стоимость для иностранцев; японские студенты платят ¥535 800.'),
             'source': T_G, 'verified': D}
    edit('data/admission-profiles.js', [(pt[pt.index("    costs: {"):pt.index("    sources: [")], '    costs: %s,\n' % j(costs)),
                                        ("sources: [{ label: 'Tohoku University — Fees & Expenses', url: 'https://www.tohoku.ac.jp/en/admissions/tutition_fees.html' }]", "sources: [{ label: 'Gateway College Application Guide, fall 2027 (PDF)', url: '%s' }]" % T_G)])
    # --- Okayama --------------------------------------------------------------------------------------------------
    O_S = 'https://discovery.okayama-u.ac.jp/en/prospective_students/s/'
    O_C = 'https://discovery.okayama-u.ac.jp/en/prospective_students/tuition_and_fees/'
    rec = jp[jp.index("id: 'okayama-university'"):]
    oc = {'breakdown': {'tuition': 642960, 'billed': 924960, 'includes': L('annual tuition of ¥642,960 after the reduction for international Discovery students, plus a one-time admission fee of ¥282,000', 'стоимость обучения ¥642 960 в год после скидки для иностранных студентов Discovery и разовый вступительный взнос ¥282 000')},
          'academicYear': L('2027 entry', 'Поступление 2027'), 'currency': 'JPY', 'headline': L('¥642,960 tuition per year', '¥642 960 за обучение в год'),
          'items': [{'label': L('Tuition per year, after the reduction', 'Обучение в год, после скидки'), 'amount': 642960}, {'label': 'Admission fee — one-time', 'amount': 282000}], 'billedSubtotal': 924960,
          'totalText': L('¥642,960 a year plus a one-time ¥282,000 admission fee', '¥642 960 в год и разовый вступительный взнос ¥282 000'),
          'note': L('The standard tuition for international students entering in 2027 is ¥1,339,500; the Discovery Scholarship brings it down to the level Japanese students pay.', 'Обычная стоимость для иностранцев, поступающих в 2027, — ¥1 339 500; стипендия Discovery снижает её до уровня японских студентов.'), 'source': O_C, 'verified': D}
    om = [{'name': L('Discovery Scholarship', 'Стипендия Discovery'), 'amount': L('Tuition reduced from ¥1,339,500 to ¥642,960 a year', 'Стоимость обучения снижается с ¥1 339 500 до ¥642 960 в год'), 'eligibility': L('All international students of the Discovery Program', 'Все иностранные студенты Discovery Program'),
           'basis': 'automatic', 'deadline': None, 'deadlineScope': 'no-separate-application', 'application': None, 'renewable': None, 'note': L('A full tuition waiver is given only to outstanding students.', 'Полное освобождение от оплаты дают только выдающимся студентам.'), 'internationalEligible': True, 'firstYearEligible': True, 'source': O_S, 'verified': D},
          {'name': L('JASSO honors scholarship', 'Стипендия JASSO для успевающих студентов'), 'amount': L('¥48,000 a month for 6 months', '¥48 000 в месяц на 6 месяцев'), 'eligibility': L('Privately financed international students', 'Иностранные студенты, которые учатся за свой счёт'),
           'basis': 'merit', 'deadline': None, 'application': None, 'renewable': None, 'note': None, 'internationalEligible': True, 'source': O_S, 'verified': D}]
    block('data/universities.jp.js', 'okayama-university', [
        (cut(rec, "  costs: {", "  scholarships: {"), '  costs: %s,\n' % j(oc)),
        ("    merit: [],", '    merit: %s,' % j(om)),
        ("competitiveness: 'MEXT places are limited and highly competitive.'", "competitiveness: %s, source: '%s', verified: '%s', detailsSource: '%s', detailsVerified: '%s'" % (j(L('MEXT places are limited and, in principle, go to applicants from ASEAN and African countries.', 'Мест MEXT мало, и в принципе они предназначены для абитуриентов из стран АСЕАН и Африки.')), O_S, D, O_S, D)),
        ("unconfirmed: ['2027 application dates','application fee']", 'unconfirmed: []'),
    ])
    edit('data/match.js', [("'tohoku-university':       { currency: 'JPY', basis: 'tuition', min: 535800, max: 535800 }", "'tohoku-university':       { currency: 'JPY', basis: 'tuition', min: 900000, max: 900000 }"),
                           ("'okayama-university':      { currency: 'JPY', basis: 'tuition', min: 535800, max: 535800 }", "'okayama-university':      { currency: 'JPY', basis: 'tuition', min: 642960, max: 642960 }")])
    # --- POSTECH --------------------------------------------------------------------------------------------------
    P_A = 'https://adm-iu.postech.ac.kr/user/comm/menu/3317587a17a23d4dacdb9ffc4762bf4a/content/index.do'
    kr = io.open(ROOT + '/data/universities.kr.js', encoding='utf-8').read(); rec = kr[kr.index("id: 'postech'"):]
    line = next(l for l in rec.split('\n') if "name: '2027 Spring — International Admissions" in l)
    note = re.search(r"note: '([^']*)' \}", line).group(0)
    fall = {'name': L('2027 Fall — International Admissions (non-Korean applicants)', 'Осень 2027 — приём иностранцев (не граждан Кореи)'), 'kind': 'application-window', 'entryTerm': 'Fall', 'entryYear': '2027',
            'date': L('Late March – early April 2027', 'Конец марта – начало апреля 2027'), 'binding': False, 'appliesTo': 'International undergraduate applicants',
            'conditions': L('The guidelines come out in late January or early February 2027; the results follow in late June 2027. POSTECH states that key dates may change.', 'Правила выйдут в конце января или начале февраля 2027, результаты — в конце июня 2027. POSTECH предупреждает, что даты могут измениться.'),
            'status': 'not-confirmed', 'source': P_A, 'verified': D, 'note': L('The exact days are not published yet.', 'Точные дни ещё не опубликованы.')}
    new = line.replace(note, 'note: null }')
    block('data/universities.kr.js', 'postech', [(line, new.rstrip(',') + ',\n      ' + j(fall)),
        ("amount: '\\u20a910,000,000 in total, \\u20a92,500,000 a year', eligibility: 'Students enrolled from 2024 onwards, after three semesters'", 'amount: %s, eligibility: %s' % (j(L('₩11,000,000 in total', '₩11 000 000 всего')), j(L('Students admitted in 2026 or later, after three semesters', 'Студенты, поступившие в 2026 году или позже, после трёх семестров'))))])
    flush()

if __name__ == '__main__':
    main()

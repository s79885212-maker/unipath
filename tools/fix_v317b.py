# -*- coding: utf-8 -*-
"""v317: POSTECH tests, documents and award timing from the Spring 2027 guideline (PDF, pages 13-28), read on 25 December 2026."""
import re, io
import fix_v317 as F  # not re-applied: see __main__ guard
from us200_std import L, flush
D, j, block = F.D, F.j, F.block
G = 'https://adm-iu.postech.ac.kr/comm/cmfile/download.do?encFileGrpSeq=cc2ba150020190627ad899352ae4d036&encFileSeq=82c441f65591f55a229cf6d79a4d6b8a'
P_S = 'https://adm-iu.postech.ac.kr/user/comm/menu/e2afb97fa1b8f43c574be0dabef78f87/content/index.do'
kr = io.open(F.ROOT + '/data/universities.kr.js', encoding='utf-8').read(); rec = kr[kr.index("id: 'postech'"):]
english = {
    'ielts': {'min': None, 'recommended': 6.5, 'note': L('IELTS Academic only. No minimum is set; 6.5 is the recommended score.', 'Только IELTS Academic. Минимума нет; рекомендуемый балл — 6.5.')},
    'toefl': {'min': None, 'recommended': 83, 'scales': [{'period': 'pre2026', 'min': None, 'recommended': 83}, {'period': 'post2026', 'min': None, 'recommended': '4.0+'}],
              'note': L('TOEFL iBT only, without the Home Edition or MyBest scores. No minimum is set; 83 (4.0+ on the new scale) is recommended.', 'Только TOEFL iBT, без Home Edition и MyBest. Минимума нет; рекомендуют 83 (4.0+ по новой шкале).')},
    'duolingo': {'min': None, 'recommended': None, 'note': L('Not accepted: only TOEFL iBT, IELTS Academic, TEPS and TOEIC are taken.', 'Не принимают: только TOEFL iBT, IELTS Academic, TEPS и TOEIC.')},
    'waiver': L('Not required from graduates of a high school taught in English (with an official MOI letter) or citizens of Australia, Canada, Ireland, New Zealand, South Africa, the United Kingdom and the United States.',
                'Не нужен выпускникам школ с обучением на английском (с официальным письмом MOI) и гражданам Австралии, Канады, Ирландии, Новой Зеландии, ЮАР, Великобритании и США.'),
    'note': L('An English test is mandatory. TEPS 327 and TOEIC 800 are the other recommended scores. Results must be less than two years old. Read in the Spring 2027 guideline; the Fall 2027 one is due in early 2027.',
              'Тест по английскому обязателен. Другие рекомендуемые баллы: TEPS 327 и TOEIC 800. Результаты — не старше двух лет. Прочитано в руководстве на весну 2027; руководство на осень 2027 выйдет в начале 2027.'),
    'source': G, 'verified': D}
sat = {'policy': 'optional', 'note': L('SAT, ACT, AP, IB or A-Level results are optional but recommended. Strong mathematics and science results are valued; superscores are not accepted.', 'Результаты SAT, ACT, AP, IB или A-Level необязательны, но рекомендуются. Ценятся сильные результаты по математике и естественным наукам; superscore не принимают.'), 'source': G, 'verified': D}
cut = F.cut
sch = cut(rec, "    merit: [", "    needBased: {")
new = sch
for name in ('Full tuition waiver', 'Living stipend', 'Travel reimbursement'):
    a = re.search(r"\{ name: '%s'.*?deadline: null," % name, new).group(0)
    new = new.replace(a, a + " deadlineScope: 'no-separate-application',")
after = j(L('After enrolment', 'После зачисления'))
for name in ('TOPIK bonus', 'Learning voucher'):
    a = re.search(r"\{ name: '%s'.*?deadline: null," % name, new).group(0)
    new = new.replace(a, a.replace('deadline: null,', "deadline: %s, deadlineScope: 'as-stated'," % after))
new = new.replace(" },\n", ", source: '%s', verified: '%s' },\n" % (P_S, D)); new = re.sub(r" \}\n    \],", ", source: '%s', verified: '%s' }\n    ]," % (P_S, D), new)
block('data/universities.kr.js', 'postech', [
    (cut(rec, "  english: {", "  academics: {"), '  english: %s,\n' % j(english)),
    (cut(rec, "    sat: {", "    otherTests:"), '    sat: %s,\n    act: %s,\n' % (j(sat), j(sat))),
    ("otherTests: 'Not confirmed during this check.'", 'otherTests: %s' % j(L('AP, IB, A-Level, national exam results and olympiad certificates can be added.', 'Можно добавить AP, IB, A-Level, результаты национальных экзаменов и дипломы олимпиад.'))),
    ("applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' }",
     "applicationFee: { amount: 60000, currency: 'KRW', waiverAvailableToInternational: false, waiver: null, note: %s, source: '%s', verified: '%s' }" % (j(L('Non-refundable and cannot be waived (Spring 2027 guideline).', 'Не возвращается и не отменяется (руководство на весну 2027).')), G, D)),
    ("recommendations: null", 'recommendations: %s' % j(L('One letter, emailed directly by the recommender on the POSTECH form.', 'Одно письмо: рекомендатель сам отправляет его по почте на бланке POSTECH.'))),
    ("essay: null", 'essay: %s' % j(L('A personal statement is required.', 'Нужно мотивационное письмо (personal statement).'))),
    ('the academic year begins on 22 February 2027', 'the academic year begins on 2 March 2027'),
    (sch, new),
    ("  sources: [\n", "  sources: [\n    { label: %s, url: '%s' },\n" % (j(L('Admissions guideline, Spring 2027 (PDF, pages 13–28)', 'Руководство по поступлению, весна 2027 (PDF, с. 13–28)')), G)),
])
flush()

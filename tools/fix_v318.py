# -*- coding: utf-8 -*-
"""v318: UNIST scholarship places and fee, Handong awards by nationality; read on 27 December 2026."""
import io, json
from us200_std import L, flush, ROOT
from fix_v317 import block, edit, j
D = '2026-12-27'
U = 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download'
H = 'https://www.handong.edu/eng/admission/undergraduate/scholarship/new/'

def main():
    kr = io.open(ROOT + '/data/universities.kr.js', encoding='utf-8').read()
    rec = kr[kr.index("id: 'unist'"):]; rec = rec[:rec.index('lastVerified:')]
    merit0 = rec[rec.index('"name": "International undergraduate tuition waiver"'):]
    elig = merit0[merit0.index('"eligibility": '):]; elig = elig[:elig.index('\n')]
    block('data/universities.kr.js', 'unist', [
        ("description: 'A national science and engineering university in Ulsan that teaches in English and gives newly admitted international undergraduates a full tuition waiver in their first semester, with merit-based waivers afterwards.'",
         'description: %s' % j(L('A national science and engineering university in Ulsan that teaches in English. About 50 international places for fall 2027 come with a full tuition waiver in the first semester and waivers based on grades afterwards.',
                                'Национальный научно-технический университет в Ульсане с обучением на английском. Около 50 мест для иностранцев на осень 2027 дают полное освобождение от оплаты в первом семестре, дальше оно зависит от оценок.'))),
        ('"competitiveness": "Every freshman receives the full tuition scholarship; the living scholarship tier is set by UNIST on acceptance."',
         '"competitiveness": %s' % j(L('About 50 places for fall 2027. UNIST may also admit extra students on a non-scholarship track; the living scholarship tier is set by UNIST on acceptance.',
                                      'Около 50 мест на осень 2027. UNIST может дополнительно принять студентов без стипендии; уровень стипендии на жизнь университет определяет при зачислении.'))),
        ('"howToApply": "Applied automatically to admitted international students."',
         '"howToApply": %s' % j(L('No separate application; it does not apply to offers on the non-scholarship track.', 'Отдельная заявка не нужна; на зачисленных без стипендии не распространяется.'))),
        (elig, '"eligibility": %s,' % j(L('International freshmen admitted within the quota of about 50 places, not on the non-scholarship track', 'Иностранные первокурсники, принятые в пределах квоты около 50 мест, а не на набор без стипендии'))),
        ("applicationFee: { amount: null, currency: 'KRW', waiverAvailableToInternational: null, waiver: null, note: 'Not confirmed during this check.' }",
         "applicationFee: { amount: 50000, currency: 'KRW', waiverAvailableToInternational: false, waiver: null, note: %s, source: '%s', verified: '%s' }" %
         (j(L('₩50,000 for document screening; no extra fee for the interview. It is non-refundable and cannot be waived.', '₩50 000 за рассмотрение документов; собеседование отдельно не оплачивается. Сбор не возвращается, освобождения нет.')), U, D)),
        ('and every freshman international student receives a full tuition scholarship"', 'and it is fully waived in the first semester for students admitted with the scholarship"'),
        ('fully waived for new international students"', 'fully waived in the first semester for students admitted with the scholarship"'),
        ('"headline": "₩3,316,500 per semester, waived for new international students"', '"headline": "₩3,316,500 per semester, waived with the scholarship"'),
        ('"label": "Tuition actually paid by a new international student"', '"label": "First-semester tuition with the scholarship"'),
        ("status: 'confirmed', source: 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do', verified: '2026-10-01'", "status: 'confirmed', source: 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do', verified: '%s'" % D),
    ])
    L('Published tuition is ₩3,316,500 a semester for engineering and ₩2,795,500 for business, and it is fully waived in the first semester for students admitted with the scholarship',
      'Обучение стоит ₩3 316 500 за семестр на инженерных направлениях и ₩2 795 500 на бизнесе; для принятых со стипендией первый семестр полностью бесплатный')
    L('₩3,316,500 per semester for engineering (₩2,795,500 for business), fully waived in the first semester for students admitted with the scholarship',
      '₩3 316 500 за семестр на инженерных направлениях (₩2 795 500 на бизнесе); для принятых со стипендией первый семестр полностью бесплатный')
    L('₩3,316,500 per semester, waived with the scholarship', '₩3 316 500 за семестр, со стипендией бесплатно')
    L('First-semester tuition with the scholarship', 'Оплата первого семестра со стипендией')

    keep = L('Renewal requires a GPA of at least 3.0 each semester.', 'Для продления нужен GPA не ниже 3.0 в каждом семестре.')
    new = [{'name': L('Presidential Scholarship', 'Президентская стипендия (Presidential Scholarship)'), 'amount': L('100% of tuition and the dormitory fee for 4 years', '100% обучения и общежитие на 4 года'),
            'eligibility': L('Top students from countries that are not eligible for the Cornerstone Scholarship; the student and the parents must not be Korean citizens', 'Лучшие студенты из стран, которым недоступна стипендия Cornerstone; ни студент, ни родители не должны быть гражданами Кореи'),
            'deadline': None, 'application': None, 'renewable': True, 'note': keep, 'source': H, 'verified': D, 'internationalEligible': True, 'firstYearEligible': True},
           {'name': L('Outstanding International Students', 'Стипендия для выдающихся иностранных студентов'), 'amount': L('50% of tuition and no admission fee', '50% обучения и без вступительного взноса'),
            'eligibility': L('Top 10% by the document screening and interview score', 'Лучшие 10% по сумме баллов за документы и собеседование'),
            'deadline': None, 'application': None, 'renewable': True, 'note': keep, 'source': H, 'verified': D, 'internationalEligible': True, 'firstYearEligible': True}]
    pad = ',\n'.join('      ' + l for l in [j(x) for x in new])
    block('data/universities.kr.js', 'handong-global-university', [
        ('"competitiveness": "Cornerstone is limited to 15 selected recipients, including freshmen and transfers."',
         '"competitiveness": %s' % j(L('Cornerstone is limited to 15 selected recipients, including freshmen and transfers. It is not open to every country; top students from the other countries are considered for the Presidential Scholarship.',
                                      'Cornerstone получают не больше 15 человек, включая первокурсников и переводящихся. Она доступна не всем странам; лучшие студенты из остальных стран могут получить Президентскую стипендию.'))),
        ('      {\n        "name": "Scholarship for Academic Performance"', pad + ',\n      {\n        "name": "Scholarship for Academic Performance"'),
        ("unconfirmed: ['English scores','2027 dates','application fee']", "unconfirmed: ['English scores', %s,'application fee']" % j(L('which countries are eligible for Cornerstone', 'каким странам доступна Cornerstone'))),
    ])
    s = io.open(ROOT + '/data/universities.kr.js', encoding='utf-8').read()
    i = s.index("id: 'handong-global-university'"); e = s.index('lastVerified:', i)
    p = s[i:e].replace('"verified": "2026-11-17"', '"verified": "%s"' % D).replace("verified: '2026-10-05'", "verified: '%s'" % D)
    io.open(ROOT + '/data/universities.kr.js', 'w', encoding='utf-8').write(s[:i] + p + s[e:])
    flush()

if __name__ == '__main__':
    main()

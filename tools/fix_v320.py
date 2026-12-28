# -*- coding: utf-8 -*-
"""v320: KAIST, UNIST and Handong - the 2027 admission guides, read in full on 28 December 2026."""
import io, json, re
from us200_std import L, flush, ROOT
from fix_v317 import block, edit, j
D = '2026-12-28'
KR = 'data/universities.kr.js'
KG = 'https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf'
KC = 'https://admission.kaist.ac.kr/intl-undergraduate/support/coa'
UG = 'https://admu-intl.unist.ac.kr/admission-eng/admissions/admissions.do?articleNo=306812&attachNo=591437&mode=download'
US = 'https://admu-intl.unist.ac.kr/admission-eng/life/scholarships.do'
HG = 'https://www.handong.edu/ext/bbs/download.dcp?id=16397'
HS = 'https://www.handong.edu/eng/admission/undergraduate/scholarship/new/'

def rec(uid, fn):
    """Edit one record as text; fn gets and returns it."""
    p = ROOT + '/' + KR; s = io.open(p, encoding='utf-8').read()
    i = s.index("id: '%s'" % uid); e = s.find("\n  id: '", i); e = len(s) if e < 0 else e
    io.open(p, 'w', encoding='utf-8').write(s[:i] + fn(s[i:e]) + s[e:])

def sect(part, a, b, new):
    """Replace from marker a up to marker b."""
    assert part.count(a) == 1, (part.count(a), a)
    i = part.index(a); k = part.index(b, i + len(a))
    return part[:i] + new + part[k:]

def one(part, a, b):
    assert part.count(a) == 1, (part.count(a), a[:90])
    return part.replace(a, b)

NO_GPA = lambda en, ru: {'min': None, 'note': L(en, ru)}
INTERVIEW_K = L('Only if KAIST needs one: online, on 22 December 2026 for Early and 3 March 2027 for Regular. Selected applicants are told by email.',
                'Только если KAIST сочтёт нужным: онлайн, 22 декабря 2026 для Early и 3 марта 2027 для Regular. Отобранным абитуриентам пишут на почту.')

def kaist(p):
    p = one(p, "programs: ['engineering','computer-science','mathematics','biology','business','economics','social-sciences'],",
            "programs: ['engineering','computer-science','mathematics','biology','business'],")
    p = sect(p, '  programNote: ', '\n  links:', '  programNote: ' + j(L(
        'Everyone enters without a major and chooses a department in the second year, with no extra requirements. The 2027 guide lists natural and life sciences, engineering, computing, AI, and Business and Technology Management. There is no transfer admission: students from another university start as freshmen.',
        'Все поступают без специальности и выбирают факультет на втором курсе, без дополнительных условий. В правилах 2027 года указаны естественные науки и биология, инженерия, информатика, ИИ, а также бизнес и управление технологиями. Перевода из других вузов нет: такие студенты начинают с первого курса.')) + ',')
    p = one(p, "    cost: 'https://admission.kaist.ac.kr/intl-undergraduate'\n", "    cost: '%s'\n" % KC)
    p = p.replace('"verified": "2026-11-17"', '"verified": "%s"' % D).replace('"verified": "2026-09-24"', '"verified": "%s"' % D)
    p = sect(p, '"applicationFee": {', '\n  },\n  english:', '"applicationFee": ' + j({
        'amount': 80, 'currency': 'USD', 'waiverAvailableToInternational': False,
        'waiver': L('One exception: nationals of the UN list of least developed countries who have lived there since birth and rank in the top 5% of their grade could ask for a waiver. For 2027 entry the requests closed on 3 September (Early) and 15 October 2026 (Regular).',
                    'Есть одно исключение: освобождение могли попросить граждане стран из списка ООН «наименее развитые страны», которые живут там с рождения и входят в лучшие 5% параллели. Для поступления в 2027 году запросы закрылись 3 сентября (Early) и 15 октября 2026 (Regular).'),
        'note': L('Non-refundable. The amount in won is announced separately. After payment the track (Early or Regular) cannot be changed.',
                  'Не возвращается. Сумму в вонах объявляют отдельно. После оплаты нельзя сменить поток (Early или Regular).'),
        'source': KG, 'verified': D}) + ',\n    "documents": ' + j([
        L('Application form with the essay answers', 'Анкета с ответами на вопросы эссе'),
        L('Transcripts from every high school attended, covering the final two or three years', 'Выписки с оценками из всех старших школ за последние два-три года'),
        L('Copy of the passport or national ID', 'Копия паспорта или удостоверения личности'),
        L('At least one official exam result: SAT, ACT, AP, IB, A-Level, or a national school-leaving or university entrance exam', 'Минимум один официальный экзамен: SAT, ACT, AP, IB, A-Level, либо государственный выпускной или вступительный экзамен'),
        L('English test report (TOEFL iBT, IELTS, TOEIC or TEPS), unless exempt', 'Сертификат по английскому (TOEFL iBT, IELTS, TOEIC или TEPS), если нет освобождения'),
        L('Optional: up to five honours or awards with proof, a school profile, a school report', 'По желанию: до пяти наград с подтверждением, профиль школы, отчёт школы (School Report)')]) +
        ',\n    "recommendations": ' + j(L('Optional since the 2027 cycle but highly recommended: up to two letters in English, sent online by the recommender.',
                                       'С набора 2027 года необязательны, но очень желательны: до двух писем на английском, рекомендатель отправляет их онлайн.')) +
        ',\n    "essay": ' + j(L('Five questions inside the application form: a STEM question of your own and why you ask it, activities you devoted yourself to, thinking differently, cooperation and care for others, and your background.',
                             'Пять вопросов прямо в анкете: ваш собственный вопрос из области STEM и почему он вам важен, занятия, которым вы себя посвятили, нестандартное мышление, сотрудничество и забота о других, ваша биография.')) +
        ',\n    "interview": ' + j(INTERVIEW_K) +
        ',\n    "notes": ' + j([
        L('KAIST does not disclose its evaluation process or scores.', 'KAIST не раскрывает, как оценивает заявки, и не сообщает баллы.'),
        L('For the Regular track the English test must be taken on or after 4 February 2025.', 'Для потока Regular тест по английскому должен быть сдан не раньше 4 февраля 2025 года.'),
        L('Admission cannot be deferred. After admission the guide asks for a bank statement of about US$3,200 for the visa documents.', 'Отложить поступление нельзя. После зачисления для визовых документов просят выписку из банка примерно на US$3,200.')]))
    ex = L('At least one official result is required: SAT, ACT, AP, IB, A-Level or a national school-leaving or university entrance exam. Strong results in mathematics and science are encouraged; no minimum is published.',
           'Нужен минимум один официальный результат: SAT, ACT, AP, IB, A-Level либо государственный выпускной или вступительный экзамен. Приветствуются сильные результаты по математике и естественным наукам; минимум не опубликован.')
    p = sect(p, '  english: {', '\n  costs: {', '  english: ' + j({
        'ielts': {'min': None, 'recommended': 6.5, 'note': L('Recommended score; no minimum is set.', 'Рекомендуемый балл; минимум не установлен.')},
        'toefl': {'min': None, 'recommended': 83, 'scales': [{'period': 'pre2026', 'min': None, 'recommended': 83}, {'period': 'post2026', 'min': None, 'recommended': 4.5}],
                  'note': L('Recommended score; ITP and home or online versions are not accepted.', 'Рекомендуемый балл; ITP и домашние или онлайн-версии не принимаются.')},
        'duolingo': {'min': None, 'recommended': None, 'note': L('Not accepted.', 'Не принимается.')},
        'waiver': L('Exempt: citizens of the English-speaking countries listed in the guide, and applicants whose high school taught in English (with an official letter from the school).',
                    'Освобождены граждане англоязычных стран из списка в правилах и те, кто учился в школе на английском (с официальным письмом школы).'),
        'note': L('An English test is required unless you are exempt. TOEIC 720 and TEPS 326 are the other recommended scores. Results must be less than two years old.',
                  'Тест по английскому обязателен, если нет освобождения. Другие рекомендуемые баллы: TOEIC 720 и TEPS 326. Результату должно быть меньше двух лет.'),
        'source': KG, 'verified': D}) + ',\n  academics: ' + j({
        'gpa': NO_GPA('No minimum grade is published in the 2027 guide.', 'В правилах 2027 года минимальный средний балл не указан.'),
        'sat': {'policy': 'required-alternatives', 'note': ex, 'source': KG, 'verified': D},
        'act': {'policy': 'required-alternatives', 'note': ex, 'source': KG, 'verified': D},
        'otherTests': L('AP, IB, A-Level or a national exam can be used instead of the SAT or ACT. Results of a national exam need a one-page summary of the exam.',
                        'Вместо SAT или ACT подойдут AP, IB, A-Level или государственный экзамен. К государственному экзамену нужно приложить его описание на одну страницу.'),
        'internationalQualifications': L('High school must be finished by 31 August 2027 for autumn entry. Applicants must hold foreign citizenship only, and neither parent may be a Korean citizen; applicants of Korean origin need all their schooling outside Korea.',
                                         'Для осеннего набора школу нужно окончить до 31 августа 2027 года. У абитуриента должно быть только иностранное гражданство, и ни один из родителей не должен быть гражданином Кореи; абитуриентам корейского происхождения нужно всё школьное образование за пределами Кореи.')}) + ',')
    p = sect(p, '  costs: {', '\n  scholarships: {', '  costs: ' + j({
        'status': 'confirmed',
        'breakdown': {'published': True, 'period': 'year', 'includes': L('One year at the main campus: two semesters of tuition, a shared double room for eight months, food and health insurance for twelve months, and books.',
            'Один год на главном кампусе: два семестра обучения, место в двухместной комнате на восемь месяцев, питание и медицинская страховка на двенадцать месяцев, книги.')},
        'academicYear': None, 'currency': 'KRW',
        'headline': 'Tuition covered for admitted international students',
        'items': [
            {'label': L('Tuition, two semesters (covered by the KAIST scholarship)', 'Обучение, два семестра (покрывает стипендия KAIST)'), 'amount': 6866000},
            {'label': L('National health insurance, 12 months (covered by the KAIST scholarship)', 'Государственная медстраховка, 12 месяцев (покрывает стипендия KAIST)'), 'amount': 916680},
            {'label': L('Housing, shared double room, eight months', 'Жильё, место в двухместной комнате, восемь месяцев'), 'amount': 1328000},
            {'label': L('Food, three meals a day all year', 'Питание, три раза в день весь год'), 'amount': 5475000},
            {'label': L('Books', 'Книги'), 'amount': 300000}],
        'totalText': L('₩14,885,680 a year in essential costs before the scholarship', '₩14,885,680 в год — основные расходы до вычета стипендии'),
        'note': L('The scholarship covers tuition and health insurance and adds ₩350,000 a month. KAIST estimates that ₩3,359,000 a year is then left for the student to pay, including a phone. The page does not name the year, and its scholarship subtotal does not add up exactly, so treat this as a guide.',
                  'Стипендия покрывает обучение и медстраховку и добавляет ₩350,000 в месяц. По оценке KAIST, студенту после этого остаётся заплатить ₩3,359,000 в год, включая телефон. Год на странице не указан, а сумма стипендии сложена неточно, поэтому это ориентир.'),
        'source': KC, 'verified': D}) + ',')
    p = one(p, '"label": "KAIST international undergraduate admission (2023 admission guideline)",\n      "url": "https://admission.kaist.ac.kr/intl-undergraduate"',
            '"label": "KAIST 2027 international undergraduate guide",\n      "url": "%s"\n    },\n    {\n      "label": %s,\n      "url": "%s"' % (KG, j(L('KAIST cost of attendance', 'KAIST: стоимость обучения и жизни')), KC))
    return re.sub(r"lastVerified: '[^']+'", "lastVerified: '%s'" % D, p, count=1)

def unist(p):
    p = one(p, "applicationPortal: 'https://admu-intl.unist.ac.kr/',", "applicationPortal: 'https://studyinkorea.go.kr/',")
    p = one(p, "platforms: ['UNIST international undergraduate online application'],", 'platforms: %s,' % j([L('Study in Korea portal (studyinkorea.go.kr), choosing UNIST', 'Портал Study in Korea (studyinkorea.go.kr), там выбирают UNIST')]))
    p = sect(p, "    documents: ['School transcripts", "\n    notes: [", '    documents: ' + j([
        L('Application form', 'Анкета'),
        L('High school transcript for the last three years', 'Выписка с оценками за последние три года школы'),
        L('High school diploma or certificate of expected graduation', 'Аттестат или справка об ожидаемом окончании школы'),
        L('English test report (TOEFL, IELTS, TEPS or TOEIC), unless exempt', 'Сертификат по английскому (TOEFL, IELTS, TEPS или TOEIC), если нет освобождения'),
        L('Passport or ID of the applicant and both parents, and proof of the family relationship', 'Паспорта или удостоверения абитуриента и обоих родителей, документ о родстве'),
        L('Optional: up to five awards, exam results (IB, A-Level, SAT, ACT, national exams), TOPIK, a school profile', 'По желанию: до пяти наград, результаты экзаменов (IB, A-Level, SAT, ACT, государственные), TOPIK, профиль школы')]) +
        ',\n    recommendations: ' + j(L('Not in the document list of the Fall 2027 guideline.', 'В списке документов на осень 2027 года их нет.')) +
        ',\n    essay: ' + j(L('A Personal Statement and Study Plan, written directly in the online application.', 'Мотивационное письмо и план обучения (Personal Statement and Study Plan), их пишут прямо в онлайн-анкете.')) +
        ',\n    interview: ' + j(L('Online, for applicants who pass the document screening, between 29 March and 9 April 2027. Documents and interview count 50% each; UNIST may skip the interview.',
                                 'Онлайн, для тех, кто прошёл отбор по документам, с 29 марта по 9 апреля 2027 года. Документы и собеседование весят по 50%; UNIST может обойтись без собеседования.')) + ',')
    p = one(p, "    notes: ['From the second year a tuition waiver", '    notes: [' + j(L('You choose Engineering or Business when you apply. Documents not in English need a notarised English translation.',
        'При подаче выбирают направление: Engineering или Business. Документы не на английском нужны с нотариальным переводом на английский.')) + ", 'From the second year a tuition waiver")
    ex = L('Optional: SAT, ACT, IB and A-Level results can be added as supplementary documents.', 'По желанию: результаты SAT, ACT, IB и A-Level можно приложить как дополнительные документы.')
    nm = L('Accepted. The Fall 2027 guideline publishes no minimum score.', 'Принимается. В правилах на осень 2027 года минимальный балл не указан.')
    p = sect(p, '  english: {', '\n  costs: {', '  english: ' + j({
        'ielts': {'min': None, 'recommended': None, 'note': nm},
        'toefl': {'min': None, 'recommended': None, 'scales': [], 'note': nm},
        'duolingo': {'min': None, 'recommended': None, 'note': L('Not in the list of accepted tests: TOEFL, IELTS, TEPS and TOEIC.', 'Нет в списке принимаемых тестов: TOEFL, IELTS, TEPS и TOEIC.')},
        'waiver': 'Applicants from the USA, Canada, the UK, Australia, New Zealand and Ireland do not submit an English test report.',
        'note': 'Test reports must be recent — within two years of the application deadline.', 'source': UG, 'verified': D}) + ',\n  academics: ' + j({
        'gpa': NO_GPA('No minimum grade is published in the Fall 2027 guideline.', 'В правилах на осень 2027 года минимальный средний балл не указан.'),
        'sat': {'policy': 'optional', 'note': ex, 'source': UG, 'verified': D},
        'act': {'policy': 'optional', 'note': ex, 'source': UG, 'verified': D},
        'otherTests': L('National exam results and TOPIK can also be added; none of them is required.', 'Можно приложить и результаты государственных экзаменов, и TOPIK; ничего из этого не обязательно.'),
        'internationalQualifications': L('High school must be finished before the Fall 2027 semester starts. Foreign citizens apply if neither parent is a Korean citizen. GED, homeschooling and online schooling are not recognised.',
                                         'Школу нужно окончить до начала осеннего семестра 2027 года. Иностранные граждане подают, если ни один из родителей не гражданин Кореи. GED, домашнее и онлайн-обучение не признаются.')}) + ',')
    p = p.replace('"verified": "2026-11-17"', '"verified": "%s"' % D).replace('"verified": "2026-09-24"', '"verified": "%s"' % D)
    g = L('Renewal needs 12 credits and a GPA of 2.7 or above in the previous term.', 'Для продления нужны 12 кредитов и GPA не ниже 2,7 за прошлый семестр.')
    d = L('Renewal needs 12 credits and a GPA of 2.0 or above in the previous term.', 'Для продления нужны 12 кредитов и GPA не ниже 2,0 за прошлый семестр.')
    p = one(p, '"Renewal needs at least 12 credits and a GPA between 2.0 and 2.7 depending on the tier."', j(g))
    for name, note in (('Global Uni-Star Scholarship (Silver)', g), ('Global Dream Scholarship', d)):
        i = p.index('"name": "%s"' % name); k = p.index('"note": null', i); p = p[:k] + '"note": ' + j(note) + p[k + 12:]
    p = sect(p, "    { label: '2026 Fall undergraduate admission guideline (PDF)'", '\n  ],', '    { label: %s, url: %s }' % (j(L('Fall 2027 undergraduate admission guideline (PDF)', 'Правила приёма бакалавров на осень 2027 года (PDF)')), j(UG)))
    p = one(p, "'health insurance reimbursement'], unconfirmed: ['English minimum scores','2027 dates','application fee']", "'health insurance reimbursement','Fall 2027 dates','application fee','documents and interview','accepted English tests'], unconfirmed: ['housing cost']")
    return re.sub(r"lastVerified: '[^']+'", "lastVerified: '%s'" % D, p, count=1)

def handong(p):
    p = sect(p, "  description: '", "\n  englishTaught:", '  description: ' + j(L(
        'A private Christian university in Pohang. Four majors are taught fully in English: Global Management, US & International Law, Information Technology and Global Convergence Studies. Selected students from developing countries can get tuition and the dormitory covered.',
        'Частный христианский университет в Похане. Четыре специальности преподают полностью на английском: Global Management, US & International Law, Information Technology и Global Convergence Studies. Отобранным студентам из развивающихся стран могут оплатить обучение и общежитие.')) + ',')
    p = one(p, "languageOfInstruction: 'Korean and English; ten programmes are taught 100% in English',", 'languageOfInstruction: ' + j(L('Korean and English; four majors are taught 100% in English', 'Корейский и английский; четыре специальности — полностью на английском')) + ',')
    p = one(p, "englishTaughtPrograms: ['business','computer-science','law','humanities'],", "englishTaughtPrograms: ['business','computer-science','law','social-sciences'],")
    p = sect(p, "  programNote: '", "\n  links:", '  programNote: ' + j(L(
        'Students enter without a major and choose in the second year, usually a double major. The 2027 guide names four majors taught 100% in English — Global Management, US & International Law, Information Technology and Global Convergence Studies — and says 43.9% of major courses are in English.',
        'Поступают без специальности и выбирают её на втором курсе, обычно сразу две. В правилах 2027 года названы четыре специальности полностью на английском — Global Management, US & International Law, Information Technology и Global Convergence Studies; на английском идут 43,9% профильных курсов.')) + ',')
    p = one(p, "time: '17:00', binding: false, appliesTo: 'International applicants', conditions: 'Applications close at 5 PM on 15 March 2027. First-step", "time: '17:00', timezone: 'KST', binding: false, appliesTo: 'International applicants', conditions: 'Applications close at 5 PM on 15 March 2027. First-step")
    p = one(p, "time: '17:00', binding: false,", "time: '17:00', timezone: 'KST', binding: false,")
    p = one(p, "'Handong publishes these dates as a chart on its application overview page; the time zone is not stated.'", j(L('The same dates are in the 2027 admission guide; all times are Korean time.', 'Те же даты стоят в правилах приёма 2027 года; время корейское.')))
    p = sect(p, '    applicationFee: {', "\n    notes: [", '    applicationFee: ' + j({
        'amount': 100000, 'currency': 'KRW', 'waiverAvailableToInternational': None, 'waiver': None,
        'note': L('Paid by bank transfer; transfer charges are extra. There is no separate fee for the interview, and the fee is not returned once the application is complete.',
                  'Оплата банковским переводом; комиссия за перевод сверху. За собеседование отдельно не платят, после завершения заявки сбор не возвращают.'), 'source': HG, 'verified': D}) + ',\n    documents: ' + j([
        L('Online application form, letter of consent, honour pledge and financial statement', 'Онлайн-анкета, согласие, обязательство о честности и финансовая декларация'),
        L('High school transcript for all years, with the grading scale and GPA', 'Школьная выписка за все годы, со шкалой оценок и средним баллом'),
        L('High school graduation certificate or certificate of expected graduation', 'Аттестат или справка об ожидаемом окончании школы (high school)'),
        L('Passports of the applicant and both parents, and a birth or family relation certificate', 'Паспорта абитуриента и обоих родителей, свидетельство о рождении или о родстве'),
        L('Bank certificate for US$13,000 or more (optional for Cornerstone applicants)', 'Справка из банка на US$13,000 или больше (для кандидатов на Cornerstone необязательна)'),
        L('Recommended: a language score; required for the Cornerstone Scholarship', 'Рекомендуется: языковой сертификат; для стипендии Cornerstone он обязателен')]) +
        ',\n    recommendations: ' + j(L('One letter, optional: from the principal or a teacher, a missionary, or a pastor.', 'Одно письмо, по желанию: от директора или учителя школы, миссионера или пастора.')) +
        ',\n    essay: ' + j(L('A personal statement and a study plan are optional. The Cornerstone Scholarship has its own form with a personal statement.', 'Мотивационное письмо и план обучения — по желанию. Для стипендии Cornerstone есть отдельная форма с мотивационным письмом.')) +
        ',\n    interview: ' + j(L('Required for applicants who pass the document screening, online or in person, on 14 April 2027 for autumn entry. It counts for 50% of the final score.',
                                 'Обязательно для тех, кто прошёл отбор по документам, онлайн или очно, 14 апреля 2027 для осеннего набора. Это 50% итогового балла.')) + ',')
    p = one(p, "notes: ['Scholarship eligibility is limited to applicants who hold a nationality other than Korean and graduated from a high school outside Korea.']",
            'notes: ' + j([L('The applicant and both parents must hold a nationality other than Korean.', 'У абитуриента и обоих родителей должно быть не корейское гражданство.')]))
    ex = L('Optional: SAT, IB, AP and A-Level results can be added as supporting documents.', 'По желанию: результаты SAT, IB, AP и A-Level можно приложить как дополнительные документы.')
    p = sect(p, '  english: {', '\n  costs: {', '  english: ' + j({
        'ielts': {'min': None, 'recommended': 5.5, 'note': L('Recommended, not required for admission.', 'Рекомендуется, но для поступления не обязателен.')},
        'toefl': {'min': None, 'recommended': 85, 'scales': [], 'note': L('TOEFL iBT; recommended, not required for admission.', 'TOEFL iBT; рекомендуется, но для поступления не обязателен.')},
        'duolingo': {'min': None, 'recommended': None, 'note': L('Not mentioned in the 2027 guide.', 'В правилах 2027 года не упомянут.')},
        'waiver': L('Without a score, language ability is checked at the interview.', 'Если сертификата нет, язык проверяют на собеседовании.'),
        'note': L('TOPIK 4 or New TEPS 285 are the other recommended scores. Cornerstone Scholarship applicants must submit a language certificate.',
                  'Другие рекомендуемые результаты: TOPIK 4 или New TEPS 285. Кандидаты на стипендию Cornerstone обязаны подать языковой сертификат.'), 'source': HG, 'verified': D}) + ',\n  academics: ' + j({
        'gpa': NO_GPA('No minimum grade for admission is published in the 2027 guide.', 'В правилах 2027 года минимальный средний балл для поступления не указан.'),
        'sat': {'policy': 'optional', 'note': ex, 'source': HG, 'verified': D},
        'act': {'policy': 'unknown', 'note': L('The 2027 guide does not name the ACT.', 'В правилах 2027 года ACT не назван.'), 'source': HG, 'verified': D},
        'otherTests': ex,
        'internationalQualifications': L('High school must be finished before the semester starts. Homeschooling, online schooling, adult education and equivalency exams such as the GED are not recognised.',
                                         'Школу нужно окончить до начала семестра. Домашнее, онлайн- и вечернее обучение, а также экзамены вроде GED не признаются.')}) + ',')
    p = one(p, '"academicYear": "2025–2026"', '"academicYear": "2027"')
    p = one(p, '    "status": "previous-cycle"\n', '    "status": "confirmed"\n')
    p = one(p, '"source": "https://www.handong.edu/eng/admission/undergraduate/tuition/",\n    "verified": "2026-09-24"', '"source": "%s",\n    "verified": "%s"' % (HG, D))
    p = one(p, '"label": "Tuition — combined humanities and engineering track",\n        "amount": 3618000\n      }', '"label": "Tuition — combined humanities and engineering track",\n        "amount": 3618000\n      },\n      {\n        "label": %s,\n        "amount": 880000\n      }' % j(L('Dormitory, per semester (approximate)', 'Общежитие, за семестр (примерно)')))
    p = one(p, '"About ₩7,866,000 in the first year for a freshman, before any scholarship"', j(L('₩7,866,000 tuition in the first year (two semesters added up by UniAtlas), before any scholarship', '₩7,866,000 за обучение на первом курсе (два семестра сложил UniAtlas), до вычета стипендий')))
    p = sect(p, '    "note": "These are the Fall 2025 rates', '\n    "source"', '    "note": ' + j(L(
        'Rates per semester from the 2027 admission guide, which says they may change; the subject rates apply from the second year. The guide puts a meal at ₩4,500–10,000 and the dormitory at ₩880,000 a semester, both approximate. Health insurance is paid by the student: ₩500,000 a semester on the costs page, also approximate.',
        'Цены за семестр из правил приёма 2027 года, в них сказано, что суммы могут измениться; цены по направлениям действуют со второго курса. Один приём пищи — ₩4,500–10,000, общежитие — ₩880,000 за семестр, это примерные суммы. Медстраховку студент платит сам: ₩500,000 за семестр по странице расходов.')) + ',')
    n = L('Covers full tuition and the dormitory for up to eight regular semesters, part of the meals and ₩200,000 a month. Dormitory and two meals a day are also given in the first two vacations of year one. Insurance is paid by the student. To keep it: GPA 3.0 of 4.5 each semester, living in the dormitory, TOPIK 2 by the fourth semester, and faith education and spiritual training set by the university.',
          'Покрывает полную оплату обучения и общежитие до восьми обычных семестров, часть питания и ₩200,000 в месяц. На первых двух каникулах первого курса тоже дают общежитие и двухразовое питание. Страховку платит студент. Чтобы сохранить: GPA 3,0 из 4,5 каждый семестр, жизнь в общежитии, TOPIK 2 к четвёртому семестру, а также религиозное обучение и духовная подготовка по программе вуза.')
    el = L('The applicant and both parents hold the nationality of a developing country on the KOICA list; applicants from other countries may be considered after a separate review. Handong looks for strong grades and the qualities of a Christian leader. A language certificate and the scholarship form are required.',
           'Гражданство абитуриента и обоих родителей — развивающаяся страна из списка KOICA; остальных могут рассмотреть отдельно. Handong ищет сильные оценки и качества христианского лидера. Нужны языковой сертификат и форма заявки на стипендию.')
    old = re.search(r'"note": ("Cornerstone Type A covers[^\n]*?"),\n', p).group(1); assert p.count(old) == 2
    p = p.replace(old, j(n))
    p = one(p, '"meals": true', '"meals": null')
    p = sect(p, '"competitiveness": "Cornerstone is limited', '\n      "howToApply"', '"competitiveness": ' + j(L('The scholarship page limits it to 15 recipients, transfers included. It is meant for nationals of developing countries on the KOICA list; the top student from other countries is considered for the Presidential Scholarship.',
        'На странице стипендий указано не больше 15 получателей, включая переведённых студентов. Она для граждан развивающихся стран из списка KOICA; лучшего абитуриента из остальных стран рассматривают на Presidential Scholarship.')) + ',')
    p = one(p, '"howToApply": "Applied for with the admission application."', '"howToApply": ' + j(L('Scholarship form and a language certificate, together with the admission application.', 'Форма на стипендию и языковой сертификат вместе с заявкой на поступление.')))
    p = one(p, '"amount": "Selected Cornerstone Type A: tuition, dormitory, meals and semester allowance"', '"amount": ' + j(L('Full tuition and dormitory, part of the meals and ₩200,000 a month', 'Полная оплата обучения и общежития, часть питания и ₩200,000 в месяц')))
    p = one(p, '"eligibility": "International applicants holding a non-Korean nationality who graduated from a high school outside Korea"', '"eligibility": ' + j(el))
    p = one(p, '"eligibility": "Top students from countries that are not eligible for the Cornerstone Scholarship; the student and the parents must not be Korean citizens"', '"eligibility": ' + j(L('The top admitted applicant from countries that are not eligible for the Cornerstone Scholarship', 'Лучший из поступивших из стран, которым недоступна стипендия Cornerstone')))
    p = one(p, '"eligibility": "Top 10% by the document screening and interview score", "deadline": null, "application": null', '"eligibility": ' + j(L('Top 10% of admitted students by the document screening and interview score', 'Лучшие 10% поступивших по баллам за документы и собеседование')) + ', "deadline": null, "application": "Automatic"')
    p = one(p, '      {\n        "name": "Scholarship for Academic Performance"', '      ' + j({
        'name': 'Christian Leader Scholarship', 'amount': L('50% of tuition for up to two semesters', '50% стоимости обучения, до двух семестров'),
        'eligibility': L('Admitted students who aspire to become Christian leaders, including children of pastors and missionaries; up to six a semester', 'Поступившие, которые хотят стать христианскими лидерами, в том числе дети пасторов и миссионеров; до шести человек за семестр'),
        'deadline': None, 'application': None, 'renewable': False,
        'note': L('Needs a GPA of 3.0 each semester and the university’s spiritual training. The scholarship page still says up to eight semesters; the 2027 guide says one year at most.',
                  'Нужны GPA 3,0 каждый семестр и духовная подготовка по программе вуза. На странице стипендий всё ещё написано «до восьми семестров», а в правилах 2027 года — не больше одного года.'),
        'source': HG, 'verified': D, 'internationalEligible': True, 'firstYearEligible': True}) + ',\n      ' + j({
        'name': 'Korean-score entrance scholarship', 'amount': L('50% of tuition with TOPIK 4, 100% with TOPIK 6, first semester only', '50% обучения при TOPIK 4, 100% при TOPIK 6, только первый семестр'),
        'eligibility': L('A TOPIK result valid on the application deadline; F-4 visa holders are excluded', 'Результат TOPIK, действительный на день окончания приёма заявок; кроме владельцев визы F-4'),
        'deadline': None, 'application': None, 'renewable': False, 'note': None,
        'source': HG, 'verified': D, 'internationalEligible': True, 'firstYearEligible': True}) + ',\n      {\n        "name": "Scholarship for Academic Performance"')
    L('Korean-score entrance scholarship', 'Вступительная стипендия за корейский')
    L('KAIST 2027 international undergraduate guide', 'KAIST: международное руководство бакалавриата 2027')
    p = one(p, '"amount": "Continued tuition support based on GPA and English score"', '"amount": ' + j(L('50% of tuition with a GPA of 3.50–4.29, 100% with 4.30–4.50', '50% обучения при GPA 3,50–4,29, 100% при 4,30–4,50')))
    p = one(p, '"eligibility": "From the second semester onwards",\n        "deadline": null,\n        "application": null,\n        "renewable": true,\n        "note": null', '"eligibility": ' + j(L('From the second semester, with at least 15 credits and TOPIK 4, IELTS 6.0, TOEFL iBT 85 or New TEPS 430', 'Со второго семестра, минимум 15 кредитов и TOPIK 4, IELTS 6.0, TOEFL iBT 85 или New TEPS 430')) +
            ',\n        "deadline": null,\n        "application": null,\n        "renewable": true,\n        "note": null,\n        "source": "%s",\n        "verified": "%s"' % (HG, D))
    p = p.replace('"verified": "2026-12-27"', '"verified": "%s"' % D)
    p = one(p, "    { label: 'Undergraduate admission overview',", "    { label: %s, url: '%s' },\n    { label: 'Undergraduate admission overview'," % (j(L('Handong 2027 admission guide for international students (PDF)', 'Handong: правила приёма иностранных студентов 2027 года (PDF)')), HG))
    p = one(p, "unconfirmed: ['English scores', \"which countries are eligible for Cornerstone\",'application fee']", "unconfirmed: ['the list of KOICA countries used for Cornerstone']")
    p = one(p, "'tuition per semester by area of study']", "'tuition per semester by area of study','2027 dates','application fee','documents and interview','recommended language scores']")
    return re.sub(r"lastVerified: '[^']+'", "lastVerified: '%s'" % D, p, count=1)

def evidence(uid, rows):
    """Attach the words of the official page that name the cycle; rows: (round name, basis, quote, source)."""
    def fn(p):
        for name, basis, quote, src in rows:
            i = p.index(name); m = re.compile(r"""["']?entryTerm["']?: ["'](\w+)["']""").search(p, i)
            k = re.compile(r"""["']?status["']?: ["']confirmed["'],""").search(p, i)
            assert k and k.start() - i < 1500 and p.find('cycleEvidence', i, k.end() + 400) < 0, (uid, name)
            y = re.compile(r"""["']?entryYear["']?: ["'](\d+)["']""").search(p, i)
            v = re.compile(r"""(["']?verified["']?: )(["'])\d{4}-\d\d-\d\d["']""").search(p, k.end())
            p = p[:v.start()] + v.group(1) + v.group(2) + D + v.group(2) + ', ' + ('"cycleEvidence": ' if v.group(1)[0] == '"' else 'cycleEvidence: ') + j(
                {'basis': basis, 'entryTerm': m.group(1), 'entryYear': y.group(1), 'source': src, 'verified': D, 'quote': quote}) + p[v.end():]
        return p
    return fn

def rec_json(uid, fn):
    p = ROOT + '/' + KR; s = io.open(p, encoding='utf-8').read()
    i = s.index('"id": "%s"' % uid); e = s.find('\n  "id": "', i); e = len(s) if e < 0 else e
    io.open(p, 'w', encoding='utf-8').write(s[:i] + fn(s[i:e]) + s[e:])

def main():
    rec('kaist', kaist); rec('unist', unist); rec('handong-global-university', handong)
    rec('unist', evidence('unist', [('Fall 2027 undergraduate admission — online application', 'page-context', 'Fall 2027 Undergraduate Admission Guidelines for International Applicants', UG)]))
    rec('handong-global-university', evidence('handong', [('Fall 2027 — application submission', 'page-context', '2nd Round (Fall 2027 entry)', HG), ('Spring 2027 — application submission', 'page-context', '1st Round (Spring 2027 entry)', HG)]))
    cn = 'https://sea.jnu.ac.kr/bbs/oceaneng/173/853805/download.do'
    rec('chonnam-national-university', evidence('chonnam', [('Fall 2027 — round 1 (online application)', 'explicit-date', 'Round1 2027. Apr. 1.(Thu) ~ Apr. 16.(Fri) 18:00 Fall', cn), ('Fall 2027 — round 2 (online application)', 'explicit-date', 'Round2 2027. Apr. 26.(Mon) ~ May. 14.(Fri) 18:00', cn)]))
    sk = 'https://www.sunykorea.ac.kr/adm/html/sub02/02030101.html'
    rec_json('suny-korea', evidence('suny', [(t + ' 2027 — ' + n, 'page-context', t + ' 2027 Application Timeline', sk) for t, n in (('Spring', 'second priority deadline'), ('Spring', 'final deadline'), ('Fall', 'first priority deadline'), ('Fall', 'second priority deadline'), ('Fall', 'final deadline'))]))
    # The older overlay repeated the 2023 guide; the record itself now holds the 2027 one.
    p = ROOT + '/data/admission-profiles.js'; s = io.open(p, encoding='utf-8').read()
    i = s.index("  P['kaist'] = {"); a = s.index('    english: {', i); b = s.index('    stats: {', a)
    s = s[:a] + s[b:]
    i = s.index("  patch('kaist', {"); e = s.index("  patch('yonsei-university'", i)
    s = s[:i] + s[e:]
    s = one(s, "source: { label: 'KAIST international undergraduate admission', url: 'https://admission.kaist.ac.kr/intl-undergraduate' },", "source: { label: 'KAIST 2027 international undergraduate guide', url: '%s' }," % KG)
    io.open(p, 'w', encoding='utf-8').write(s)
    edit('data/match.js', [("note: 'Two semesters at the Fall 2025 rates, by area of study'", 'note: ' + j(L('Two semesters by area of study from the second year (2027 guide); the first year is ₩7,866,000. Calculated by UniAtlas', 'Два семестра по направлениям со второго курса (правила 2027 года); первый курс — ₩7,866,000. Посчитано UniAtlas')))])
    flush()

if __name__ == '__main__':
    main()

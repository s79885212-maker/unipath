# -*- coding: utf-8 -*-
# China readings for tools/europe_expansion.py (executed inside it), December 2026.
#
# Each profile describes the university's international bachelor admission route
# (mostly Chinese-taught) as printed in its own guide for the autumn 2027 intake,
# read on 15 December 2026. Where only the 2026 guide was reachable, its dates and
# fees stay previous-cycle. Tuition is shown as published, per year, in CNY; a
# range covers the published fee bands, never an average. Pages behind a CAPTCHA
# or that refused the connection were not bypassed: the item is listed in gaps.

D = '2026-12-15'
BJ = 'Beijing time'
RU_MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']


def bjt(iso, time):
    """Registers the Russian form of a date shown with a Beijing-time clock time."""
    y, m, d = iso.split('-')
    t = T('%s, %s %s' % (shown(iso), time, BJ), '%d %s %s, %s по пекинскому времени' % (int(d), RU_MON[int(m) - 1], y, time))
    if t not in SHOWN_CN:
        SHOWN_CN.append(t)


def CB(name, kind, iso, src, quote, time=None, basis='explicit-date', applies=FY, note=None):
    """A confirmed autumn-2027 date; a published Beijing-time clock time is kept with it."""
    if time:
        bjt(iso, time)
    return C(D, name, kind, iso, src, quote, basis, applies, None, None, time, BJ if time else None, note)


def ccost(status, source, headline, note, text=None, items=(), year='2027–2028'):
    c = cost(year if status in ('confirmed', 'conflict') else ('2026–2027' if status == 'previous-cycle' else None),
             status, source, D, headline, note, currency='CNY')
    c['items'] = [dict(label=a, amount=b, group='tuition') for a, b in items]
    if text:
        c['breakdown'] = {'tuition': None, 'tuitionText': text, 'period': 'year'}
    return c


def hsk(requirement, note=None):
    return {'name': T('Chinese — HSK', 'Китайский — HSK'), 'requirement': requirement, 'note': note}


def cn(uid, name, short, city, region, programme, fields, links, **k):
    k.setdefault('language', 'Chinese')
    k.setdefault('entry', E27)
    k.setdefault('description', programme)
    uni('cn', uid, name, short, city, region, 'public', PUBLIC, programme, fields, links, day=D, **k)
    x = PLAN['cn'][-1]
    # A reviewed route needs secure (https) sources; a guide served only over http stays in the record and notes.
    x['route']['sources'] = [r for r in x['route']['sources'] if r['url'].startswith('https://')]
    if not x['route']['sources']:
        x['route'] = None
        return
    # The route is the Chinese-taught one: English minima belong to the English-taught programmes only.
    if x['route']['language'] == 'zh':
        x['route']['english']['ielts'] = None


E27 = {'label': T('Autumn 2027 intake — the university’s 2027 guide', 'Набор осени 2027 — руководство университета 2027 года'), 'entryYears': [2027], 'intakes': ['fall-2027'], 'status': 'confirmed'}
E26 = {'label': T('2026 guide — the 2027 rules are not published yet', 'Руководство 2026 года — правила 2027 года ещё не опубликованы'), 'entryYears': [2026], 'status': 'previous-cycle'}
PUBLIC = T('Public research university', 'Государственный исследовательский университет')
OPEN = T('Applications open', 'Начало приёма заявок')
R1 = T('Round 1 — application deadline', 'Раунд 1 — срок подачи заявки')
R2 = T('Round 2 — application deadline', 'Раунд 2 — срок подачи заявки')
R3 = T('Round 3 — application deadline', 'Раунд 3 — срок подачи заявки')
B1 = T('Batch 1 — application deadline', 'Первая волна — срок подачи заявки')
B2 = T('Batch 2 — application deadline', 'Вторая волна — срок подачи заявки')
APP = T('Application deadline', 'Срок подачи')
SELF = T('Self-funded applicants', 'Абитуриенты, обучающиеся за свой счёт')
SCH_APPL = T('Applicants for a university or government scholarship', 'Кандидаты на стипендию университета или правительства')
SCH_DL = T('Scholarship application deadline', 'Срок подачи на стипендию')
CSCA_DOC = T('CSCA score report (China Scholastic Competency Assessment — the national entrance test for international bachelor applicants run by the China Scholarship Council); the subjects depend on the major.',
             'Результаты CSCA (China Scholastic Competency Assessment — национальный вступительный тест для иностранных абитуриентов бакалавриата, его проводит China Scholarship Council); предметы зависят от специальности.')
HS_DOC = T('Secondary-school diploma (or a certificate of expected graduation) and full secondary-school transcripts.', 'Аттестат о среднем образовании (или справка об ожидаемом выпуске) и полные оценки за старшую школу.')
PASS = lambda d_en, d_ru: T('Passport valid until at least ' + d_en + '.', 'Паспорт, действительный как минимум до ' + d_ru + '.')
MED = T('Foreigner Physical Examination Form (results no older than six months).', 'Форма медосмотра для иностранцев (Foreigner Physical Examination Form), результаты не старше шести месяцев.')
POLICE = T('Certificate of no criminal record.', 'Справка об отсутствии судимости.')
GUARD = T('Applicants under 18 on 1 September 2027: guardian documents for a guardian living in China.', 'Абитуриентам младше 18 лет на 1 сентября 2027: документы опекуна, живущего в Китае.')
CSCA_ACAD = T('CSCA is compulsory for this route; SAT/ACT are not part of it.', 'CSCA обязателен для этого маршрута; SAT/ACT в него не входят.')
NO_LIVING = T('Housing, insurance and living costs are separate unless listed; no scholarship is deducted.', 'Жильё, страховка и расходы на жизнь — отдельно, если не указаны; стипендии не вычитаются.')
EN_ONLY = lambda en, ru: T('This route is taught in Chinese. ' + en, 'Этот маршрут — на китайском языке. ' + ru)
NO_EN = T('This route is taught in Chinese; no English test is required for it.', 'Этот маршрут — на китайском языке; английский экзамен для него не требуется.')
CSC = T('Chinese Government Scholarship (CSC)', 'Стипендия правительства Китая (CSC)')

# ---------------------------------------------------------------- Tsinghua University
th = 'https://international.join-tsinghua.edu.cn/'
th_el = 'https://international.join-tsinghua.edu.cn/Admission1/Eligibility.htm'
th_sc = 'https://international.join-tsinghua.edu.cn/Admission1/Schedule.htm'
th_fee = 'https://international.join-tsinghua.edu.cn/Admission1/Fees.htm'
th_zj = 'https://international.join-tsinghua.edu.cn/info/1082/1185.htm'
cn('tsinghua-university', 'Tsinghua University', 'Tsinghua', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('International undergraduate admission for autumn 2027: Chinese-English taught programmes across Tsinghua’s schools and colleges, and English-taught programmes (Zijing College, the Zhishan PES programme and the Tsinghua–CUHK economics dual degree).',
     'Приём иностранцев в бакалавриат на осень 2027: программы на китайском и английском во всех школах и колледжах Tsinghua и программы на английском (Zijing College, программа PES колледжа Zhishan и двойной диплом по экономике Tsinghua–CUHK).'),
   ['engineering', 'computer-science', 'mathematics', 'economics', 'business', 'law', 'social-sciences', 'arts', 'medicine'],
   {'website': 'https://www.tsinghua.edu.cn/', 'admissions': th, 'international': th, 'portal': 'http://apply.join-tsinghua.edu.cn/international', 'programs': th, 'cost': th_fee},
   language='Chinese and English', english_fields=['engineering', 'social-sciences', 'economics'],
   english={'requirement': 'unknown',
            'note': T('TOEFL or IELTS proof is required for English-taught programmes and English proof is also asked of Chinese-English programme applicants; the eligibility page sets no minimum score.',
                      'Для программ на английском нужен TOEFL или IELTS, подтверждение английского просят и у кандидатов на программы на китайском и английском; минимальный балл на странице требований не указан.')},
   local=[hsk(T('Chinese-English taught programmes: HSK level 5 with more than 60 points in each of listening, reading and writing.', 'Программы на китайском и английском: HSK 5 с баллом выше 60 по аудированию, чтению и письму.'))],
   academic={'sat': 'required-alternatives',
             'note': T('Academic evidence may be the CSCA or another recognised result such as SAT, ACT, A-Level, AP or IB; documents are screened, then shortlisted applicants take a comprehensive assessment. Arts and architecture applicants submit a portfolio.',
                       'Академическим подтверждением может быть CSCA или другой признанный результат — SAT, ACT, A-Level, AP или IB; после проверки документов отобранные кандидаты проходят комплексную оценку. Для искусства и архитектуры нужно портфолио.'),
             'quals': T('Full-time secondary education completed in person; applicants must be at least 18 on 1 September 2027 (younger applicants submit a guardian statement).', 'Очное полное среднее образование; на 1 сентября 2027 абитуриенту должно быть не меньше 18 лет (младшие подают заявление опекуна).')},
   documents=[HS_DOC, T('CSCA or other standardised test results.', 'Результаты CSCA или других стандартизированных тестов.'), T('HSK and/or TOEFL/IELTS certificates.', 'Сертификаты HSK и/или TOEFL/IELTS.'), T('Portfolio for arts and architecture.', 'Портфолио для искусства и архитектуры.')],
   platforms=[T('Tsinghua online application system', 'Онлайн-система подачи Tsinghua')],
   fee={'amount': 800, 'note': T('Application fee in RMB, non-refundable.', 'Сбор за заявку в юанях, не возвращается.'), 'source': th_fee, 'verified': D},
   costs=ccost('confirmed', th_fee,
               T('Tuition per year: CN¥26,000–40,000 for Chinese-English programmes (clinical medicine CN¥40,000, then CN¥60,000 and CN¥70,000 in later stages); CN¥100,000 for the English-taught programmes. Insurance CN¥800 a year.',
                 'Обучение в год: CN¥26 000–40 000 на программах на китайском и английском (клиническая медицина CN¥40 000, затем CN¥60 000 и CN¥70 000 на поздних этапах); CN¥100 000 на программах на английском. Страховка CN¥800 в год.'),
               T('The fee table sits in the 2027 admission section but does not print a year; the 2027 Zijing College guide confirms CN¥100,000 a year. Housing is booked separately. ' + NO_LIVING['en'],
                 'Таблица стоимости находится в разделе приёма 2027, но год в ней не указан; руководство Zijing College 2027 подтверждает CN¥100 000 в год. Жильё бронируется отдельно. ' + NO_LIVING['ru']),
               T('CN¥26,000–100,000 a year, by programme', 'CN¥26 000–100 000 в год в зависимости от программы'),
               [(T('Science and engineering colleges', 'Естественно-научные и инженерные колледжи'), 30000), (T('Economics, finance and management; law; Xinya, Rixin and Zhishan colleges', 'Экономика, финансы и менеджмент; право; колледжи Xinya, Rixin и Zhishan'), 26000),
                (T('Arts programmes', 'Художественные программы'), 40000), (T('English-taught programmes', 'Программы на английском'), 100000)], year=None),
   annual={'min': 26000, 'max': 100000, 'note': T('Published yearly tuition bands; clinical medicine rises to CN¥70,000 in its clinical stage', 'Опубликованные годовые ставки; клиническая медицина дорожает до CN¥70 000 на клиническом этапе')},
   deadlines=[CB(R1, 'round-1', '2026-11-20', th_sc, '8:00 AM September 30, 2026—5:00 PM November 20, 2026', '17:00', note=T('Results in January 2027.', 'Результаты — в январе 2027.')),
              CB(R2, 'round-2', '2027-02-28', th_sc, '8:00 AM November 21, 2026—5:00 PM February 28, 2027', '17:00', note=T('Results in early May 2027.', 'Результаты — в начале мая 2027.'))],
   funding=T('About 45% of the 2026 freshmen received the Tsinghua International Undergraduate Freshmen Scholarship (first year). The Chinese Government Scholarship (Type A) is applied for through the Chinese embassy.',
             'Около 45% первокурсников 2026 года получили Tsinghua International Undergraduate Freshmen Scholarship (на первый год). Стипендию правительства Китая (Type A) подают через посольство Китая.'),
   sources=[(T('Eligibility', 'Кто может подать'), th_el), (T('Schedule', 'График'), th_sc), (T('Fees', 'Сборы'), th_fee), (T('Zijing College 2027 guide', 'Руководство Zijing College 2027'), th_zj)],
   gaps=[T('Minimum TOEFL/IELTS scores; the full list of majors per college; whether the fee table applies unchanged to 2027–28 outside the English-taught programmes.', 'Минимальные баллы TOEFL/IELTS; полный список специальностей по колледжам; действует ли таблица стоимости без изменений в 2027–28 вне программ на английском.')])

# ---------------------------------------------------------------- Peking University
pk = 'https://www.isd.pku.edu.cn/cn/detail.php?id=891'
pk_req = 'https://www.isd.pku.edu.cn/cn/detail.php?id=893'
pk_ex = 'https://www.isd.pku.edu.cn/cn/detail.php?id=887'
cn('peking-university', 'Peking University', 'PKU', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('Chinese-taught bachelor’s degrees for international students, autumn 2027: admission without a written exam (on CSCA or international scores) or through the university’s own entrance exam. Four to six years.',
     'Бакалавриат на китайском для иностранцев, осень 2027: поступление без письменного экзамена (по CSCA или международным результатам) или через собственный вступительный экзамен университета. От четырёх до шести лет.'),
   ['humanities', 'social-sciences', 'engineering', 'medicine'],
   {'website': 'https://www.pku.edu.cn/', 'admissions': pk, 'international': 'https://www.isd.pku.edu.cn/', 'portal': pk, 'programs': pk, 'cost': pk},
   english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('HSK level 6 with at least 210 points for every applicant.', 'HSK 6 не ниже 210 баллов для всех абитуриентов.'))],
   academic={'sat': 'required-alternatives',
             'note': T('Without the written exam, PKU selects on CSCA scores (Chinese-language papers) or on international results: SAT 1400+ with three AP exams at 4+, IB 36+ (three HL subjects), A-Levels ABB, or ACT 30+ with writing. The entrance-exam route adds written tests in Chinese, English and mathematics in late March 2027 and an interview in mid-April.',
                       'Без письменного экзамена PKU отбирает по CSCA (на китайском) или по международным результатам: SAT от 1400 и три экзамена AP на 4+, IB от 36 (три предмета HL), A-Level ABB или ACT от 30 с эссе. Маршрут со вступительным экзаменом добавляет письменные тесты по китайскому, английскому и математике в конце марта 2027 и собеседование в середине апреля.'),
             'quals': T('Secondary-school graduate aged 18–25 (born between 1 September 2002 and 1 September 2009).', 'Выпускник школы в возрасте 18–25 лет (родился между 1 сентября 2002 и 1 сентября 2009).')},
   documents=[HS_DOC, T('CSCA or international test scores.', 'Результаты CSCA или международных тестов.'), T('Two recommendation letters, a personal statement, a self-introduction video and a signed pledge.', 'Два рекомендательных письма, мотивационное письмо, видеопрезентация и подписанное обязательство.'), PASS('31 March 2028', '31 марта 2028')],
   platforms=[T('PKU international student application system', 'Система подачи PKU для иностранцев')],
   fee={'amount': 800, 'note': T('Application fee in RMB.', 'Сбор за заявку в юанях.'), 'source': pk, 'verified': D},
   costs=ccost('not-published', pk, T('Tuition for 2027 is to be announced after approval.', 'Стоимость обучения на 2027 год объявят после утверждения.'),
               T('The 2027 guide says the fee will be announced separately once approved (“待批复后另行通知”).', 'Руководство 2027 говорит, что стоимость сообщат отдельно после утверждения («待批复后另行通知»).')),
   deadlines=[CB(T('Batch 1 — application deadline (both routes)', 'Первая волна — срок подачи заявки (оба маршрута)'), 'round-1', '2027-02-19', pk,
                 '第一批次：自2026年12月18日（星期五）12:00至2027年2月19日（星期五）23:59（文中均为北京时间）', '23:59',
                 note=T('Opens 18 December 2026 at 12:00 Beijing time; interviews in mid-March 2027.', 'Открывается 18 декабря 2026 в 12:00 по пекинскому времени; собеседования — в середине марта 2027.')),
              CB(T('Batch 2 — application deadline (no-written-exam route)', 'Вторая волна — срок подачи заявки (маршрут без письменного экзамена)'), 'round-2', '2027-07-09', pk,
                 '第二批次：自2027年6月11日（星期五）12:00至2027年7月9日（星期五）23:59。', '23:59', note=T('Opens 11 June 2027; interviews in mid-July 2027.', 'Открывается 11 июня 2027; собеседования — в середине июля 2027.'))],
   funding=T('The Chinese Government Scholarship requires a CSCA score. Admitted students are considered automatically for the PKU freshman scholarship and the Beijing Government scholarship.',
             'Для стипендии правительства Китая нужен результат CSCA. Зачисленных автоматически рассматривают на стипендию первокурсника PKU и стипендию правительства Пекина.'),
   sources=[(T('2027 guide — admission without written exam', 'Руководство 2027 — приём без письменного экзамена'), pk), (T('2027 score requirements', 'Требования к баллам 2027'), pk_req), (T('2027 guide — entrance-exam route', 'Руководство 2027 — маршрут со вступительным экзаменом'), pk_ex)],
   gaps=[T('2027–28 tuition (not yet approved); the list of majors open to international students.', 'Стоимость обучения 2027–28 (ещё не утверждена); список специальностей для иностранцев.')])

# ---------------------------------------------------------------- Fudan University
fd = 'https://iso.fudan.edu.cn/2c/99/c51269a797849/page.htm'
fd_pdf = 'https://iso.fudan.edu.cn/_upload/article/files/55/2b/b61f12f94f4fab42344eeb677d76/670585e6-d006-4e82-8ac8-c7052ac92a70.pdf'
fd_cat = 'https://iso.fudan.edu.cn/2b/cb/c51269a797643/page.htm'
fd_cat_pdf = 'https://iso.fudan.edu.cn/_upload/article/files/5d/a1/df540f4e4a349f162e96aa8bf3e8/050090ab-7d76-45ab-bde6-91ac7906323c.pdf'
cn('fudan-university', 'Fudan University', 'Fudan', T('Shanghai', 'Шанхай'), T('Shanghai', 'Шанхай'),
   T('Chinese-taught bachelor’s degrees for international students, autumn 2027: 70 majors in humanities, social sciences, economics, law, sciences, computing, engineering and medicine.',
     'Бакалавриат на китайском для иностранцев, осень 2027: 70 специальностей — гуманитарные и общественные науки, экономика, право, естественные науки, информатика, инженерия и медицина.'),
   ['humanities', 'social-sciences', 'economics', 'law', 'psychology', 'mathematics', 'computer-science', 'engineering', 'medicine'],
   {'website': 'https://www.fudan.edu.cn/', 'admissions': fd, 'international': 'https://iso.fudan.edu.cn/', 'portal': 'https://istudent.fudan.edu.cn/apply', 'programs': fd_cat, 'cost': fd_cat},
   founded=1905, english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('HSK level 5 with at least 210 points or HSK level 6 with at least 180 points (holders of the Malaysian UEC are exempt).', 'HSK 5 не ниже 210 баллов или HSK 6 не ниже 180 (обладатели малайзийского UEC освобождены).'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is compulsory (Chinese-language papers; subjects per major). One major per application; shortlisted applicants are interviewed on overall ability and Chinese.',
                                               'CSCA обязателен (на китайском; предметы по специальности). В заявке одна специальность; отобранных кандидатов собеседуют по общей подготовке и китайскому.'),
             'quals': T('Secondary-school diploma or expected graduation.', 'Аттестат о среднем образовании или ожидаемый выпуск.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK certificate.', 'Сертификат HSK.'), PASS('1 March 2028', '1 марта 2028'), POLICE, T('Proof of finances or a financial guarantee.', 'Подтверждение финансов или финансовая гарантия.'), GUARD],
   platforms=['istudent.fudan.edu.cn'],
   fee={'amount': 800, 'note': T('Application fee in RMB, non-refundable.', 'Сбор за заявку в юанях, не возвращается.'), 'source': fd_pdf, 'verified': D},
   costs=ccost('confirmed', fd_cat_pdf,
               T('2027 catalogue: CN¥23,000 a year (humanities, social sciences, economics, law, languages), CN¥26,000 (psychology, sciences, computing, engineering), CN¥42,000 (medicine, pharmacy, nursing, public health).',
                 'Каталог 2027: CN¥23 000 в год (гуманитарные и общественные науки, экономика, право, языки), CN¥26 000 (психология, естественные науки, информатика, инженерия), CN¥42 000 (медицина, фармация, сестринское дело, общественное здоровье).'),
               T('The catalogue gives the fees for reference; the amount at enrolment is final. ' + NO_LIVING['en'], 'Каталог приводит стоимость для справки; окончательная сумма — при зачислении. ' + NO_LIVING['ru']),
               T('CN¥23,000–42,000 a year, by major', 'CN¥23 000–42 000 в год в зависимости от специальности'),
               [(T('Humanities, social sciences, economics, law', 'Гуманитарные и общественные науки, экономика, право'), 23000), (T('Sciences, computing, engineering', 'Естественные науки, информатика, инженерия'), 26000), (T('Medicine', 'Медицина'), 42000)]),
   annual={'min': 23000, 'max': 42000},
   deadlines=[CB(T('Phase 1 — application deadline (all majors)', 'Этап 1 — срок подачи заявки (все специальности)'), 'round-1', '2027-02-26', fd_pdf, '第一阶段：2026 年 12 月 1 日 – 2027 年2 月 26 日',
                 note=T('Opens 1 December 2026; results from late April 2027.', 'Открывается 1 декабря 2026; результаты — с конца апреля 2027.')),
              CB(T('Phase 2 — application deadline (some majors)', 'Этап 2 — срок подачи заявки (часть специальностей)'), 'round-2', '2027-04-15', fd_pdf, '第二阶段：2027 年 4 月1 日 – 2027 年 4 月 15 日',
                 note=T('Results from late June 2027.', 'Результаты — с конца июня 2027.'))],
   funding=T('Shanghai Government Scholarship (A: tuition, housing, insurance and CN¥2,500 a month; B: tuition and insurance) and the Fudan International Freshman Scholarship (first-year tuition waiver) are considered automatically; the Chinese Government Scholarship goes through the embassy.',
             'Стипендия правительства Шанхая (A: обучение, жильё, страховка и CN¥2 500 в месяц; B: обучение и страховка) и Fudan International Freshman Scholarship (освобождение от оплаты первого года) рассматриваются автоматически; стипендия правительства Китая — через посольство.'),
   sources=[(T('2027 Chinese-taught bachelor guide (PDF, pages 2–6)', 'Руководство 2027 по бакалавриату на китайском (PDF, с. 2–6)'), fd), (T('2027 catalogue of majors and fees (PDF, pages 1–4)', 'Каталог специальностей и стоимости 2027 (PDF, с. 1–4)'), fd_cat)],
   gaps=[T('English-taught bachelor routes were not reviewed.', 'Программы бакалавриата на английском не проверялись.')])

# ---------------------------------------------------------------- Shanghai Jiao Tong University
sj = 'https://en.sjtu.edu.cn/study-sjtu/prospective/degree-programs/387'
cn('shanghai-jiao-tong-university', 'Shanghai Jiao Tong University', 'SJTU', T('Shanghai', 'Шанхай'), T('Shanghai', 'Шанхай'),
   T('Chinese-taught bachelor’s programmes for international students, autumn 2027, at the main university (medicine is admitted separately by the SJTU School of Medicine).',
     'Бакалавриат на китайском для иностранцев, осень 2027, в основном университете (на медицину принимает отдельно Медицинская школа SJTU).'),
   ['engineering', 'computer-science', 'business', 'economics'],
   {'website': 'https://www.sjtu.edu.cn/', 'admissions': sj, 'international': sj, 'portal': 'https://apply.sjtu.edu.cn/', 'programs': sj, 'cost': sj},
   founded=1896,
   english={'requirement': 'unknown', 'note': EN_ONLY('Applicants also submit English proof (TOEFL, IELTS, Duolingo or other); no minimum is stated.', 'Абитуриенты также подают подтверждение английского (TOEFL, IELTS, Duolingo и др.); минимум не указан.')},
   local=[hsk(T('HSK level 5 with at least 200 points or HSK level 6 with at least 180 points. Conditionally admitted applicants below this level may take SJTU’s one-year pre-university programme.', 'HSK 5 не ниже 200 баллов или HSK 6 не ниже 180. Условно зачисленные с более низким уровнем могут пройти годичную подготовительную программу SJTU.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required. Applicants who have not yet taken it may first apply with SAT, ACT, A-Level, IB, UEC or similar results for conditional pre-admission, and must then submit a CSCA score by 30 June 2027.',
                                               'Нужен CSCA. Кто ещё его не сдал, может сначала подать SAT, ACT, A-Level, IB, UEC и т. п. для условного предварительного зачисления, а затем представить результат CSCA до 30 июня 2027.'),
             'quals': T('Secondary-school graduation; prospective graduates submit a pre-graduation certificate.', 'Окончание школы; будущие выпускники подают справку об ожидаемом выпуске.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK certificate and English proof.', 'Сертификат HSK и подтверждение английского.')],
   platforms=['apply.sjtu.edu.cn'],
   fee={'amount': 800, 'note': T('Application fee in RMB.', 'Сбор за заявку в юанях.'), 'source': sj, 'verified': D},
   costs=ccost('confirmed', sj, T('2027 guide: tuition CN¥50,000 a year; insurance CN¥800 a year; housing CN¥6,600–14,000 per semester.', 'Руководство 2027: обучение CN¥50 000 в год; страховка CN¥800 в год; жильё CN¥6 600–14 000 за семестр.'),
               NO_LIVING, T('CN¥50,000 a year', 'CN¥50 000 в год'), [(T('Tuition', 'Обучение'), 50000)]),
   annual={'min': 50000, 'max': 50000},
   deadlines=[CB(R1, 'round-1', '2027-01-05', sj, 'Round 1: 00:00, November 18, 2026 – 23:59, January 5, 2027 (Beijing Time)', '23:59'),
              CB(R2, 'round-2', '2027-02-28', sj, 'Round 2: 00:00 , January 6, 2027 – 23:59, February 28, 2027 (Beijing Time)', '23:59'),
              CB(R3, 'round-3', '2027-03-31', sj, 'Round 3: 00:00, March 1, 2027 – 23:59, March 31, 2027 (Beijing Time)', '23:59',
                 note=T('Admission notices from July 2027; term starts in early September 2027.', 'Уведомления о зачислении — с июля 2027; учёба с начала сентября 2027.'))],
   funding=T('Shanghai Government / SJTU scholarship by application: first class covers tuition, insurance, CN¥1,100 a month for housing and CN¥2,500 a month for living; second class tuition, insurance and housing; third class insurance and housing.',
             'Стипендия правительства Шанхая / SJTU по заявке: первая категория — обучение, страховка, CN¥1 100 в месяц на жильё и CN¥2 500 в месяц на жизнь; вторая — обучение, страховка и жильё; третья — страховка и жильё.'),
   sources=[(T('2027 guide for Chinese-taught bachelor programmes', 'Руководство 2027 по бакалавриату на китайском'), sj)],
   gaps=[T('The list of majors (published as a separate PDF) was not read; English-taught bachelor routes were not reviewed.', 'Список специальностей (отдельный PDF) не прочитан; программы на английском не проверялись.')])

# ---------------------------------------------------------------- Zhejiang University
zj = 'https://iczu.zju.edu.cn/admissionsen/95565/list.htm'
zj_cat = 'https://iczu.zju.edu.cn/_upload/article/files/0f/d6/b10d4dee4017b5f2898acb548c3a/50c3b8da-7f16-4719-893d-0d4478864f63.pdf'
cn('zhejiang-university', 'Zhejiang University', 'ZJU', T('Hangzhou', 'Ханчжоу'), T('Zhejiang', 'Чжэцзян'),
   T('Bachelor’s degrees for international students, autumn 2027: Chinese-taught majors across 13 disciplines (four to six years) on the Zijingang and other Hangzhou campuses; some majors are taught in English.',
     'Бакалавриат для иностранцев, осень 2027: специальности на китайском в 13 областях (от четырёх до шести лет) в кампусе Zijingang и других кампусах Ханчжоу; часть специальностей — на английском.'),
   ['humanities', 'economics', 'business', 'computer-science', 'engineering', 'arts'],
   {'website': 'https://www.zju.edu.cn/', 'admissions': zj, 'international': zj, 'portal': 'https://intlstudent.zju.edu.cn/', 'programs': zj_cat, 'cost': zj_cat},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('Chinese-taught majors need HSK; English-taught majors need TOEFL or IELTS from non-native speakers (minimum not read).', 'Для специальностей на китайском нужен HSK; для специальностей на английском — TOEFL или IELTS для неносителей (минимум не прочитан).')},
   local=[hsk(T('Chinese-taught majors: most ask for HSK level 5 with at least 180 points; some ask for a higher HSK 5 score or HSK 6 (up to 220 points). Exempt after Chinese-medium secondary school.', 'Специальности на китайском: большинство требуют HSK 5 не ниже 180 баллов; некоторые — более высокий балл HSK 5 или HSK 6 (до 220 баллов). Освобождение после школы с обучением на китайском.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is mandatory (Chinese-taught applicants sit it in Chinese). Selection includes a video interview; a pre-admitted applicant secures the place by paying the first year’s tuition, which is non-refundable.',
                                               'CSCA обязателен (кандидаты на китайские программы сдают его на китайском). Отбор включает видеособеседование; предварительно зачисленный закрепляет место оплатой первого года обучения, которая не возвращается.'),
             'quals': T('Secondary-school graduate, aged 18–25 in principle.', 'Выпускник школы, как правило 18–25 лет.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK or English certificate; international test results if any.', 'HSK или сертификат английского; международные тесты, если есть.'), T('Personal statement (about 800 words) and two recommendation letters from secondary-school teachers.', 'Мотивационное письмо (около 800 слов) и два рекомендательных письма от школьных учителей.'), PASS('1 March 2028', '1 марта 2028'), GUARD],
   platforms=['intlstudent.zju.edu.cn'],
   fee={'amount': 800, 'note': T('Application fee in RMB, non-refundable.', 'Сбор за заявку в юанях, не возвращается.'), 'source': zj, 'verified': D},
   costs=ccost('confirmed', zj_cat, T('2027 catalogue of Chinese-taught majors: CN¥19,800, CN¥24,800 or CN¥29,800 a year by major (for example Computer Science CN¥24,800).', 'Каталог специальностей на китайском 2027: CN¥19 800, CN¥24 800 или CN¥29 800 в год в зависимости от специальности (например, Computer Science — CN¥24 800).'),
               NO_LIVING, T('CN¥19,800–29,800 a year, by major', 'CN¥19 800–29 800 в год в зависимости от специальности'),
               [(T('Humanities and languages', 'Гуманитарные науки и языки'), 19800), (T('Most majors, including economics, computing and engineering', 'Большинство специальностей, включая экономику, информатику и инженерию'), 24800), (T('Some arts and five-year majors', 'Некоторые художественные и пятилетние специальности'), 29800)]),
   annual={'min': 19800, 'max': 29800, 'note': T('Chinese-taught majors only', 'Только специальности на китайском')},
   deadlines=[CB(APP, 'regular', '2027-02-28', zj, 'Applications are open from the date of publication until February 28, 2027.', note=T('Some majors accept applications until 31 May 2027 (see the catalogue).', 'Некоторые специальности принимают заявки до 31 мая 2027 (см. каталог).'))],
   funding=T('Chinese Government Scholarship Type A (Chinese-taught only), Zhejiang Government Scholarship (Chinese-taught) and several scholarships for English-taught programmes.', 'Стипендия правительства Китая Type A (только программы на китайском), стипендия правительства Чжэцзяна (программы на китайском) и несколько стипендий для программ на английском.'),
   sources=[(T('Application guide, undergraduate 2027', 'Руководство по поступлению в бакалавриат 2027'), zj), (T('2027 catalogue of Chinese-taught majors (PDF)', 'Каталог специальностей на китайском 2027 (PDF)'), zj_cat)],
   gaps=[T('English-taught majors, their fees and English minimum scores were not read.', 'Специальности на английском, их стоимость и минимальные баллы английского не прочитаны.')])

# ---------------------------------------------------------------- Nanjing University
nj = 'https://hwxy.nju.edu.cn/lxnd/zsxx/bkxm/sbzn/index.html'
cn('nanjing-university', 'Nanjing University', 'NJU', T('Nanjing', 'Нанкин'), T('Jiangsu', 'Цзянсу'),
   T('Chinese-taught four-year bachelor’s degrees for international students, autumn 2027, on the Gulou and Xianlin campuses.', 'Четырёхлетний бакалавриат на китайском для иностранцев, осень 2027, в кампусах Gulou и Xianlin.'),
   ['humanities', 'mathematics', 'computer-science', 'business', 'education'],
   {'website': 'https://www.nju.edu.cn/', 'admissions': nj, 'international': 'https://hwxy.nju.edu.cn/', 'portal': 'https://istudy.nju.edu.cn/', 'programs': nj, 'cost': nj},
   english={'requirement': 'unknown', 'note': EN_ONLY('The English major additionally asks for IELTS 5.5 or TOEFL 70.', 'Для специальности «английский язык» дополнительно нужны IELTS 5.5 или TOEFL 70.')},
   local=[hsk(T('HSK level 5 with at least 180 points and at least 60 in each section (Chinese Language major: HSK 4, 180). The Malaysian UEC replaces HSK.', 'HSK 5 не ниже 180 баллов и не ниже 60 в каждой части (специальность «китайский язык»: HSK 4, 180). Малайзийский UEC заменяет HSK.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is mandatory; scores must reach NJU by 15 May. SAT, ACT, IB, A-Level or AP results (no older than two years) may be added. Mathematics, computer science, overseas education, foreign languages and business add a written test or interview.',
                                               'CSCA обязателен; результаты должны поступить в NJU до 15 мая. Можно добавить SAT, ACT, IB, A-Level или AP (не старше двух лет). Математика, информатика, международное образование, иностранные языки и бизнес добавляют письменный тест или собеседование.'),
             'quals': T('Three-year full-time secondary education; aged 18–30 (applicants under 18 in 2027 are not accepted).', 'Три года очной старшей школы; возраст 18–30 лет (кандидатов младше 18 лет в 2027 году не принимают).')},
   documents=[HS_DOC, CSCA_DOC, T('HSK certificate.', 'Сертификат HSK.'), T('One or two recommendation letters from secondary-school teachers and a study plan.', 'Одно-два рекомендательных письма от школьных учителей и учебный план.'), PASS('1 March 2028', '1 марта 2028'), T('Portfolio for architecture.', 'Портфолио для архитектуры.')],
   platforms=['istudy.nju.edu.cn'],
   fee={'amount': 500, 'note': T('Application fee in RMB, paid after the initial review; non-refundable.', 'Сбор за заявку в юанях, оплачивается после первичной проверки; не возвращается.'), 'source': nj, 'verified': D},
   costs=ccost('confirmed', nj, T('Tuition CN¥21,000 a year for humanities and CN¥24,000 a year for science and business; insurance CN¥400 per semester.', 'Обучение CN¥21 000 в год на гуманитарных и CN¥24 000 в год на естественно-научных и бизнес-специальностях; страховка CN¥400 за семестр.'),
               T('The guide is written for the autumn 2027 intake. ' + NO_LIVING['en'], 'Руководство написано для набора осени 2027. ' + NO_LIVING['ru']), T('CN¥21,000–24,000 a year, by major', 'CN¥21 000–24 000 в год в зависимости от специальности'),
               [(T('Humanities', 'Гуманитарные науки'), 21000), (T('Science and business', 'Естественные науки и бизнес'), 24000)]),
   annual={'min': 21000, 'max': 24000},
   deadlines=[CB(APP, 'regular', '2027-05-15', nj, '3月1日至5月15日 … 至2027年9月1日未满18周岁的申请人 … （不接收2027年不满足18周岁的申请）', basis='page-context',
                 note=T('Applications 1 March – 15 May; the window has no printed year but the guide is for the autumn 2027 intake. CSCA scores are also due by 15 May.', 'Заявки с 1 марта по 15 мая; год у окна не напечатан, но руководство — для набора осени 2027. Результаты CSCA тоже нужны до 15 мая.'))],
   funding=T('Chinese Government Scholarship, Nanjing Municipal Government Scholarship, International Chinese Language Teachers Scholarship and CI New Sinology.', 'Стипендия правительства Китая, стипендия правительства Нанкина, International Chinese Language Teachers Scholarship и CI New Sinology.'),
   sources=[(T('Application guide for international bachelor applicants', 'Руководство для иностранных абитуриентов бакалавриата'), nj)],
   gaps=[T('The full list of majors.', 'Полный список специальностей.')])

# ---------------------------------------------------------------- Renmin University of China
ru_ = 'http://iso.ruc.edu.cn/ENGLISH/Apply/Undergraduateprogram/index.htm'
ru_g = 'http://iso.ruc.edu.cn/docs/2026-11/3247e15003ed4afc9d0683c89686bfe3.pdf'
ru_m = 'http://iso.ruc.edu.cn/docs/2026-11/ca6db92a269b470bab017ef192a2fb06.pdf'
cn('renmin-university-of-china', 'Renmin University of China', 'RUC', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('Chinese-taught four-year bachelor’s degrees for international students, autumn 2027: 31 majors in economics, finance, law, politics, public administration, sociology, journalism, languages, philosophy and art (Zhongguancun, Tongzhou and Suzhou campuses).',
     'Четырёхлетний бакалавриат на китайском для иностранцев, осень 2027: 31 специальность — экономика, финансы, право, политология, госуправление, социология, журналистика, языки, философия и искусство (кампусы Чжунгуаньцунь, Тунчжоу и Сучжоу).'),
   ['economics', 'business', 'law', 'social-sciences', 'humanities', 'psychology', 'arts'],
   {'website': 'https://www.ruc.edu.cn/', 'admissions': ru_, 'international': 'http://iso.ruc.edu.cn/', 'portal': 'https://international.ruc.edu.cn/application', 'programs': ru_m, 'cost': ru_m},
   english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('HSK 6 with at least 180 points for humanities and social sciences; HSK 5 with at least 210 for science and engineering majors; HSK 4 with 180 for the Chinese Language major. The HSK report is sent to RUC directly by Chinese Testing International.', 'HSK 6 не ниже 180 баллов для гуманитарных и общественных наук; HSK 5 не ниже 210 для естественно-научных и инженерных специальностей; HSK 4 с 180 для специальности «китайский язык». Результат HSK отправляет в RUC напрямую Chinese Testing International.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA (taken in Chinese, valid two years) is required; applicants who pass the document review take a subject assessment in April–May 2027.', 'Нужен CSCA (на китайском, действует два года); прошедшие проверку документов сдают профильную оценку в апреле–мае 2027.'),
             'quals': T('Full-time secondary-school graduation, with the diploma expected before 1 September 2027.', 'Очное окончание школы; аттестат — до 1 сентября 2027.')},
   documents=[T('Notarised secondary-school diploma (or expected-graduation certificate) and transcripts.', 'Нотариально заверенный аттестат (или справка об ожидаемом выпуске) и оценки.'), CSCA_DOC,
              T('Personal statement in Chinese of at least 1,000 characters and one recommendation letter.', 'Мотивационное письмо на китайском не короче 1000 иероглифов и одно рекомендательное письмо.'),
              T('Guarantee letter and proof of the guarantor’s finances (bank deposit of at least CN¥30,000).', 'Гарантийное письмо и подтверждение финансов гаранта (вклад не меньше CN¥30 000).'), POLICE, MED, PASS('31 March 2028', '31 марта 2028'), GUARD],
   platforms=['international.ruc.edu.cn/application'],
   fee={'amount': 800, 'note': T('Application fee in RMB, non-refundable.', 'Сбор за заявку в юанях, не возвращается.'), 'source': ru_g, 'verified': D},
   costs=ccost('confirmed', ru_m, T('2027 catalogue: CN¥24,000 a year (for example public administration, sociology, languages, literature, psychology, philosophy), CN¥26,000 (finance, law, international politics, economics, business, journalism) or CN¥30,000 (painting and design).',
                                    'Каталог 2027: CN¥24 000 в год (например, госуправление, социология, языки, литература, психология, философия), CN¥26 000 (финансы, право, международная политика, экономика, бизнес, журналистика) или CN¥30 000 (живопись и дизайн).'),
               NO_LIVING, T('CN¥24,000–30,000 a year, by major', 'CN¥24 000–30 000 в год в зависимости от специальности'),
               [(T('Tuition band 1', 'Ставка 1'), 24000), (T('Tuition band 2', 'Ставка 2'), 26000), (T('Painting and design', 'Живопись и дизайн'), 30000)]),
   annual={'min': 24000, 'max': 30000},
   deadlines=[bjt('2027-03-31', '17:00') or dict(P(D, APP, 'regular', '2027-03-31', ru_g, '网上申请：2026 年11 月5 日00:00—2027 年3 月31 日17:00', year='2027'), status='not-confirmed', time='17:00', timezone=BJ,
                   note=T('Printed in the 2027 guide (online applications 5 November 2026 – 31 March 2027, 17:00 Beijing time; missing documents until 15 April 2027). The guide is served only over an unencrypted http connection, so UniAtlas does not mark the date as confirmed — check it on the RUC site.',
                          'Указано в руководстве 2027 (онлайн-заявки с 5 ноября 2026 по 31 марта 2027, 17:00 по пекинскому времени; недостающие документы — до 15 апреля 2027). Руководство доступно только по незашифрованному http, поэтому UniAtlas не отмечает дату как подтверждённую — проверьте её на сайте RUC.'))],
   notes=[T('Chinese requirement: HSK 6 (180+) for humanities and social sciences, HSK 5 (210+) for science and engineering, HSK 4 (180+) for the Chinese Language major.', 'Требование по китайскому: HSK 6 (от 180) для гуманитарных и общественных наук, HSK 5 (от 210) для естественных и инженерных специальностей, HSK 4 (от 180) для специальности «китайский язык».')],
   funding=T('Chinese Government Scholarship Type A (through the embassy) and Silk Road Type B (RUC agency number 10002); Beijing Government Scholarship.', 'Стипендия правительства Китая Type A (через посольство) и Silk Road Type B (код RUC 10002); стипендия правительства Пекина.'),
   sources=[(T('2027 Chinese-taught bachelor guide (PDF, pages 1–7)', 'Руководство 2027 по бакалавриату на китайском (PDF, с. 1–7)'), ru_g), (T('2027 catalogue of majors and fees (PDF)', 'Каталог специальностей и стоимости 2027 (PDF)'), ru_m), (T('Bachelor admissions page', 'Страница приёма в бакалавриат'), ru_)],
   gaps=[T('English-taught bachelor programmes (listed separately) were not reviewed.', 'Программы бакалавриата на английском (отдельный раздел) не проверялись.')])

# ---------------------------------------------------------------- Tongji University
tj = 'https://study.tongji.edu.cn/info/1013/1183.htm'
tj_pdf = 'https://study.tongji.edu.cn/__local/4/70/B5/1318D06EA8D752CA9DA933F5A1A_BA0BAF18_6DDA6.pdf'
cn('tongji-university', 'Tongji University', 'Tongji', T('Shanghai', 'Шанхай'), T('Shanghai', 'Шанхай'),
   T('Bachelor’s degrees for international students, autumn 2027, mostly taught in Chinese; known for architecture, civil engineering and design.', 'Бакалавриат для иностранцев, осень 2027, в основном на китайском; известен архитектурой, гражданским строительством и дизайном.'),
   ['engineering', 'arts'],
   {'website': 'https://www.tongji.edu.cn/', 'admissions': tj, 'international': 'https://study.tongji.edu.cn/', 'portal': tj, 'programs': tj, 'cost': tj},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('English-taught programmes exist (the Tongji Excellence Scholarship is for them); their English requirements were not read.', 'Есть программы на английском (для них — Tongji Excellence Scholarship); их требования к английскому не прочитаны.')},
   local=[hsk(T('HSK level 5 with at least 180 points (valid two years).', 'HSK 5 не ниже 180 баллов (действует два года).'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA must be taken before applying (maths, physics and chemistry papers in Chinese where required). Online interview; the first year is probationary.', 'CSCA нужно сдать до подачи заявки (математика, физика и химия — на китайском, где требуется). Онлайн-собеседование; первый год — испытательный.'),
             'quals': T('Full-time secondary school (online or equivalency diplomas are not accepted). Age 17–35 for self-funded applicants, 17–25 for scholarship applicants.', 'Очная старшая школа (онлайн- и экстернат-дипломы не принимаются). Возраст 17–35 лет для платного обучения, 17–25 — для стипендиатов.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK certificate.', 'Сертификат HSK.'), T('Personal statement (template) and payment proof.', 'Мотивационное письмо (по шаблону) и подтверждение оплаты.'), MED, PASS('1 March 2028', '1 марта 2028'), T('Portfolio for design and architecture.', 'Портфолио для дизайна и архитектуры.')],
   platforms=[T('Tongji international student application system', 'Система подачи Tongji для иностранцев')],
   fee={'amount': 600, 'note': T('Application fee in RMB, non-refundable.', 'Сбор за заявку в юанях, не возвращается.'), 'source': tj_pdf, 'verified': D},
   costs=ccost('not-checked', tj, T('Tuition is listed per major in a spreadsheet catalogue that was not read. Insurance CN¥800 a year.', 'Стоимость указана по специальностям в таблице-каталоге, которая не прочитана. Страховка CN¥800 в год.'),
               T('First-year tuition is paid within two weeks of pre-admission.', 'Оплата первого года — в течение двух недель после предварительного зачисления.')),
   deadlines=[CB(APP, 'regular', '2027-03-31', tj_pdf, '2026 年 12 月 10 日至 2027 年 3 月 31 日', note=T('Opens 10 December 2026.', 'Открывается 10 декабря 2026.'))],
   funding=T('Chinese Government Scholarship Type A and Shanghai Government Scholarship (Chinese-taught), Silk Road for some majors, Tongji Excellence Scholarship (English-taught).', 'Стипендия правительства Китая Type A и стипендия правительства Шанхая (программы на китайском), Silk Road для части специальностей, Tongji Excellence Scholarship (программы на английском).'),
   sources=[(T('2027 international bachelor guide', 'Руководство 2027 для иностранного бакалавриата'), tj), (T('2027 guide (PDF, pages 1–8)', 'Руководство 2027 (PDF, с. 1–8)'), tj_pdf)],
   gaps=[T('Tuition per major; English-taught programmes and their requirements.', 'Стоимость по специальностям; программы на английском и требования к ним.')])

# ---------------------------------------------------------------- Wuhan University
wh = 'https://sie.whu.edu.cn/info/1121/1061.htm'
cn('wuhan-university', 'Wuhan University', 'WHU', T('Wuhan', 'Ухань'), T('Hubei', 'Хубэй'),
   T('Bachelor’s degrees for international students taught in Chinese or English. Only the 2026 guide was available on 15 December 2026.', 'Бакалавриат для иностранцев на китайском или английском. На 15 декабря 2026 доступно только руководство 2026 года.'),
   ['other'],
   {'website': 'https://www.whu.edu.cn/', 'admissions': wh, 'international': 'https://sie.whu.edu.cn/', 'portal': 'https://admission.whu.edu.cn/', 'programs': wh, 'cost': wh},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('2026 guide: English-taught programmes need TOEFL 80, TOEFL Essential 8 or IELTS 6.0 (waived for native speakers or English-medium previous study).', 'Руководство 2026: для программ на английском нужен TOEFL 80, TOEFL Essential 8 или IELTS 6.0 (освобождение для носителей или после обучения на английском).'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('2026 guide: new HSK level 4 with at least 180 points for Chinese-taught programmes.', 'Руководство 2026: новый HSK 4 не ниже 180 баллов для программ на китайском.'))],
   academic={'sat': 'not-applicable', 'note': T('2026 guide: CSCA results are required; applicants who pass the document review take an interview and a written exam (outstanding CSCA results may be exempted).', 'Руководство 2026: нужны результаты CSCA; прошедшие проверку документов проходят собеседование и письменный экзамен (при выдающемся CSCA возможно освобождение).'),
             'quals': T('2026 guide: secondary-school graduate aged 18–30.', 'Руководство 2026: выпускник школы 18–30 лет.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK or English certificate.', 'HSK или сертификат английского.'), T('Financial proof of at least US$5,000.', 'Подтверждение финансов не меньше US$5 000.'), MED],
   platforms=['admission.whu.edu.cn'],
   costs=ccost('not-checked', wh, T('The fee schedule is a download protected by a CAPTCHA; it was not opened.', 'Таблица стоимости — файл за CAPTCHA; он не открывался.'), NO_LIVING),
   deadlines=[P(D, APP, 'regular', '2026-06-15', wh, '2026秋季学期申请时间：2025年10月1日至2026年6月15日。', note=T('Autumn 2026 window (1 October 2025 – 15 June 2026); the autumn 2027 dates are not published yet.', 'Окно осени 2026 (1 октября 2025 – 15 июня 2026); даты на осень 2027 ещё не опубликованы.'))],
   sources=[(T('2026 bachelor admissions guide for international applicants', 'Руководство 2026 по приёму иностранцев в бакалавриат'), wh)],
   entry=E26,
   gaps=[T('The 2027 guide; tuition; the list of majors and which are taught in English.', 'Руководство 2027; стоимость обучения; список специальностей и какие из них на английском.')])

# ---------------------------------------------------------------- Huazhong University of Science and Technology
hu = 'https://iso.hust.edu.cn/info/1194/5144.htm'
cn('huazhong-university-of-science-and-technology', 'Huazhong University of Science and Technology', 'HUST', T('Wuhan', 'Ухань'), T('Hubei', 'Хубэй'),
   T('Bachelor’s degrees for international students, autumn 2027: Chinese-taught majors in engineering, science, economics, management, arts, literature, education, law and medicine, and English-taught Telecommunications Engineering, Software Engineering, Biomedical Engineering, Clinical Medicine (MBBS) and Pharmacy.',
     'Бакалавриат для иностранцев, осень 2027: специальности на китайском — инженерия, естественные науки, экономика, менеджмент, искусство, литература, образование, право и медицина; на английском — Telecommunications Engineering, Software Engineering, Biomedical Engineering, Clinical Medicine (MBBS) и Pharmacy.'),
   ['engineering', 'computer-science', 'economics', 'business', 'humanities', 'law', 'education', 'medicine', 'arts'],
   {'website': 'https://www.hust.edu.cn/', 'admissions': hu, 'international': 'https://iso.hust.edu.cn/', 'portal': 'http://admission.hust.edu.cn/', 'programs': hu, 'cost': hu},
   language='Chinese and English', english_fields=['engineering', 'computer-science', 'medicine'],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: TOEFL 80, IELTS 5.5 or Duolingo 110, or another accepted certificate; no proof needed after English-medium previous education.', 'Программы на английском: TOEFL 80, IELTS 5.5 или Duolingo 110 либо другой признанный сертификат; не нужно после обучения на английском.'), 'ielts': 5.5, 'toefl': 80},
   local=[hsk(T('Chinese-taught science, engineering and medicine: HSK 4 with at least 180 points; economics, management, literature, arts, law, education and the School of AI and Automation: HSK 5 with at least 180.', 'На китайском — естественные науки, инженерия и медицина: HSK 4 не ниже 180 баллов; экономика, менеджмент, литература, искусство, право, образование и Школа ИИ и автоматизации: HSK 5 не ниже 180.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required: Chinese and mathematics (plus physics, and chemistry for biomedicine) for Chinese-taught majors; mathematics with physics or chemistry for English-taught ones. Some schools hold an online interview.',
                                               'Нужен CSCA: китайский и математика (плюс физика, а для биомедицины — химия) для специальностей на китайском; математика с физикой или химией — для английских. Некоторые школы проводят онлайн-собеседование.'),
             'quals': T('Secondary-school graduate (or final-year student).', 'Выпускник школы (или ученик выпускного класса).')},
   documents=[HS_DOC, CSCA_DOC, T('Personal statement, a self-introduction video of up to 60 seconds and a language certificate.', 'Мотивационное письмо, видеопрезентация до 60 секунд и языковой сертификат.'), T('After the academic review: passport valid after 15 October 2028, physical examination, police certificate and bank proof of at least US$5,000.', 'После академической проверки: паспорт, действительный после 15 октября 2028, медосмотр, справка о несудимости и банковское подтверждение не меньше US$5 000.'), GUARD],
   platforms=['admission.hust.edu.cn'],
   fee={'amount': 800, 'note': T('Application fee in CNY, paid within 15 days of applying; non-refundable.', 'Сбор за заявку в юанях, оплачивается в течение 15 дней после подачи; не возвращается.'), 'source': hu, 'verified': D},
   costs=ccost('confirmed', hu, T('2027 guide, tuition per year: Chinese-taught CN¥18,000 (literature, education, law), CN¥25,000 (engineering, science, arts, economics, management), CN¥33,000 (medicine); English-taught CN¥30,000 (telecommunications, software, biomedical engineering), CN¥35,000 (pharmacy), CN¥40,000 (MBBS, six years). Insurance CN¥1,000 a year; rooms CN¥700–1,200 a month.',
                                  'Руководство 2027, обучение в год: на китайском CN¥18 000 (литература, образование, право), CN¥25 000 (инженерия, естественные науки, искусство, экономика, менеджмент), CN¥33 000 (медицина); на английском CN¥30 000 (телекоммуникации, программная и биомедицинская инженерия), CN¥35 000 (фармация), CN¥40 000 (MBBS, шесть лет). Страховка CN¥1 000 в год; комнаты CN¥700–1 200 в месяц.'),
               NO_LIVING, T('CN¥18,000–40,000 a year, by programme', 'CN¥18 000–40 000 в год в зависимости от программы'),
               [(T('Chinese-taught literature, education, law', 'На китайском: литература, образование, право'), 18000), (T('Chinese-taught engineering, science, arts, economics, management', 'На китайском: инженерия, естественные науки, искусство, экономика, менеджмент'), 25000),
                (T('Chinese-taught medicine', 'На китайском: медицина'), 33000), (T('English-taught engineering programmes', 'На английском: инженерные программы'), 30000), (T('English-taught Pharmacy', 'На английском: Pharmacy'), 35000), (T('English-taught MBBS', 'На английском: MBBS'), 40000)]),
   annual={'min': 18000, 'max': 40000},
   deadlines=[CB(R1, 'round-1', '2027-04-15', hu, 'Applications Open: October 26, 2026 1st Round Application Deadline: April 15, 2027'),
              CB(R2, 'round-2', '2027-06-30', hu, '2nd Round Application Deadline: June 30, 2027', note=T('Admission notices from April 2027.', 'Уведомления о зачислении — с апреля 2027.'))],
   sources=[(T('2027 application guide for international undergraduate programs', 'Руководство 2027 по поступлению иностранцев в бакалавриат'), hu)],
   gaps=[T('Scholarships for bachelor applicants (separate guides) were not reviewed.', 'Стипендии для бакалавриата (отдельные руководства) не проверялись.')])

# ---------------------------------------------------------------- Sun Yat-sen University
sy = 'https://iso.sysu.edu.cn/en/application/guide/1420575.htm'
cn('sun-yat-sen-university', 'Sun Yat-sen University', 'SYSU', T('Guangzhou', 'Гуанчжоу'), T('Guangdong', 'Гуандун'),
   T('Chinese-taught bachelor’s degrees for international students on the Guangzhou, Zhuhai and Shenzhen campuses. Only the 2026 guide was published on 15 December 2026.', 'Бакалавриат на китайском для иностранцев в кампусах Гуанчжоу, Чжухая и Шэньчжэня. На 15 декабря 2026 опубликовано только руководство 2026 года.'),
   ['humanities', 'social-sciences', 'biology', 'engineering', 'medicine'],
   {'website': 'https://www.sysu.edu.cn/', 'admissions': 'https://iso.sysu.edu.cn/en/application/guide', 'international': 'https://iso.sysu.edu.cn/', 'portal': 'http://apply.sysu.edu.cn/', 'programs': sy, 'cost': sy},
   founded=1924, english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('2026 guide: HSK level 5 with at least 180 points (Chinese Language programme: HSK 4, 180); a Chinese-medium school certificate may replace HSK.', 'Руководство 2026: HSK 5 не ниже 180 баллов (программа «китайский язык»: HSK 4, 180); справка о школе с обучением на китайском может заменить HSK.'))],
   academic={'sat': 'not-applicable', 'note': T('2026 guide: the CSCA is mandatory; qualified applicants are interviewed on overall ability and language.', 'Руководство 2026: CSCA обязателен; прошедших отбор собеседуют по общей подготовке и языку.'),
             'quals': T('Completed senior high school; applicants under 18 need a guardian in Guangdong.', 'Окончена старшая школа; абитуриентам младше 18 нужен опекун в провинции Гуандун.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK certificate.', 'Сертификат HSK.'), T('Physical examination with chest X-ray, ECG and laboratory tests (six months).', 'Медосмотр с рентгеном грудной клетки, ЭКГ и анализами (шесть месяцев).'), T('Birth certificate.', 'Свидетельство о рождении.'), POLICE],
   platforms=['apply.sysu.edu.cn'],
   fee={'amount': 400, 'note': T('2026 guide: application fee in RMB including the entrance assessment; non-refundable.', 'Руководство 2026: сбор за заявку в юанях, включая вступительную оценку; не возвращается.'), 'source': sy, 'verified': D},
   costs=ccost('previous-cycle', sy, T('2026 tuition per year: CN¥26,000 humanities and liberal arts, CN¥33,800 natural sciences, engineering and agriculture, CN¥48,000 medicine.', 'Стоимость 2026 в год: CN¥26 000 гуманитарные науки, CN¥33 800 естественные науки, инженерия и агрономия, CN¥48 000 медицина.'),
               T('Fees follow the university’s yearly fee announcement; 2027–28 rates are not published yet. ' + NO_LIVING['en'], 'Стоимость устанавливается ежегодным объявлением университета; ставки 2027–28 ещё не опубликованы. ' + NO_LIVING['ru']),
               T('CN¥26,000–48,000 a year in 2026', 'CN¥26 000–48 000 в год в 2026'),
               [(T('Humanities and liberal arts', 'Гуманитарные науки'), 26000), (T('Natural sciences, engineering, agriculture', 'Естественные науки, инженерия, агрономия'), 33800), (T('Medicine', 'Медицина'), 48000)]),
   deadlines=[P(D, R2, 'round-2', '2026-04-30', sy, 'First Round: January 1-February 28, 2026 Second Round: March 1-April 30, 2026', note=T('2026 rounds; the 2027 guide is not published yet.', 'Раунды 2026 года; руководство 2027 ещё не опубликовано.'))],
   funding=T('Chinese Government Scholarship (Type A and Silk Road Type B, SYSU agency number 10558), Guangdong Government Outstanding International Student Scholarship (CN¥10,000 one-off) and the SYSU scholarship.', 'Стипендия правительства Китая (Type A и Silk Road Type B, код SYSU 10558), стипендия правительства Гуандуна для лучших иностранных студентов (CN¥10 000 единовременно) и стипендия SYSU.'),
   sources=[(T('2026 bachelor enrollment guidelines for international students', 'Правила приёма иностранцев в бакалавриат 2026'), sy)],
   entry=E26,
   gaps=[T('The autumn 2027 guide, dates and fees; the list of majors (published as an attachment).', 'Руководство, даты и стоимость на осень 2027; список специальностей (приложение).')])

# ---------------------------------------------------------------- Xi'an Jiaotong University
xj = 'https://sie.xjtu.edu.cn/info/1223/5671.htm'
xj_cat = 'https://sie.xjtu.edu.cn/js/csca.xlsx'
cn('xian-jiaotong-university', 'Xi’an Jiaotong University', 'XJTU', T('Xi’an', 'Сиань'), T('Shaanxi', 'Шэньси'),
   T('Bachelor’s degrees for international students, autumn 2027: Chinese-taught majors in engineering, computing, economics, management, humanities and art, and English-taught Intelligent Manufacturing, Energy and Power, Electrical Engineering, Materials Science, MBBS and BDS.',
     'Бакалавриат для иностранцев, осень 2027: специальности на китайском — инженерия, информатика, экономика, менеджмент, гуманитарные науки и искусство; на английском — Intelligent Manufacturing, Energy and Power, Electrical Engineering, Materials Science, MBBS и BDS.'),
   ['engineering', 'computer-science', 'economics', 'business', 'humanities', 'arts', 'medicine'],
   {'website': 'https://www.xjtu.edu.cn/', 'admissions': xj, 'international': 'https://sie.xjtu.edu.cn/', 'portal': 'https://isso.xjtu.edu.cn/recruit/login', 'programs': xj_cat, 'cost': xj},
   founded=1896, language='Chinese and English', english_fields=['engineering', 'medicine'],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: IELTS 6.0, TOEFL 80 or Duolingo 110.', 'Программы на английском: IELTS 6.0, TOEFL 80 или Duolingo 110.'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('Chinese-taught programmes: HSK level 4 or above (otherwise XJTU’s preparatory programme).', 'Программы на китайском: HSK 4 или выше (иначе — подготовительная программа XJTU).'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required (subjects per the catalogue); after the initial review and the fee, applicants are interviewed. National or international test results may be added.', 'Нужен CSCA (предметы по каталогу); после первичной проверки и оплаты сбора — собеседование. Можно приложить национальные или международные тесты.'),
             'quals': T('Secondary-school graduate aged 25 or under.', 'Выпускник школы не старше 25 лет.')},
   documents=[T('Notarised secondary-school diploma (or pre-graduation certificate) and notarised transcripts with the grading scale.', 'Нотариально заверенный аттестат (или справка о выпуске) и заверенные оценки со шкалой.'), CSCA_DOC, T('One recommendation letter and a study plan of at least 600 characters.', 'Одно рекомендательное письмо и учебный план не короче 600 знаков.'), PASS('March 2028', 'марта 2028'), MED, POLICE, T('Portfolio for environmental design.', 'Портфолио для средового дизайна.')],
   platforms=['isso.xjtu.edu.cn'],
   fee={'amount': 500, 'note': T('Application fee in RMB for self-funded applicants (CN¥800 for scholarship applicants); non-refundable. Registration fee CN¥400.', 'Сбор за заявку в юанях для платного обучения (CN¥800 для кандидатов на стипендию); не возвращается. Регистрационный сбор CN¥400.'), 'source': xj, 'verified': D},
   costs=ccost('confirmed', xj, T('2027 guide, Chinese-taught tuition per year: CN¥20,000 humanities, economics and management; CN¥22,000 science and engineering; CN¥40,000 arts. Housing CN¥8,000–19,000 a year.', 'Руководство 2027, обучение на китайском в год: CN¥20 000 гуманитарные науки, экономика и менеджмент; CN¥22 000 естественные науки и инженерия; CN¥40 000 искусство. Жильё CN¥8 000–19 000 в год.'),
               T('Fees for the English-taught programmes were not established. ' + NO_LIVING['en'], 'Стоимость программ на английском не установлена. ' + NO_LIVING['ru']), T('CN¥20,000–40,000 a year (Chinese-taught), by field', 'CN¥20 000–40 000 в год (на китайском) в зависимости от области'),
               [(T('Humanities, economics, management', 'Гуманитарные науки, экономика, менеджмент'), 20000), (T('Science and engineering', 'Естественные науки и инженерия'), 22000), (T('Arts programmes', 'Художественные программы'), 40000)]),
   annual={'min': 20000, 'max': 40000, 'note': T('Chinese-taught majors only', 'Только специальности на китайском')},
   deadlines=[CB(B1, 'round-1', '2027-05-15', xj, '第一批次： 2026 年 11 月 1 日 -2027 年 5 月 15 日（北京时间）'), CB(B2, 'round-2', '2027-06-30', xj, '第二批次： 2027 年 5 月 16 日 -2027 年 6 月 30 日（北京时间）')],
   funding=T('Chinese Government Scholarship Type A, International Chinese Language Teachers “Chinese+” scholarship (Mechanical Engineering, Business Administration), XJTU freshman scholarship, Xi’an Belt and Road scholarship and the Shaanxi Sanqin scholarship.', 'Стипендия правительства Китая Type A, стипендия International Chinese Language Teachers «Chinese+» (машиностроение, бизнес-администрирование), стипендия первокурсника XJTU, стипендия Сианя «Пояс и путь» и стипендия Шэньси Sanqin.'),
   sources=[(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), xj), (T('2027 catalogue of majors (spreadsheet)', 'Каталог специальностей 2027 (таблица)'), xj_cat)],
   gaps=[T('Tuition of the English-taught programmes (the published table could not be read reliably).', 'Стоимость программ на английском (опубликованную таблицу не удалось прочитать надёжно).')])

# ---------------------------------------------------------------- Harbin Institute of Technology
hi = 'https://studyathit.hit.edu.cn/18337/list.htm'
cn('harbin-institute-of-technology', 'Harbin Institute of Technology', 'HIT', T('Harbin', 'Харбин'), T('Heilongjiang', 'Хэйлунцзян'),
   T('Four- to five-year bachelor’s degrees for international students, autumn 2027, taught in Chinese or English.', 'Бакалавриат на четыре-пять лет для иностранцев, осень 2027, на китайском или английском.'),
   ['engineering'],
   {'website': 'https://www.hit.edu.cn/', 'admissions': hi, 'international': 'https://studyathit.hit.edu.cn/', 'portal': 'https://apply.hit.edu.cn/', 'programs': hi, 'cost': hi},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: IELTS 6.0 with no band below 5.5, or TOEFL 80. An English-taught programme runs only with at least 20 students.', 'Программы на английском: IELTS 6.0 без секций ниже 5.5 или TOEFL 80. Программа на английском открывается только при наборе от 20 студентов.'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('Chinese-taught programmes: HSK level 4 with at least 210 points (valid two years).', 'Программы на китайском: HSK 4 не ниже 210 баллов (действует два года).'))],
   academic={'sat': 'not-applicable', 'note': T('Step 1 is the CSCA; then the online application and fee, then an interview.', 'Первый шаг — CSCA; затем онлайн-заявка и сбор, затем собеседование.'),
             'quals': T('Secondary-school graduate under 30 (under 25 for the HIT scholarship).', 'Выпускник школы младше 30 лет (младше 25 — для стипендии HIT).')},
   documents=[HS_DOC, CSCA_DOC, T('HSK or IELTS/TOEFL certificate.', 'HSK или IELTS/TOEFL.'), T('Personal statement.', 'Мотивационное письмо.'), MED, POLICE, PASS('September 2027', 'сентября 2027'), GUARD],
   platforms=['apply.hit.edu.cn'],
   fee={'amount': 500, 'note': T('Application fee in CNY for self-financed applicants (CN¥600 for scholarship applicants); non-refundable.', 'Сбор за заявку в юанях для платного обучения (CN¥600 для кандидатов на стипендию); не возвращается.'), 'source': hi, 'verified': D},
   costs=ccost('confirmed', hi, T('Tuition CN¥20,000 a year (Chinese-taught) or CN¥26,000 a year (English-taught); insurance CN¥1,000 a year; housing CN¥800–1,000 a month per bed.', 'Обучение CN¥20 000 в год (на китайском) или CN¥26 000 в год (на английском); страховка CN¥1 000 в год; жильё CN¥800–1 000 в месяц за место.'),
               T('Published on the bachelor admissions page with the 2027 dates; all fees are non-refundable. ' + NO_LIVING['en'], 'Опубликовано на странице приёма в бакалавриат вместе с датами 2027; все сборы не возвращаются. ' + NO_LIVING['ru']),
               T('CN¥20,000–26,000 a year, by teaching language', 'CN¥20 000–26 000 в год в зависимости от языка обучения'), [(T('Chinese-taught', 'На китайском'), 20000), (T('English-taught', 'На английском'), 26000)]),
   annual={'min': 20000, 'max': 26000},
   deadlines=[CB(APP, 'regular', '2027-05-31', hi, 'Self-financed: November 1 st , 2026 - May 31 st , 2027', applies=SELF),
              CB(T('HIT International Students Scholarship — application deadline', 'HIT International Students Scholarship — срок подачи'), 'scholarship', '2027-04-20', hi, 'HIT International Students Scholarship: November 1 st , 202 6 - April 20 th , 202 7', applies=SCH_APPL)],
   funding=T('Chinese Government Scholarship Type A (tuition, housing, insurance and CN¥2,500 a month); HIT International Students Scholarship: Elite (100% tuition), First (50%) and Second (30%) class.', 'Стипендия правительства Китая Type A (обучение, жильё, страховка и CN¥2 500 в месяц); HIT International Students Scholarship: Elite (100% обучения), первая (50%) и вторая (30%) категории.'),
   sources=[(T('Bachelor admissions (2027 intake)', 'Приём в бакалавриат (набор 2027)'), hi)],
   gaps=[T('The list of majors and which are taught in English.', 'Список специальностей и какие из них на английском.')])

# ---------------------------------------------------------------- Beijing Normal University
bn = 'https://admission-is.bnu.edu.cn/english/admissionprogram/bachelordegreeprogram/admissionbrochure/index.html'
bn_n = 'https://admission-is.bnu.edu.cn/english/noticennouncement/a7e612800d264c5180a641b43c98f3e6.html'
cn('beijing-normal-university', 'Beijing Normal University', 'BNU', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('Chinese-taught four-year bachelor’s degrees for international students, autumn 2027: 43 majors on the Beijing and Zhuhai campuses, including education and Teaching Chinese to Speakers of Other Languages.', 'Четырёхлетний бакалавриат на китайском для иностранцев, осень 2027: 43 специальности в кампусах Пекина и Чжухая, включая педагогику и преподавание китайского как иностранного.'),
   ['education', 'humanities', 'social-sciences', 'mathematics', 'engineering', 'arts'],
   {'website': 'https://www.bnu.edu.cn/', 'admissions': bn, 'international': 'https://admission-is.bnu.edu.cn/english/', 'portal': bn, 'programs': bn, 'cost': bn},
   english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('HSK level 5 with at least 180 points for most majors; HSK 4 with 180 for Chinese as a Second Language and TCSOL. The HSK must be taken on or after 1 November 2024. A CSCA Chinese score of 75 or more exempts from HSK.', 'HSK 5 не ниже 180 баллов для большинства специальностей; HSK 4 с 180 для «китайского как второго языка» и TCSOL. HSK должен быть сдан не раньше 1 ноября 2024. Результат CSCA по китайскому от 75 освобождает от HSK.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required (subjects per the catalogue); every major holds an online interview as its entrance exam. Two majors may be chosen.', 'Нужен CSCA (предметы по каталогу); каждая специальность проводит онлайн-собеседование как вступительный экзамен. Можно выбрать две специальности.'),
             'quals': T('Secondary-school graduate born after 31 August 1987; applicants under 18 on 1 September 2027 need a guardian in China.', 'Выпускник школы, родившийся после 31 августа 1987; абитуриентам младше 18 на 1 сентября 2027 нужен опекун в Китае.')},
   documents=[T('Notarised secondary-school certificate and transcripts.', 'Нотариально заверенный аттестат и оценки.'), CSCA_DOC, T('HSK certificate.', 'Сертификат HSK.'), T('Recommendation letter and a handwritten personal statement in Chinese.', 'Рекомендательное письмо и мотивационное письмо от руки на китайском.'), PASS('31 March 2028', '31 марта 2028'), T('Certificate of no criminal record or a commitment letter.', 'Справка о несудимости или письменное обязательство.')],
   platforms=[T('BNU international student application system', 'Система подачи BNU для иностранцев')],
   fee={'amount': 500, 'note': T('Application fee in RMB, paid online after submission; non-refundable.', 'Сбор за заявку в юанях, оплачивается онлайн после подачи; не возвращается.'), 'source': bn, 'verified': D},
   costs=ccost('conflict', bn, T('As printed: humanities and social sciences “12,400 RMB per semester, 24,000 RMB per academic year”; science, engineering and arts “14,250 RMB per semester, 27,700 RMB per academic year”.', 'Как напечатано: гуманитарные и общественные науки — «12 400 юаней за семестр, 24 000 юаней за учебный год»; естественные науки, инженерия и искусство — «14 250 юаней за семестр, 27 700 юаней за учебный год».'),
               T('Two semesters at the printed rate do not equal the printed yearly figure, so neither is treated as confirmed. Zhuhai housing CN¥7,500 a year.', 'Два семестра по напечатанной ставке не равны напечатанной годовой сумме, поэтому ни одна цифра не считается подтверждённой. Жильё в Чжухае — CN¥7 500 в год.')),
   deadlines=[CB(APP, 'regular', '2027-03-15', bn, 'November 15, 2026 - March 15, 2027'),
              CB(T('Paper application documents — posting deadline', 'Бумажные документы — срок отправки'), 'documents', '2027-03-31', bn, 'Applicants must mail the paper application documents before March 31, 2027.', note=T('Sent by EMS, DHL, FedEx or UPS; results from June 2027.', 'Отправка через EMS, DHL, FedEx или UPS; результаты — с июня 2027.'))],
   funding=T('BNU New International Students Scholarship, Silk Road Muduo Scholarship, Beijing Government Scholarship, Chinese Government Scholarship and International Chinese Language Teachers Scholarship.', 'BNU New International Students Scholarship, Silk Road Muduo Scholarship, стипендия правительства Пекина, стипендия правительства Китая и International Chinese Language Teachers Scholarship.'),
   sources=[(T('2027 bachelor admission brochure', 'Брошюра приёма в бакалавриат 2027'), bn), (T('Admissions notice, 18 November 2026', 'Объявление о приёме, 18 ноября 2026'), bn_n)],
   gaps=[T('The yearly tuition (the brochure’s per-semester and yearly figures disagree).', 'Годовая стоимость обучения (в брошюре суммы за семестр и за год не сходятся).')])

# ---------------------------------------------------------------- Nankai University
nk = 'https://sie.nankai.edu.cn/info/1097/1162.htm'
nk_cat = 'https://sie.nankai.edu.cn/2027niannankaidaxueguojibenkeshengzhaoshengzhuanyemulu.xlsx'
cn('nankai-university', 'Nankai University', 'Nankai', T('Tianjin', 'Тяньцзинь'), T('Tianjin', 'Тяньцзинь'),
   T('Chinese-taught bachelor’s degrees for international students, autumn 2027: 46 majors (four years, medicine five) on a “1+3” model — the first year at the College of International Education, then the major’s school (Balitai and Jinnan campuses).', 'Бакалавриат на китайском для иностранцев, осень 2027: 46 специальностей (четыре года, медицина — пять) по модели «1+3» — первый год в Колледже международного образования, затем в школе специальности (кампусы Балитай и Цзиньнань).'),
   ['humanities', 'social-sciences', 'economics', 'business', 'mathematics', 'engineering', 'medicine'],
   {'website': 'https://www.nankai.edu.cn/', 'admissions': nk, 'international': 'https://sie.nankai.edu.cn/', 'portal': 'https://nankai.at0086.cn/', 'programs': nk_cat, 'cost': nk_cat},
   english={'requirement': 'unknown', 'note': NO_EN},
   local=[hsk(T('At least HSK level 4 with 180 points; some majors ask for more (for example HSK 5, or HSK 6 with 180 for finance). Graduation requires HSK 6 with 180.', 'Минимум HSK 4 со 180 баллами; некоторые специальности требуют больше (например, HSK 5, а для финансов — HSK 6 со 180). Для выпуска нужен HSK 6 со 180.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required (proof of registration is accepted at application). Review and interview on language and overall ability; two parallel choices of major.', 'Нужен CSCA (при подаче принимается подтверждение регистрации). Проверка и собеседование по языку и общей подготовке; две параллельные специальности.'),
             'quals': T('Secondary-school graduate aged 18 (born before 1 September 2009) to 25 in principle.', 'Выпускник школы от 18 лет (родился до 1 сентября 2009) до 25, как правило.')},
   documents=[HS_DOC, CSCA_DOC, T('HSK 4 certificate (180+).', 'Сертификат HSK 4 (от 180).'), T('Personal statement in Chinese of at least 800 characters and one recommendation letter.', 'Мотивационное письмо на китайском не короче 800 иероглифов и одно рекомендательное письмо.'), PASS('1 September 2028', '1 сентября 2028'), MED, T('Financial guarantee.', 'Финансовая гарантия.'), POLICE],
   platforms=['nankai.at0086.cn'],
   fee={'amount': 400, 'note': T('Application fee in RMB, paid with the full first-year tuition within the set time after admission.', 'Сбор за заявку в юанях, оплачивается вместе с полной стоимостью первого года в установленный срок после зачисления.'), 'source': nk, 'verified': D},
   costs=ccost('confirmed', nk_cat, T('2027 catalogue: CN¥20,000 a year (humanities, social sciences, economics, business), CN¥25,000 (science, engineering, pharmacy), CN¥35,000 (medicine, five years).', 'Каталог 2027: CN¥20 000 в год (гуманитарные и общественные науки, экономика, бизнес), CN¥25 000 (естественные науки, инженерия, фармация), CN¥35 000 (медицина, пять лет).'),
               NO_LIVING, T('CN¥20,000–35,000 a year, by major', 'CN¥20 000–35 000 в год в зависимости от специальности'),
               [(T('Humanities, social sciences, economics, business', 'Гуманитарные и общественные науки, экономика, бизнес'), 20000), (T('Science, engineering, pharmacy', 'Естественные науки, инженерия, фармация'), 25000), (T('Medicine', 'Медицина'), 35000)]),
   annual={'min': 20000, 'max': 35000},
   deadlines=[CB(APP, 'regular', '2027-06-04', nk, '2026年10月20日--2027年6月4日', note=T('Opens 20 October 2026; e-offers in July 2027.', 'Открывается 20 октября 2026; электронные приглашения — в июле 2027.')),
              CB(SCH_DL, 'scholarship', '2027-05-30', nk, '奖学金名额有限，请申请奖学金的同学于2027年5月30日之前提交申请', applies=SCH_APPL)],
   funding=T('Chinese Government Scholarship Type A (embassy) and Silk Road Type B, International Chinese Language Teachers Scholarship (TCSOL only), Tianjin Government and Study at Nankai scholarships (deadline 30 May 2027).', 'Стипендия правительства Китая Type A (посольство) и Silk Road Type B, International Chinese Language Teachers Scholarship (только TCSOL), стипендии правительства Тяньцзиня и Study at Nankai (до 30 мая 2027).'),
   sources=[(T('2027 international bachelor admissions guide', 'Руководство 2027 по приёму иностранцев в бакалавриат'), nk), (T('2027 catalogue of majors (spreadsheet)', 'Каталог специальностей 2027 (таблица)'), nk_cat)],
   gaps=[])

# ---------------------------------------------------------------- Beihang University
bh = 'https://is.buaa.edu.cn/lxsq/bks1.htm'
cn('beihang-university', 'Beihang University', 'BUAA', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('Four-year bachelor’s degrees for international students, autumn 2027, mostly taught in Chinese (science and engineering, economics and management, humanities and law, art), with English-taught options; campuses in Beijing and Hangzhou.', 'Четырёхлетний бакалавриат для иностранцев, осень 2027, в основном на китайском (естественные науки и инженерия, экономика и менеджмент, гуманитарные науки и право, искусство), есть варианты на английском; кампусы в Пекине и Ханчжоу.'),
   ['engineering', 'economics', 'business', 'humanities', 'law', 'arts'],
   {'website': 'https://www.buaa.edu.cn/', 'admissions': bh, 'international': 'https://is.buaa.edu.cn/', 'portal': 'https://admission.buaa.edu.cn/', 'programs': bh, 'cost': bh},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: IELTS 6.0 or TOEFL 90, or an English-medium secondary-school certificate.', 'Программы на английском: IELTS 6.0 или TOEFL 90 либо справка о школе с обучением на английском.'), 'ielts': 6, 'toefl': 90},
   local=[hsk(T('Chinese-taught programmes: HSK level 5 with at least 180 points (no older than two years).', 'Программы на китайском: HSK 5 не ниже 180 баллов (не старше двух лет).'))],
   academic={'sat': 'not-applicable', 'note': CSCA_ACAD, 'quals': T('Secondary-school graduate aged 18–22 in principle.', 'Выпускник школы, как правило 18–22 лет.')},
   documents=[HS_DOC, CSCA_DOC, T('Language certificate.', 'Языковой сертификат.'), T('Physical examination with blood test (six months).', 'Медосмотр с анализом крови (шесть месяцев).'), T('Guarantor letter and the guarantor’s bank proof covering four years of tuition.', 'Письмо гаранта и его банковское подтверждение на сумму обучения за четыре года.'), T('Birth certificate and parents’ nationality documents.', 'Свидетельство о рождении и документы о гражданстве родителей.'), POLICE, PASS('1 March 2028', '1 марта 2028')],
   platforms=['admission.buaa.edu.cn'],
   fee={'amount': 400, 'note': T('Application fee in RMB by bank transfer; non-refundable.', 'Сбор за заявку в юанях банковским переводом; не возвращается.'), 'source': bh, 'verified': D},
   costs=ccost('confirmed', bh, T('2027 guide, tuition per year: CN¥25,000 for most Chinese-taught majors; CN¥30,000 for biomedical engineering, art and English-taught programmes; CN¥80,000 at the English-taught 中西智能学院. Insurance CN¥3,200 for four years.', 'Руководство 2027, обучение в год: CN¥25 000 для большинства специальностей на китайском; CN¥30 000 — биомедицинская инженерия, искусство и программы на английском; CN¥80 000 — в англоязычном колледже 中西智能学院. Страховка CN¥3 200 за четыре года.'),
               NO_LIVING, T('CN¥25,000–30,000 a year (one English-taught college CN¥80,000)', 'CN¥25 000–30 000 в год (один англоязычный колледж — CN¥80 000)'),
               [(T('Most Chinese-taught majors', 'Большинство специальностей на китайском'), 25000), (T('Biomedical engineering, art, English-taught', 'Биомедицинская инженерия, искусство, программы на английском'), 30000), (T('中西智能学院 (English-taught)', '中西智能学院 (на английском)'), 80000)]),
   annual={'min': 25000, 'max': 80000, 'note': T('CN¥80,000 applies only at one English-taught college', 'CN¥80 000 — только в одном англоязычном колледже')},
   deadlines=[CB(APP, 'regular', '2027-05-30', bh, '申请开始日期：2026年11月1日 申请截止日期：2027年5月30日', note=T('Formal admission in July 2027.', 'Официальное зачисление — в июле 2027.')),
              CB(T('BUAA Excellence scholarship — application deadline', 'Стипендия BUAA Excellence — срок подачи'), 'scholarship', '2027-04-30', bh, '申请截止日期：2027年4月30日', applies=SCH_APPL)],
   funding=T('Chinese Government Scholarship Type A (Chinese-taught only); BUAA Excellence freshman scholarship (full tuition, living allowance and housing; deadline 30 April 2027); partner scholarships of 100, 80, 50 or 20%; Beijing Government Scholarship (Beijing campus).', 'Стипендия правительства Китая Type A (только программы на китайском); стипендия первокурсника BUAA Excellence (полная оплата обучения, пособие и жильё; до 30 апреля 2027); партнёрские стипендии 100, 80, 50 или 20%; стипендия правительства Пекина (пекинский кампус).'),
   sources=[(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), bh)],
   gaps=[T('Which English-taught programmes are offered.', 'Какие программы на английском предлагаются.')])

# ---------------------------------------------------------------- Tianjin University
tu = 'https://sie.tju.edu.cn/lxtd/bk/202609/t20260930_324728.html'
cn('tianjin-university', 'Tianjin University', 'TJU', T('Tianjin', 'Тяньцзинь'), T('Tianjin', 'Тяньцзинь'),
   T('Bachelor’s degrees for international students, autumn 2027: about 80 majors (four years, architecture five) in Tianjin; 13 majors can be studied in English, including chemical engineering, environmental engineering and pharmacy.', 'Бакалавриат для иностранцев, осень 2027: около 80 специальностей (четыре года, архитектура — пять) в Тяньцзине; 13 специальностей можно изучать на английском, в том числе химическую и экологическую инженерию и фармацию.'),
   ['engineering', 'computer-science'],
   {'website': 'https://www.tju.edu.cn/', 'admissions': tu, 'international': 'https://sie.tju.edu.cn/', 'portal': 'https://tju.at0086.cn/student', 'programs': tu, 'cost': tu},
   language='Chinese and English', english_fields=['engineering'],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: IELTS 6.0 or TOEFL 80.', 'Программы на английском: IELTS 6.0 или TOEFL 80.'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('Chinese-taught programmes: new HSK 4 with 180 points for majors of the College of International Education, new HSK 5 with 180 for the others.', 'Программы на китайском: новый HSK 4 со 180 баллами для специальностей Колледжа международного образования, новый HSK 5 со 180 — для остальных.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required; transcripts may be complemented by SAT, ACT, A-Level, AP or IB results.', 'Нужен CSCA; оценки можно дополнить результатами SAT, ACT, A-Level, AP или IB.'),
             'quals': T('Secondary-school graduate aged 18–25; applicants under 18 need a guardian resident in Tianjin.', 'Выпускник школы 18–25 лет; абитуриентам младше 18 нужен опекун, живущий в Тяньцзине.')},
   documents=[HS_DOC, CSCA_DOC, T('Language certificate, CV and a study plan of at least 600 characters.', 'Языковой сертификат, резюме и учебный план не короче 600 знаков.'), T('Physical examination dated after 30 September 2026.', 'Медосмотр после 30 сентября 2026.'), POLICE, T('Bank deposit or sponsor’s income proof.', 'Банковский вклад или подтверждение дохода спонсора.')],
   platforms=['tju.at0086.cn'],
   fee={'amount': 500, 'note': T('Application fee in RMB, paid with a CN¥7,000 deposit after admission by applicants without a Chinese Government Scholarship; non-refundable if the offer is declined.', 'Сбор за заявку в юанях; кандидаты без стипендии правительства Китая платят его после зачисления вместе с депозитом CN¥7 000; не возвращается при отказе от места.'), 'source': tu, 'verified': D},
   costs=ccost('confirmed', tu, T('2027 guide, tuition per year in Tianjin: CN¥20,000 for most majors, CN¥26,000 for the School of Architecture and software engineering. The international colleges in Shenzhen, Fuzhou and Hainan charge CN¥100,000–130,000. Insurance CN¥800 a year.', 'Руководство 2027, обучение в год в Тяньцзине: CN¥20 000 для большинства специальностей, CN¥26 000 — Школа архитектуры и программная инженерия. Международные колледжи в Шэньчжэне, Фучжоу и на Хайнане — CN¥100 000–130 000. Страховка CN¥800 в год.'),
               NO_LIVING, T('CN¥20,000–26,000 a year in Tianjin, by major', 'CN¥20 000–26 000 в год в Тяньцзине в зависимости от специальности'),
               [(T('Most majors', 'Большинство специальностей'), 20000), (T('Architecture and software engineering', 'Архитектура и программная инженерия'), 26000)]),
   annual={'min': 20000, 'max': 26000, 'note': T('Tianjin campus; the international colleges elsewhere charge more', 'Кампус в Тяньцзине; международные колледжи в других городах дороже')},
   deadlines=[CB(APP, 'regular', '2027-05-31', tu, '申请时间： 2026年9 月 30 日至 2027 年 5 月 31 日'),
              CB(SCH_DL, 'scholarship', '2027-04-01', tu, '请申请奖学金的同学 在 2027年4 月 1 日 前提交申请', applies=SCH_APPL, note=T('Scholarship applications before 1 April 2027.', 'Заявки на стипендию — до 1 апреля 2027.'))],
   funding=T('Chinese Government Scholarship Type A (Chinese-taught only) and several university scholarships applied for with an uploaded form.', 'Стипендия правительства Китая Type A (только программы на китайском) и несколько университетских стипендий через загружаемую форму.'),
   sources=[(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), tu)],
   gaps=[T('The full list of English-taught majors.', 'Полный список специальностей на английском.')])

# ---------------------------------------------------------------- Beijing Institute of Technology
bi = 'https://isc.bit.edu.cn/docs/2026-11/013d3159013a4ba28b2398ee055cd2e0.pdf'
bi_n = 'https://isc.bit.edu.cn/eventsnotices/969805853df048bfa3c500f1eccbfa4f.htm'
cn('beijing-institute-of-technology', 'Beijing Institute of Technology', 'BIT', T('Beijing', 'Пекин'), T('Beijing', 'Пекин'),
   T('Four-year bachelor’s degrees for international students, autumn 2027, taught in Chinese or English, in Beijing (Zhongguancun, Liangxiang) and Zhuhai, including the BIT–Bauman Moscow State Technical University double degree in Zhuhai.', 'Четырёхлетний бакалавриат для иностранцев, осень 2027, на китайском или английском, в Пекине (Чжунгуаньцунь, Лянсян) и Чжухае, включая двойной диплом BIT — МГТУ им. Баумана в Чжухае.'),
   ['engineering', 'arts'],
   {'website': 'https://www.bit.edu.cn/', 'admissions': bi_n, 'international': 'https://isc.bit.edu.cn/', 'portal': 'https://apply.isc.bit.edu.cn/', 'programs': bi, 'cost': bi},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('English-taught programmes: IELTS 6.0, TOEFL 85 or Duolingo 110.', 'Программы на английском: IELTS 6.0, TOEFL 85 или Duolingo 110.'), 'ielts': 6, 'toefl': 85},
   local=[hsk(T('Chinese-taught programmes: HSK level 5 with at least 180 points.', 'Программы на китайском: HSK 5 не ниже 180 баллов.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required (proof of registration is accepted; the official score is needed before pre-admission). Online interview or video review. Majors with fewer than 15 students do not run.', 'Нужен CSCA (принимается подтверждение регистрации; официальный результат — до предварительного зачисления). Онлайн-собеседование или проверка видео. Специальности, где меньше 15 студентов, не открываются.'),
             'quals': T('Secondary-school graduate aged 18–25; applicants under 18 need a guardian with Beijing residency.', 'Выпускник школы 18–25 лет; абитуриентам младше 18 нужен опекун с пропиской в Пекине.')},
   documents=[T('Notarised diploma and transcripts.', 'Нотариально заверенные аттестат и оценки.'), CSCA_DOC, T('Language certificate, personal statement or study plan, self-introduction video.', 'Языковой сертификат, мотивационное письмо или учебный план, видеопрезентация.'), MED, T('Financial guarantee (bank savings).', 'Финансовая гарантия (банковские сбережения).'), POLICE, T('At least two works for design majors.', 'Не меньше двух работ для специальностей дизайна.')],
   platforms=['apply.isc.bit.edu.cn'],
   fee={'amount': 600, 'note': T('Application fee in CNY, paid after the preliminary check.', 'Сбор за заявку в юанях, оплачивается после предварительной проверки.'), 'source': bi, 'verified': D},
   costs=ccost('confirmed', bi, T('2027 guide, tuition per year: CN¥23,000 Chinese-taught, CN¥30,000 English-taught, CN¥57,000 for the BIT–BMSTU double degree in Zhuhai. Insurance CN¥800–1,800 a year; housing CN¥500–1,350 a month.', 'Руководство 2027, обучение в год: CN¥23 000 на китайском, CN¥30 000 на английском, CN¥57 000 — двойной диплом BIT — МГТУ им. Баумана в Чжухае. Страховка CN¥800–1 800 в год; жильё CN¥500–1 350 в месяц.'),
               NO_LIVING, T('CN¥23,000–57,000 a year, by programme', 'CN¥23 000–57 000 в год в зависимости от программы'),
               [(T('Chinese-taught', 'На китайском'), 23000), (T('English-taught', 'На английском'), 30000), (T('BIT–BMSTU double degree (Zhuhai)', 'Двойной диплом BIT — МГТУ им. Баумана (Чжухай)'), 57000)]),
   annual={'min': 23000, 'max': 57000},
   deadlines=[CB(APP, 'regular', '2027-06-01', bi, 'Application Deadline: June 1, 2027'),
              CB(T('BIT International Student Scholarship — application deadline', 'BIT International Student Scholarship — срок подачи'), 'scholarship', '2027-05-01', bi, '申请截止日期：2027年5月1日', applies=SCH_APPL)],
   funding=T('Chinese Government Scholarship Type A (Chinese-taught only), Beijing Government Scholarship (Beijing campus, deadline 1 May 2027), Guangdong scholarship CN¥10,000 a year (Zhuhai) and the BIT International Student Scholarship (deadline 1 May 2027).', 'Стипендия правительства Китая Type A (только на китайском), стипендия правительства Пекина (пекинский кампус, до 1 мая 2027), стипендия Гуандуна CN¥10 000 в год (Чжухай) и BIT International Student Scholarship (до 1 мая 2027).'),
   sources=[(T('2027 bachelor guide (PDF, pages 5–8)', 'Руководство 2027 по бакалавриату (PDF, с. 5–8)'), bi), (T('Admissions notice, 14 October 2026', 'Объявление о приёме, 14 октября 2026'), bi_n)],
   gaps=[T('The list of majors and which are taught in English.', 'Список специальностей и какие из них на английском.')])

# ---------------------------------------------------------------- Xiamen University
xm = 'https://admissions.xmu.edu.cn/info/1061/4620.htm'
cn('xiamen-university', 'Xiamen University', 'XMU', T('Xiamen', 'Сямэнь'), T('Fujian', 'Фуцзянь'),
   T('Bachelor’s degrees for international students, autumn 2027, on the Siming, Xiang’an and Zhangzhou campuses: Chinese-medium majors across humanities, sciences, engineering, medicine, economics, management, law and arts, and English-medium MBBS and design programmes.', 'Бакалавриат для иностранцев, осень 2027, в кампусах Сымин, Сянъань и Чжанчжоу: специальности на китайском — гуманитарные и естественные науки, инженерия, медицина, экономика, менеджмент, право и искусство; на английском — MBBS и программы дизайна.'),
   ['humanities', 'economics', 'business', 'law', 'engineering', 'medicine', 'arts'],
   {'website': 'https://www.xmu.edu.cn/', 'admissions': xm, 'international': 'https://admissions.xmu.edu.cn/', 'portal': 'https://application.xmu.edu.cn/', 'programs': xm, 'cost': xm},
   founded=1921, language='Chinese and English', english_fields=['medicine', 'arts'],
   english={'requirement': 'unknown', 'note': T('English-medium programmes: TOEFL iBT 80 or IELTS 6.0, or an English-medium-instruction certificate.', 'Программы на английском: TOEFL iBT 80 или IELTS 6.0 либо справка об обучении на английском.'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('Chinese-medium: HSK 5 with at least 210 points for humanities, economics, management, law, arts and traditional Chinese medicine; HSK 4 with at least 210 for sciences, engineering, medicine and physical education. A Chinese-medium school certificate or the UEC may replace it.', 'На китайском: HSK 5 не ниже 210 баллов для гуманитарных наук, экономики, менеджмента, права, искусства и традиционной китайской медицины; HSK 4 не ниже 210 — для естественных наук, инженерии, медицины и физкультуры. Можно заменить справкой о школе на китайском или UEC.'))],
   academic={'sat': 'not-applicable', 'note': T('The CSCA is required: professional Chinese (humanities or STEM paper) and mathematics, plus physics or chemistry for STEM; the test language follows the teaching language.', 'Нужен CSCA: профессиональный китайский (гуманитарный или STEM) и математика, для STEM — плюс физика или химия; язык теста соответствует языку обучения.'),
             'quals': T('Secondary-school graduate aged 18–30 on 1 September 2027 (younger applicants submit a guarantee statement).', 'Выпускник школы 18–30 лет на 1 сентября 2027 (младшие подают гарантийное заявление).')},
   documents=[HS_DOC, CSCA_DOC, T('Language certificate.', 'Языковой сертификат.'), T('One recommendation letter and a personal statement of at least 800 words (in Chinese for Chinese-medium majors).', 'Одно рекомендательное письмо и мотивационное письмо не короче 800 слов (на китайском для специальностей на китайском).'), T('Birth certificate and parents’ IDs.', 'Свидетельство о рождении и документы родителей.'), MED, T('Financial support guarantee.', 'Гарантия финансовой поддержки.'), POLICE, PASS('31 October 2027', '31 октября 2027')],
   platforms=['application.xmu.edu.cn'],
   fee={'amount': 400, 'note': T('Application fee in RMB, payable on signing up online; non-refundable.', 'Сбор за заявку в юанях, оплачивается при онлайн-регистрации; не возвращается.'), 'source': xm, 'verified': D},
   costs=ccost('confirmed', xm, T('2027 guide, tuition per year: CN¥24,000 humanities; CN¥26,000 other Chinese-medium majors; CN¥38,000 MBBS; CN¥90,000 visual communication design, environmental design and digital media art. Insurance CN¥800 a year.', 'Руководство 2027, обучение в год: CN¥24 000 гуманитарные науки; CN¥26 000 остальные специальности на китайском; CN¥38 000 MBBS; CN¥90 000 визуальные коммуникации, средовой дизайн и цифровое медиаискусство. Страховка CN¥800 в год.'),
               T('Textbooks are not included; fees may change with the approval of the price regulator. ' + NO_LIVING['en'], 'Учебники не включены; стоимость может измениться с одобрения ценового регулятора. ' + NO_LIVING['ru']),
               T('CN¥24,000–90,000 a year, by programme', 'CN¥24 000–90 000 в год в зависимости от программы'),
               [(T('Humanities', 'Гуманитарные науки'), 24000), (T('Other Chinese-medium majors', 'Остальные специальности на китайском'), 26000), (T('MBBS', 'MBBS'), 38000), (T('Design and digital media art', 'Дизайн и цифровое медиаискусство'), 90000)]),
   annual={'min': 24000, 'max': 90000},
   deadlines=[CB(APP, 'regular', '2027-05-31', xm, 'Dec. 1, 2026 … May 31, 2027 Self-funded', applies=SELF, note=T('Opens 1 December 2026; results in June–July 2027.', 'Открывается 1 декабря 2026; результаты — в июне–июле 2027.')),
              CB(T('Chinese Government Scholarship (Type B) — application deadline', 'Стипендия правительства Китая (Type B) — срок подачи'), 'scholarship', '2027-02-20', xm, 'Feb. 20, 2027 Chinese Government Scholarships (Type B)', applies=SCH_APPL),
              CB(T('Fujian Government and XMU New Student scholarships — application deadline', 'Стипендии правительства Фуцзяни и XMU для новых студентов — срок подачи'), 'scholarship', '2027-04-30', xm, 'Apr. 30, 2027 Fujian Provincial Government Scholarship Xiamen University Scholarship for New Students', applies=SCH_APPL)],
   funding=T('Chinese Government Scholarship (bilateral, through the embassy; Type B by 20 February 2027), Fujian Provincial Government Scholarship (CN¥30,000 for one year) and XMU scholarships of first, second and third class (full or partial tuition).', 'Стипендия правительства Китая (двусторонняя — через посольство; Type B до 20 февраля 2027), стипендия правительства Фуцзяни (CN¥30 000 на один год) и стипендии XMU первой, второй и третьей категорий (полная или частичная оплата обучения).'),
   sources=[(T('2027 admission guide for undergraduate programs', 'Руководство 2027 по поступлению в бакалавриат'), xm)],
   gaps=[])

# ---------------------------------------------------------------- Sichuan University
sc = 'https://global.scu.edu.cn/oso/article/index/1094'
sc_g = 'https://global.scu.edu.cn/oso/article/details/26d7342c-12a9-4441-8748-2b549c0be104?lang=en'
cn('sichuan-university', 'Sichuan University', 'SCU', T('Chengdu', 'Чэнду'), T('Sichuan', 'Сычуань'),
   T('Bachelor’s degrees for international students in liberal arts, science and engineering, and medicine, taught in Chinese or English. Only the 2026 guide was available on 15 December 2026.', 'Бакалавриат для иностранцев — гуманитарные науки, естественные науки и инженерия, медицина — на китайском или английском. На 15 декабря 2026 доступно только руководство 2026 года.'),
   ['humanities', 'engineering', 'medicine'],
   {'website': 'https://www.scu.edu.cn/', 'admissions': sc, 'international': 'https://global.scu.edu.cn/oso/', 'portal': sc, 'programs': sc, 'cost': sc},
   language='Chinese and English', english_fields=[],
   english={'requirement': 'unknown', 'note': T('English-taught majors: TOEFL 80 or IELTS 6.0 (waived for native speakers and after English-medium study).', 'Специальности на английском: TOEFL 80 или IELTS 6.0 (освобождение для носителей и после обучения на английском).'), 'ielts': 6, 'toefl': 80},
   local=[hsk(T('Chinese-taught majors: HSK level 5 with at least 180 points (not required for the Chinese Language major).', 'Специальности на китайском: HSK 5 не ниже 180 баллов (не нужен для специальности «китайский язык»).'))],
   academic={'sat': 'not-applicable', 'note': T('A CSCA score report is required: Chinese and mathematics for Chinese-taught liberal arts; mathematics and physics (plus chemistry for medicine) for science, engineering and medical majors; Chinese is added for Chinese-taught majors.', 'Нужен результат CSCA: китайский и математика для гуманитарных специальностей на китайском; математика и физика (для медицины — плюс химия) для естественных, инженерных и медицинских специальностей; для специальностей на китайском добавляется китайский.'),
             'quals': T('Secondary-school graduate, at least 18 and in principle under 25.', 'Выпускник школы не младше 18 и, как правило, младше 25 лет.')},
   documents=[HS_DOC, CSCA_DOC, T('Personal statement and language certificate.', 'Мотивационное письмо и языковой сертификат.'), MED, T('Proof of funding (at least US$5,000 recommended).', 'Подтверждение финансирования (рекомендуется не меньше US$5 000).'), POLICE],
   platforms=[T('SCU international student application system', 'Система подачи SCU для иностранцев')],
   costs=ccost('not-checked', sc, T('Tuition was not found on the pages that loaded.', 'Стоимость обучения на загрузившихся страницах не найдена.'), NO_LIVING),
   deadlines=[P(D, APP, 'regular', '2026-05-30', sc_g, 'January1,2026--May30,2026 (Undergraduate Program)', note=T('2026 window; the 2027 guide is not published yet.', 'Окно 2026 года; руководство 2027 ещё не опубликовано.'))],
   sources=[(T('Application requirements for undergraduates', 'Требования к поступающим в бакалавриат'), sc), (T('2026 admission guide', 'Руководство по приёму 2026'), sc_g)],
   entry=E26,
   gaps=[T('The 2027 guide and dates; tuition; application fee; the list of majors.', 'Руководство и даты 2027; стоимость обучения; сбор за заявку; список специальностей.')])

# Shown strings built by the site that need a Russian form.
SHOWN_CN.extend([T('Chinese', 'Китайский'), T('Chinese and English', 'Китайский и английский'),
                 T('Universities & colleges in China', 'Учебные заведения Китая'), T('Studying in China', 'Учёба в Китае'),
                 T('Official sources for China', 'Официальные источники по Китаю')])
COUNTRY['cn'] = {
    'code': 'cn', 'name': T('China', 'Китай'), 'flag': '🇨🇳', 'currency': 'CNY',
    'tagline': T('University-run international admission: the CSCA test, HSK for Chinese-taught degrees, low tuition in yuan.', 'Приём иностранцев проводит сам университет: тест CSCA, HSK для обучения на китайском, невысокая стоимость в юанях.'),
    'overview': T('Twenty leading universities, each with its international bachelor route for autumn 2027 as published in its own guide. Most degrees are taught in Chinese and need HSK 4–6; some universities also run English-taught programmes.',
                  'Двадцать ведущих университетов, у каждого — маршрут иностранного бакалавриата на осень 2027 по его собственному руководству. Большинство программ на китайском и требуют HSK 4–6; в некоторых университетах есть программы на английском.'),
    'applicationInfo': T('Apply directly on each university’s online system. From the 2026/27 cycle the CSCA (China Scholastic Competency Assessment) is required for international bachelor applicants; the Chinese Government Scholarship is applied for through the embassy or the CSC system.',
                         'Подача — напрямую в онлайн-системе каждого университета. С цикла 2026/27 для иностранных абитуриентов бакалавриата нужен CSCA (China Scholastic Competency Assessment); стипендию правительства Китая подают через посольство или систему CSC.'),
    'fieldsPopular': ['engineering', 'computer-science', 'economics', 'medicine'],
    'notes': [T('Tuition is per year in yuan (CNY); housing, insurance and living costs are separate. No scholarship is deducted.', 'Стоимость указана в юанях (CNY) за год; жильё, страховка и проживание — отдельно. Стипендии не вычитаются.'),
              T('A degree taught in Chinese needs the HSK level stated by each university; an English-taught programme does not establish a language-test waiver.', 'Для обучения на китайском нужен уровень HSK, указанный каждым университетом; обучение на английском не означает освобождение от языкового экзамена.')],
    'sources': [{'label': T('CSCA — official test website', 'CSCA — официальный сайт теста'), 'url': 'https://www.csca.cn/'},
                {'label': T('Chinese Government Scholarship — CSC system', 'Стипендия правительства Китая — система CSC'), 'url': 'https://www.campuschina.org/'}]}

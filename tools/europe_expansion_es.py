# -*- coding: utf-8 -*-
# Spain readings for tools/europe_expansion.py (executed inside it).

D = '2026-12-02'

# ---------------------------------------------------------------- Esade (Universitat Ramon Llull)
ea = 'https://www.esade.edu/bachelor/en/degrees/admissions'
ea_bba = 'https://www.esade.edu/bachelor/en/programmes/business-administration'
ea_fee = 'https://www.esade.edu/bachelor/en/degrees/tuition-fees'
uni('es', 'esade', 'Esade (Universitat Ramon Llull)', 'Esade', T('Sant Cugat del Vallès (Barcelona)', 'Сант-Кугат-дель-Вальес (Барселона)'), T('Catalonia', 'Каталония'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor of Business Administration (BBA) — four years, 240 ECTS, 100% in English (English section) at the Barcelona-Sant Cugat campus; 475 places in a bilingual and an English section; start September 2027.',
      'Bachelor of Business Administration (BBA) — четыре года, 240 ECTS, полностью на английском (английская секция) в кампусе Барселона — Сант-Кугат; 475 мест в двуязычной и английской секциях; начало — сентябрь 2027.'),
    ['business'],
    {'website': 'https://www.esade.edu/en', 'admissions': ea, 'international': ea, 'portal': ea, 'programs': ea_bba, 'cost': ea_fee},
    day=D,
    english={'requirement': 'unknown',
             'note': T('An official English certificate (TOEFL, Cambridge, IELTS, Michigan, etc.) is submitted if available; a minimum score was not stated. In the English section, Spanish is the default compulsory foreign language.',
                       'Официальный сертификат английского (TOEFL, Cambridge, IELTS, Michigan и др.) подаётся, если есть; минимальный балл не указан. В английской секции обязательный иностранный язык по умолчанию — испанский.')},
    academic={'sat': 'required-alternatives',
              'note': T('An admission test is required: the Esade admission test, or the SAT or ACT. There are no minimum entry grades; the record, test, documents and English result are assessed together.',
                        'Нужен вступительный тест: тест Esade, либо SAT или ACT. Минимальных проходных оценок нет; оцениваются вместе успеваемость, тест, документы и результат по английскому.'),
              'quals': T('Final transcripts of the last three years of secondary education.', 'Итоговые оценки за последние три года школы.')},
    documents=[T('Transcripts of the last three years of secondary school.', 'Оценки за последние три года школы.'), T('Esade test or SAT/ACT result.', 'Результат теста Esade или SAT/ACT.'),
               T('Official English certificate if available.', 'Официальный сертификат английского, если есть.')],
    platforms=['Esade online application'],
    fee={'amount': 180, 'note': T('Application fee, completely non-refundable.', 'Сбор за заявку, не возвращается.'), 'source': ea, 'verified': D},
    costs=cost('2027–2028', 'confirmed', ea_bba, D,
               T('2027–2028: €21,300 for the BBA (first year). A place is reserved by paying 25% of the first-year fee by the date in the acceptance letter.',
                 '2027–2028: €21 300 за BBA (первый год). Место бронируется оплатой 25% от суммы первого года к дате из письма о зачислении.'),
               T('Includes teaching, language learning and exchange academic fees; travel, accommodation and living costs are not included.', 'Включает обучение, языки и академические сборы обменов; дорога, жильё и проживание не включены.'),
               tuition=21300, items=[(T('BBA tuition 2027/28', 'Обучение BBA 2027/28'), 21300)]),
    deadlines=[],
    notes=[T('Admissions for September 2027 are open and stay open until June 2027 while places remain; no exact closing day is published.',
             'Приём на сентябрь 2027 открыт до июня 2027, пока есть места; точный день закрытия не опубликован.')],
    sources=[(T('Admissions for undergraduate degrees', 'Приём в бакалавриат'), ea), (T('BBA programme', 'Программа BBA'), ea_bba), (T('Tuition fees', 'Оплата'), ea_fee)],
    gaps=[T('Minimum English level; homologation of a non-EU school diploma in Spain.', 'Минимальный уровень английского; признание иностранного аттестата в Испании.')])

# ---------------------------------------------------------------- University of Navarra
na = 'https://en.unav.edu/admission-and-financial-aid/degree/admission/deadlines'
na_fee = 'https://en.unav.edu/admission-and-financial-aid/degree/how-much-does-it-cost-to-study-at-university/precios-de-primer-curso'
naq = 'On October 1, 2026, the admissions period the 2027–2028 academic year begins. Complete your application for admission before '
uni('es', 'university-of-navarra', 'University of Navarra', 'UNAV', T('Pamplona', 'Памплона'), T('Navarre', 'Наварра'),
    'private', T('Private university', 'Частный университет'),
    T('Business Administration and Management + General Management and Strategy (bilingual) at the School of Economics and Business; admission by an online test for international applicants.',
      'Business Administration and Management + General Management and Strategy (двуязычная программа) в Школе экономики и бизнеса; для иностранцев — онлайн-вступительный тест.'),
    ['business', 'economics'],
    {'website': 'https://en.unav.edu/', 'admissions': na, 'international': na, 'portal': na, 'programs': na_fee, 'cost': na_fee},
    day=D, language='Spanish and English',
    english={'requirement': 'unknown',
             'note': T('The programme is bilingual (Spanish and English); the language requirements for international applicants were not read.', 'Программа двуязычная (испанский и английский); языковые требования для иностранцев не прочитаны.')},
    academic={'sat': None,
              'note': T('International applicants take the admission test online (in person or at a BMAT centre only for Medicine). Students studying outside Spain need no minimum grade average except for Medicine (7 or higher).',
                        'Иностранцы сдают вступительный тест онлайн (очно или в центре BMAT — только для медицины). Учащимся за пределами Испании минимальный средний балл не нужен, кроме медицины (от 7).'),
              'quals': T('Secondary qualification; Spanish homologation rules for non-EU diplomas were not read.', 'Школьный документ; правила признания иностранных аттестатов в Испании не прочитаны.')},
    documents=[T('Online application and admission test.', 'Онлайн-заявка и вступительный тест.')],
    platforms=['University of Navarra admission portal'],
    costs=cost('2026–2027', 'previous-cycle', na_fee, D,
               T('2026–27: €320.84 per ECTS credit, €19,250.40 for the first year of this double programme.', '2026–27: €320,84 за кредит ECTS, €19 250,40 за первый курс этой двойной программы.'),
               T('2027–28 prices are not published yet. Living costs are separate.', 'Цены 2027–28 пока не опубликованы. Проживание отдельно.'),
               tuition=19250.4, items=[(T('First-year price 2026/27', 'Цена первого курса 2026/27'), 19250.4)]),
    deadlines=[C(D, T('December round (international applicants)', 'Декабрьский раунд (иностранцы)'), 'admission', '2026-12-09', na, naq + "9'DEC All Degrees … international students only", 'page-context', FY, None,
                 T('Admission exam 12 December 2026; resolution 21 January 2027; enrolment by 23 February 2027.', 'Экзамен 12 декабря 2026; решение 21 января 2027; зачисление до 23 февраля 2027.')),
               C(D, T('March round (all degrees)', 'Мартовский раунд (все программы)'), 'admission', '2027-03-09', na, naq + "9'MAR All Degrees.", 'page-context', FY, None,
                 T('Admission exam 13 March 2027; resolution 15 April 2027; enrolment by 31 May 2027.', 'Экзамен 13 марта 2027; решение 15 апреля 2027; зачисление до 31 мая 2027.')),
               C(D, T('April round (degrees with places left)', 'Апрельский раунд (программы, где остались места)'), 'admission', '2027-04-15', na, naq + 'April 15 Degrees availability places.', 'page-context', FY)],
    sources=[(T('Admission deadlines 2027–2028', 'Сроки приёма 2027–2028'), na), (T('First-year prices 2026–27', 'Цены первого курса 2026–27'), na_fee)],
    gaps=[T('Language requirements; recognition of non-EU school diplomas; share of English-taught courses.', 'Языковые требования; признание иностранных аттестатов; доля предметов на английском.')])

# ---------------------------------------------------------------- Saint Louis University – Madrid
sl = 'https://www.slu.edu/madrid/admissions/admissions-timeline.php'
sl_fee = 'https://www.slu.edu/madrid/admissions/tuition-fees.php'
slq = 'Fall 2027 applicants … '
uni('es', 'saint-louis-university-madrid', 'Saint Louis University – Madrid', 'SLU-Madrid', T('Madrid', 'Мадрид'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university (campus of a US university)', 'Частный университет (кампус американского университета)'),
    T('Undergraduate degrees of Saint Louis University taught in English on its Madrid campus; first-year applications through the Common App or the SLU application.',
      'Бакалавриат Saint Louis University на английском в кампусе Мадрида; подача через Common App или анкету SLU.'),
    ['business', 'social-sciences', 'humanities'],
    {'website': 'https://www.slu.edu/madrid/', 'admissions': sl, 'international': sl, 'portal': sl, 'programs': 'https://www.slu.edu/madrid/', 'cost': sl_fee},
    day=D,
    english={'requirement': 'unknown', 'note': T('The English language requirements page was not read.', 'Страница требований к английскому не прочитана.')},
    academic={'sat': None, 'note': T('Not read.', 'Не прочитано.'), 'quals': T('Final transcripts and official test scores are sent once available.', 'Итоговые оценки и официальные результаты тестов отправляются по готовности.')},
    documents=[T('Application (Common App or SLU application).', 'Заявка (Common App или анкета SLU).'), T('Final transcripts and official test scores.', 'Итоговые оценки и официальные результаты тестов.')],
    platforms=['Common App', 'SLU application'],
    costs=cost('2026–2027', 'previous-cycle', sl_fee, D,
               T('2026–2027, permanent undergraduate full-time (12–18 credits): €13,800 per term (fall and spring), €27,600 for the year; a non-refundable tuition confirmation fee applies.',
                 '2026–2027, бакалавриат, полная нагрузка (12–18 кредитов): €13 800 за семестр (осень и весна), €27 600 за год; плюс невозвратный сбор за подтверждение места.'),
               T('2027–2028 rates are not published. Housing and living costs are separate.', 'Суммы 2027–2028 не опубликованы. Жильё и проживание отдельно.'),
               tuition=27600, items=[(T('Two terms at €13,800 (2026/27)', 'Два семестра по €13 800 (2026/27)'), 27600)]),
    deadlines=[C(D, T('Complete application — students needing a Spanish visa', 'Полная заявка — для тех, кому нужна виза в Испанию'), 'admission', '2027-04-01', sl, slq + 'April 2027 April 1: Complete application deadline for students needing a visa for Spain.', 'page-context', FY, None,
                 T('Decisions on a rolling basis from 1 December 2026; the Rector’s Scholarship deadline is 1 March 2027.', 'Решения по мере рассмотрения с 1 декабря 2026; срок стипендии ректора — 1 марта 2027.')),
               C(D, T('Accept the offer — confirmation fee and passport details', 'Принять предложение — сбор и паспортные данные'), 'deposit', '2027-05-01', sl, slq + 'May 2027 May 1: Accept the offer of admission by paying your confirmation fee', 'page-context', FY)],
    sources=[(T('Admissions timeline — Fall 2027 applicants', 'График приёма — поступающие на осень 2027'), sl), (T('Tuition and fees 2026–2027', 'Оплата 2026–2027'), sl_fee)],
    gaps=[T('English requirement; 2027–2028 tuition; recognition of the degree in Spain.', 'Требование к английскому; плата 2027–2028; признание диплома в Испании.')])

# ---------------------------------------------------------------- Universidad Europea de Madrid
ue = 'https://universidadeuropea.com/en/degree-international-business-madrid/'
uni('es', 'universidad-europea-de-madrid', 'Universidad Europea de Madrid', 'UE Madrid', T('Villaviciosa de Odón (Madrid)', 'Вильявисиоса-де-Одон (Мадрид)'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor of International Business — four years, 240 ECTS, taught in English at the Villaviciosa de Odón campus; start September 2027.',
      'Bachelor of International Business — четыре года, 240 ECTS, на английском в кампусе Вильявисиоса-де-Одон; начало — сентябрь 2027.'),
    ['business'],
    {'website': 'https://universidadeuropea.com/en/', 'admissions': ue, 'international': ue, 'portal': ue, 'programs': ue, 'cost': None},
    day=D,
    english={'requirement': 'required', 'note': T('Minimum English level required: B2. Accepted certificates were not listed on the programme page.', 'Минимальный уровень английского — B2. Признаваемые сертификаты на странице программы не перечислены.')},
    academic={'sat': None,
              'note': T('The university’s own admission exams; after admission a reservation fee secures the place.', 'Собственные вступительные испытания вуза; после зачисления место закрепляется взносом.'),
              'quals': T('Students from countries without an international agreement with Spain must have their school qualification recognised and take the university test(s).', 'Студенты из стран без международного соглашения с Испанией должны признать свой школьный документ и сдать вузовские тесты.')},
    documents=[T('Recognised secondary qualification.', 'Признанный школьный документ.'), T('Proof of English at B2.', 'Подтверждение английского уровня B2.')],
    platforms=['Universidad Europea admission advisers'],
    costs=cost(None, 'not-checked', None, D, None, T('Tuition is not published on the programme page.', 'Стоимость на странице программы не опубликована.')),
    deadlines=[],
    sources=[(T('Bachelor of International Business', 'Bachelor of International Business'), ue)],
    gaps=[T('Tuition; application deadlines; accepted English certificates.', 'Стоимость; сроки подачи; признаваемые сертификаты английского.')])

# -*- coding: utf-8 -*-
# Spain readings for tools/europe_expansion.py (executed inside it).

D = '2026-12-02'
D2 = '2026-12-04'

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
ue_fee = 'https://universidadeuropea.com/resources/media/documents/TARIFARIOS_GRADO_2026_2027.pdf'
ue_fin = 'https://universidadeuropea.com/en/study-ue/financial-information/'
uni('es', 'universidad-europea-de-madrid', 'Universidad Europea de Madrid', 'UE Madrid', T('Villaviciosa de Odón (Madrid)', 'Вильявисиоса-де-Одон (Мадрид)'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor of International Business — four years, 240 ECTS, taught in English at the Villaviciosa de Odón campus; start September 2027.',
      'Bachelor of International Business — четыре года, 240 ECTS, на английском в кампусе Вильявисиоса-де-Одон; начало — сентябрь 2027.'),
    ['business'],
    {'website': 'https://universidadeuropea.com/en/', 'admissions': ue, 'international': ue, 'portal': ue, 'programs': ue, 'cost': ue_fin},
    day=D2,
    english={'requirement': 'required', 'note': T('Minimum English level required: B2. Accepted certificates were not listed on the programme page.', 'Минимальный уровень английского — B2. Признаваемые сертификаты на странице программы не перечислены.')},
    academic={'sat': None,
              'note': T('The university’s own admission exams; after admission a reservation fee secures the place.', 'Собственные вступительные испытания вуза; после зачисления место закрепляется взносом.'),
              'quals': T('Students from countries without an international agreement with Spain must have their school qualification recognised and take the university test(s).', 'Студенты из стран без международного соглашения с Испанией должны признать свой школьный документ и сдать вузовские тесты.')},
    documents=[T('Recognised secondary qualification.', 'Признанный школьный документ.'), T('Proof of English at B2.', 'Подтверждение английского уровня B2.')],
    platforms=['Universidad Europea admission advisers'],
    fee={'amount': 150, 'note': T('Admission tests for on-campus degrees (2026/27 fee table).', 'Вступительные испытания для очных программ (таблица оплаты 2026/27).'), 'source': ue_fee, 'verified': D2},
    costs=cost('2026–2027', 'previous-cycle', ue_fee, D2,
               T('2026/27, first full year of the Global Bachelor’s Degree in International Business: €17,580 tuition (60 ECTS at €293) plus a €1,600 place reservation — €19,180 in the university’s table.',
                 '2026/27, первый полный год Global Bachelor’s Degree in International Business: €17 580 за обучение (60 ECTS по €293) плюс бронь места €1 600 — €19 180 по таблице вуза.'),
               T('Academic fee table 2026/2027 for first-time students at Universidad Europea de Madrid (PDF page 5). Tuition can be paid in 10 monthly payments of €1,758 or 12 of €1,465. 2027/28 prices are not published yet; living costs are separate.',
                 'Таблица оплаты 2026/2027 для впервые поступающих в Universidad Europea de Madrid (стр. 5 PDF). Обучение можно платить 10 взносами по €1 758 или 12 по €1 465. Цены 2027/28 ещё не опубликованы; проживание отдельно.'),
               tuition=17580, items=[(T('Tuition, first year 2026/27 (60 ECTS × €293)', 'Обучение, первый курс 2026/27 (60 ECTS × €293)'), 17580),
                                     (T('Place reservation 2026/27', 'Бронь места 2026/27'), 1600)]),
    deadlines=[],
    sources=[(T('Bachelor of International Business', 'Bachelor of International Business'), ue),
             (T('Financial information', 'Финансовая информация'), ue_fin),
             (T('Academic fees for undergraduate degrees 2026/2027, Madrid (PDF)', 'Оплата бакалавриата 2026/2027, Мадрид (PDF)'), ue_fee)],
    gaps=[T('2027/28 tuition; application deadlines; accepted English certificates.', 'Плата 2027/28; сроки подачи; признаваемые сертификаты английского.')])

# ---------------------------------------------------------------- Universidad Pontificia Comillas (ICADE)
cm = 'https://www.comillas.edu/en/degrees/bachelors-degree-in-business-administration-and-management-ade-e-2-english/'
cm_adm = 'https://www.comillas.edu/informacion-de-admision-grado/'
cmq = 'Consulta el proceso de admisión de nuestras titulaciones de Grado para el curso académico 2027-28. … '
uni('es', 'comillas-pontifical-university', 'Comillas Pontifical University (ICADE)', 'Comillas', T('Madrid', 'Мадрид'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor’s Degree in Business Administration and Management (ADE, E-2 English) — an official four-year programme (240 ECTS) taught entirely in English at Comillas ICADE in Madrid; start 1 September 2027.',
      'Bachelor’s Degree in Business Administration and Management (ADE, E-2 English) — официальная четырёхлетняя программа (240 ECTS) полностью на английском в Comillas ICADE, Мадрид; начало 1 сентября 2027.'),
    ['business', 'economics'],
    {'website': 'https://www.comillas.edu/en/', 'admissions': cm_adm, 'international': cm_adm, 'portal': cm_adm, 'programs': cm, 'cost': cm},
    day=D,
    english={'requirement': 'unknown', 'note': T('Comillas runs its own English test as part of admission; a certificate minimum was not stated on the pages read.', 'Comillas проводит собственный тест по английскому при приёме; минимум для сертификатов на прочитанных страницах не указан.')},
    academic={'sat': 'required-alternatives',
              'note': T('International route: submit SAT/PAA results through the College Board, or take the Comillas admission tests online on the set dates; some programmes add an interview.',
                        'Международный путь: результаты SAT/PAA через College Board или онлайн-тесты Comillas в назначенные даты; на части программ есть собеседование.'),
              'quals': T('The academic record of the last three completed years and the admission test are assessed.', 'Оцениваются оценки за последние три завершённых года и вступительный тест.')},
    documents=[T('Academic record of the last three completed school years.', 'Оценки за последние три завершённых школьных года.'), T('SAT/PAA result or Comillas test.', 'Результат SAT/PAA или тест Comillas.')],
    platforms=['Comillas admissions portal', 'College Board'],
    costs=cost(None, 'confirmed', cm, D,
               T('Programme starting 1 September 2027: registration €1,659.42 plus monthly payments of €1,574.46, €15,829.56 in total for the year.',
                 'Программа с 1 сентября 2027: регистрация €1 659,42 плюс ежемесячно €1 574,46, всего €15 829,56 за год.'),
               T('The academic year of the amount is not labelled next to it. Living costs are separate.', 'Учебный год рядом с суммой не указан. Проживание отдельно.'),
               tuition=15829.56, items=[(T('Total for the year', 'Итого за год'), 15829.56)]),
    deadlines=[C(D, T('Application for the January admission tests', 'Заявка на январские вступительные тесты'), 'admission', '2027-01-13', cm_adm,
                 cmq + 'Próxima fecha de pruebas online: 30 de enero de 2027. Para participar en esta convocatoria debes presentar tu solicitud de admisión antes del 13 de enero de 2027.', 'page-context', FY, None,
                 T('Tests online or in person on 30 January 2027.', 'Тесты онлайн или очно 30 января 2027.')),
               C(D, T('Application for the May admission tests', 'Заявка на майские вступительные тесты'), 'admission', '2027-04-14', cm_adm,
                 cmq + 'Segunda convocatoria de pruebas: 8 de mayo de 2027. Puedes presentar tu solicitud desde este momento hasta el 14 de abril de 2027.', 'page-context', FY, None,
                 T('Second test session on 8 May 2027.', 'Вторая сессия тестов — 8 мая 2027.'))],
    sources=[(T('ADE E-2 English programme and fees', 'Программа ADE E-2 English и оплата'), cm), (T('Undergraduate admission 2027-28', 'Приём в бакалавриат 2027-28'), cm_adm)],
    gaps=[T('English certificate requirement; recognition of non-EU school diplomas; places in the English group.', 'Требование к сертификату английского; признание иностранных аттестатов; число мест в английской группе.')])

# ---------------------------------------------------------------- University of Deusto
du_app = 'https://www.deusto.es/en/home/study/admissions/undergraduate/undergraduate-application-for-admission/tramite'
du_fee = 'https://www.deusto.es/en/home/study/financial-information/bachelors-degrees/fees-first-year'
uni('es', 'university-of-deusto', 'University of Deusto', 'Deusto', T('Bilbao', 'Бильбао'), T('Basque Country', 'Страна Басков'),
    'private', T('Private university', 'Частный университет'),
    T('Business Management and Administration (BMA) in English — a bachelor’s degree offered in English at the Bilbao and San Sebastián campuses.',
      'Business Management and Administration (BMA) на английском — бакалавриат на английском в кампусах Бильбао и Сан-Себастьяна.'),
    ['business'],
    {'website': 'https://www.deusto.es/en/', 'admissions': du_app, 'international': du_app, 'portal': du_app, 'programs': du_fee, 'cost': du_fee},
    day=D,
    english={'requirement': 'unknown', 'note': T('The English entry requirement was not read.', 'Требование к английскому при поступлении не прочитано.')},
    academic={'sat': None, 'note': T('Deusto holds its own undergraduate admission tests.', 'Deusto проводит собственные вступительные тесты.'),
              'quals': T('Not read for non-EU qualifications.', 'Для иностранных аттестатов не прочитано.')},
    documents=[T('Undergraduate application and admission tests.', 'Заявка и вступительные тесты.')],
    platforms=['Deusto online application'],
    fee={'amount': 50, 'note': T('Application fee per applicant.', 'Сбор за заявку на одного кандидата.'), 'source': du_app, 'verified': D},
    costs=cost('2026–2027', 'previous-cycle', du_fee, D,
               T('2026/2027, first year, BMA (English), Bilbao campus: 60 credits, €10,470 (enrolment €2,094 plus eight monthly instalments of €1,047); San Sebastián €10,662.',
                 '2026/2027, первый курс, BMA (English), кампус Бильбао: 60 кредитов, €10 470 (зачисление €2 094 плюс восемь ежемесячных платежей по €1 047); Сан-Себастьян — €10 662.'),
               T('2027/2028 fees are not published yet. Living costs are separate.', 'Суммы 2027/2028 пока не опубликованы. Проживание отдельно.'),
               tuition=10470, items=[(T('First year 2026/27, Bilbao', 'Первый курс 2026/27, Бильбао'), 10470)]),
    deadlines=[C(D, APPLY_DEADLINE, 'admission', '2026-11-30', du_app,
                 'INTERNATIONAL The application period for undergraduate programmes for the 2027–2028 academic year will be open until 30 November 2026.', 'explicit-date', FY, None,
                 T('This period closed on 30 November 2026; later places, if any, should be checked with the university.', 'Этот период закрылся 30 ноября 2026; о возможных оставшихся местах нужно узнавать у вуза.'))],
    sources=[(T('Undergraduate application for admission 2027–2028', 'Подача в бакалавриат 2027–2028'), du_app), (T('First-year tuition fees 2026/2027', 'Оплата первого курса 2026/2027'), du_fee)],
    gaps=[T('English requirement; whether any later round is open for international applicants.', 'Требование к английскому; есть ли более поздний раунд для иностранцев.')])

# ---------------------------------------------------------------- Nebrija University
nb = 'https://www.nebrija.com/en/bachelors-degrees/international-relations/'
nb_fee = 'https://www.nebrija.com/en/admission/tuition-fees/'
nb_int = 'https://www.nebrija.com/en/admission/proceso-de-admision-programa-internacional/'
uni('es', 'nebrija-university', 'Nebrija University', 'Nebrija', T('Madrid', 'Мадрид'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor’s Degree in International Relations — four years, 240 ECTS, studied in Spanish and/or English at the Madrid-Princesa campus.',
      'Бакалавриат International Relations — четыре года, 240 ECTS, на испанском и/или английском в кампусе Мадрид-Принсеса.'),
    ['social-sciences'],
    {'website': 'https://www.nebrija.com/en/', 'admissions': nb_int, 'international': nb_int, 'portal': nb_int, 'programs': nb, 'cost': nb_fee},
    day=D, language='English and Spanish',
    english={'requirement': 'unknown', 'note': T('The English entry level for this degree was not stated on the pages read.', 'Уровень английского для поступления на прочитанных страницах не указан.')},
    academic={'sat': None, 'note': T('Same admission process for international and domestic applicants, with a dedicated academic adviser.', 'Единый порядок приёма для иностранцев и местных, с отдельным академическим консультантом.'),
              'quals': T('A school qualification from outside the EHEA must be recognised (homologated) in Spain; documents must be apostilled before submission.', 'Школьный документ из страны вне ЕПВО нужно признать (омологировать) в Испании; документы — с апостилем до подачи.')},
    documents=[T('Apostilled school diploma and academic certificate.', 'Школьный аттестат и выписка оценок с апостилем.'), T('Recognition (homologation) of the qualification in Spain.', 'Признание (омологация) документа в Испании.')],
    platforms=['Nebrija admissions'],
    costs=cost('2027–2028', 'confirmed', nb_fee, D,
               T('2027–2028 first year, International Relations: €2,500 enrolment deposit plus €8,180 annual tuition (10 payments of €818), €10,680 in total.',
                 '2027–2028, первый курс, International Relations: депозит €2 500 плюс годовая плата €8 180 (10 платежей по €818), всего €10 680.'),
               T('Living costs are separate.', 'Проживание отдельно.'),
               tuition=10680, items=[(T('Total first-year tuition and fees 2027/28', 'Итого за первый год 2027/28'), 10680)]),
    deadlines=[],
    sources=[(T('Bachelor in International Relations', 'Бакалавриат International Relations'), nb), (T('Tuition fees 2027–2028', 'Оплата 2027–2028'), nb_fee),
             (T('Admission process for international students', 'Порядок приёма иностранцев'), nb_int)],
    gaps=[T('Application deadlines; English requirement; share of the degree available in English.', 'Сроки подачи; требование к английскому; какая часть программы доступна на английском.')])

# ---------------------------------------------------------------- Universidad Francisco de Vitoria
uf = 'https://www.ufv.es/en/international-admission-from-high-school/'
uni('es', 'universidad-francisco-de-vitoria', 'Universidad Francisco de Vitoria', 'UFV', T('Pozuelo de Alarcón (Madrid)', 'Посуэло-де-Аларкон (Мадрид)'), T('Community of Madrid', 'Мадридское сообщество'),
    'private', T('Private university', 'Частный университет'),
    T('Bachelor’s Degree in Economics and Finance, offered bilingual or fully in English at the UFV Madrid campus; 2027–2028 admissions are open.',
      'Бакалавриат Economics and Finance, двуязычный или полностью на английском, в кампусе UFV в Мадриде; приём на 2027–2028 открыт.'),
    ['economics', 'business'],
    {'website': 'https://www.ufv.es/en/', 'admissions': uf, 'international': uf, 'portal': uf, 'programs': uf, 'cost': None},
    day=D, language='English or bilingual',
    english={'requirement': 'unknown', 'note': T('The admission test is taken in the language of the chosen programme; a certificate minimum was not stated.', 'Вступительный тест сдаётся на языке выбранной программы; минимум для сертификата не указан.')},
    academic={'sat': None,
              'note': T('Admission tests are held every week, online; the fee is €80 (non-refundable). After passing, a place is reserved with a €950 enrolment fee (refunded only if the student is not legally eligible to attend).',
                        'Вступительные тесты — каждую неделю, онлайн; сбор €80 (не возвращается). После успешной сдачи место бронируется взносом €950 (возвращается, только если студент юридически не может учиться).'),
              'quals': T('Enrolment depends on the legal route of admission (homologation, UNED accreditation, credit transfer); a Spanish bank account is needed for payments.', 'Зачисление зависит от юридического пути (омологация, аккредитация UNED, перезачёт); для оплаты нужен испанский банковский счёт.')},
    documents=[T('Documents for the chosen legal admission route (homologation or UNED accreditation).', 'Документы по выбранному пути (омологация или аккредитация UNED).')],
    platforms=['UFV Candidate Portal'],
    fee={'amount': 80, 'note': T('Admission test fee (€170 for Medicine), non-refundable.', 'Сбор за вступительный тест (€170 для медицины), не возвращается.'), 'source': uf, 'verified': D},
    costs=cost(None, 'not-checked', None, D, None, T('Tuition for the programme was not found on the pages read; the €950 enrolment fee reserves the place.', 'Стоимость программы на прочитанных страницах не найдена; место бронирует взнос €950.')),
    deadlines=[A(D, ROLL_EU, 'rolling', NOFIX_EU, uf, "Bachelor's Degree 's 2027–2028 Admissions Process Is Now Open … We hold admission exams every week", FY,
                 note=T('Weekly admission tests; no closing date is published. International students may have registration extended to 30 October.', 'Вступительные тесты еженедельно; дата закрытия не опубликована. Иностранцам регистрация может продлеваться до 30 октября.'))],
    sources=[(T('International admission from high school', 'Международный приём после школы'), uf)],
    gaps=[T('Tuition; English certificate requirement.', 'Стоимость; требование к сертификату английского.')])

# ---------------------------------------------------------------- Complutense University of Madrid
uc_ = 'https://www.ucm.es/early-admission'
uni('es', 'complutense-university-of-madrid', 'Complutense University of Madrid', 'UCM', T('Madrid', 'Мадрид'), T('Community of Madrid', 'Мадридское сообщество'),
    'public', T('Public university', 'Государственный университет'),
    T('Official undergraduate degrees, mostly taught in Spanish, open to international students through the specific Early Admission procedure for applicants from foreign education systems living outside Spain.',
      'Официальные программы бакалавриата, в основном на испанском, доступны иностранцам через специальную процедуру Early Admission для выпускников иностранных школ, живущих вне Испании.'),
    ['social-sciences', 'economics', 'humanities'],
    {'website': 'https://www.ucm.es/english', 'admissions': uc_, 'international': uc_, 'portal': uc_, 'programs': None, 'cost': None},
    day=D, language='Spanish',
    english={'requirement': 'unknown', 'note': T('Most degrees are taught in Spanish; the Spanish-language requirement was not read on the Early Admission page.', 'Большинство программ на испанском; требование к испанскому на странице Early Admission не прочитано.')},
    academic={'sat': None, 'note': T('Places for the procedure are listed in Annex I of the yearly call.', 'Места по этой процедуре перечислены в Приложении I ежегодного положения.'),
              'quals': T('A qualification equivalent to the Spanish Bachillerato from a non-EU system, an EU or reciprocity system, or the IB/EB; the UCM International Foundation Program (or an equivalent one under agreement) also qualifies.',
                         'Документ, равный испанскому Bachillerato, из системы вне ЕС, ЕС или страны с соглашением, либо IB/EB; подходит и International Foundation Program UCM (или равноценный по соглашению).')},
    documents=[T('Application for a place and the signed declaration (Annex II).', 'Заявка на место и подписанная декларация (Приложение II).')],
    platforms=['UCM Early Admission'],
    costs=cost(None, 'not-checked', None, D, None, T('Fees were not read.', 'Стоимость не прочитана.')),
    deadlines=[P(D, T('Early Admission pre-registration (2026-27)', 'Предрегистрация Early Admission (2026-27)'), 'admission', '2026-04-01', uc_,
                 'Estudiantes Internacionales: Early Admission 2026-27 … Deadline for pre-registration: from 22 January to 1 April 2026.',
                 note=T('The page still shows the 2026-27 call; the 2027-28 dates are not published there yet.', 'Страница всё ещё показывает положение 2026-27; даты 2027-28 там пока не опубликованы.'))],
    sources=[(T('International students: Early Admission', 'Иностранные студенты: Early Admission'), uc_)],
    gaps=[T('2027-28 call; Spanish-language level; fees; which degrees have places.', 'Положение 2027-28; уровень испанского; стоимость; на какие программы есть места.')])

# ---------------------------------------------------------------- Autonomous University of Madrid
am = 'https://www.uam.es/uam/en/internacionales'
am_ea = 'https://www.uam.es/uam/en/admision-grado/early-admission'
am_fs = 'https://www.uam.es/uam/en/admision-sistemas-educativos-extranjeros'
uni('es', 'autonomous-university-of-madrid', 'Autonomous University of Madrid', 'UAM', T('Madrid', 'Мадрид'), T('Community of Madrid', 'Мадридское сообщество'),
    'public', T('Public university', 'Государственный университет'),
    T('Grado en Estudios Internacionales (International Studies) — four years, 240 ECTS, taught in Spanish with some subjects in English, Faculty of Philosophy and Letters; 63 places.',
      'Grado en Estudios Internacionales (международные исследования) — четыре года, 240 ECTS, на испанском с частью предметов на английском, факультет философии и литературы; 63 места.'),
    ['social-sciences'],
    {'website': 'https://www.uam.es/uam/en/inicio', 'admissions': am_ea, 'international': am_ea, 'portal': am_ea, 'programs': am, 'cost': am},
    day=D, language='Spanish',
    english={'requirement': 'unknown',
             'note': T('Spanish at B2 (CEFR) is required from applicants whose country’s official language is not Spanish, except for degrees taught in another language; degrees with their own admission rules also require English at B2.',
                       'От кандидатов из стран, где испанский не официальный, нужен испанский B2 (CEFR), кроме программ на другом языке; для программ с собственными правилами приёма нужен и английский B2.')},
    academic={'sat': None,
              'note': T('Early Admission (Admisión Temprana) for international students; admission becomes final only once studies are completed and all requirements are met. Cut-off grade for 2026-2027: 11.273.',
                        'Ранний приём (Admisión Temprana) для иностранцев; зачисление окончательно только после окончания школы и выполнения всех требований. Проходной балл 2026-2027: 11,273.'),
              'quals': T('Personal residence outside Spain in 2026-2027; the ordinary route for foreign systems goes through UNEDasiss accreditation.', 'Проживание вне Испании в 2026-2027; обычный путь для иностранных систем — через аккредитацию UNEDasiss.')},
    documents=[T('Proof of residence outside Spain.', 'Подтверждение проживания вне Испании.'), T('Spanish B2 certificate (and English B2 where required).', 'Сертификат испанского B2 (и английского B2, где требуется).')],
    platforms=['UAM Early Admission'],
    fee={'amount': 70, 'note': T('Public fee per degree applied for in the Early Admission procedure, non-refundable.', 'Сбор за каждую выбранную программу в процедуре раннего приёма, не возвращается.'), 'source': am_ea, 'verified': D},
    costs=cost(None, 'confirmed', am, D,
               T('First enrolment: €1,015 a year, or €6,823 for non-EU students (extracomunitarios).', 'Первое зачисление: €1 015 в год, для студентов из стран вне ЕС — €6 823.'),
               T('The fee is shown next to the 2026-2027 cut-off grade; its own academic year is not labelled. Living costs are separate.', 'Сумма показана рядом с проходным баллом 2026-2027; учебный год у неё не указан. Проживание отдельно.'),
               tuition=6823, items=[(T('Non-EU first-enrolment fee', 'Плата для студентов вне ЕС, первое зачисление'), 6823)]),
    deadlines=[C(D, T('Early Admission application', 'Заявка на ранний приём'), 'admission', '2027-02-03', am_ea,
                 'Abierto el plazo de solicitud de Admisión Temprana a Grado, curso 2027-2028 … Plazo de presentación de solicitudes: del 1 de diciembre 2026 al 3 de febrero de 2027.', 'explicit-date', FY, None,
                 T('Opens 1 December 2026.', 'Открывается 1 декабря 2026.'))],
    sources=[(T('Grado en Estudios Internacionales', 'Grado en Estudios Internacionales'), am), (T('Early Admission 2027-2028', 'Ранний приём 2027-2028'), am_ea),
             (T('Admission with foreign education systems', 'Приём с иностранным образованием'), am_fs)],
    gaps=[T('The year of the €6,823 fee; number of places in Early Admission.', 'Год суммы €6 823; число мест в раннем приёме.')])

# ---------------------------------------------------------------- University of Granada (route for non-EU school qualifications)
gr = 'https://saap.ugr.es/grados/estudiantes-extranjeros/preuniversitarios-homologables'
gr_info = 'https://www.ugr.es/info/perfiles/futuros-estudiantes/grado-acceso-admision/fuera-union-europea-paises-sin-convenio'
uni('es', 'university-of-granada', 'University of Granada', 'UGR', T('Granada', 'Гранада'), T('Andalusia', 'Андалусия'),
    'public', T('Public university', 'Государственный университет'),
    T('Official undergraduate degrees, taught mainly in Spanish; applicants with a school qualification from a non-EU system without an agreement enter after homologation, either with the PAU or through the “foreign students” phase.',
      'Официальные программы бакалавриата, в основном на испанском; выпускники школ из стран вне ЕС без соглашения поступают после омологации — с экзаменом PAU или через «фазу для иностранцев».'),
    ['social-sciences', 'humanities', 'economics'],
    {'website': 'https://www.ugr.es/en', 'admissions': gr_info, 'international': gr_info, 'portal': gr, 'programs': None, 'cost': gr_info},
    day=D2, language='Spanish',
    english={'requirement': 'not-required', 'note': T('No language certificate is required for access and admission (2026/27 information). All degrees are taught mainly in Spanish, except language degrees and the bilingual degrees in Economics and in Primary Education; the university recommends at least B2 Spanish.',
                                                      'Для поступления языковой сертификат не требуется (информация 2026/27). Все программы идут в основном на испанском, кроме языковых и двуязычных программ по экономике и начальному образованию; вуз рекомендует испанский не ниже B2.')},
    academic={'sat': None,
              'note': T('Two routes: with the PAU (through UNEDasiss, in Spain or abroad), which gives access to all places in the ordinary phase; or without the PAU through the “Fase de Extranjeros” (for those who finished school abroad after 1 January 2023 — the rule for 2026/2027, updated each year) and the extraordinary phase for vacant places.',
                        'Два пути: с PAU (через UNEDasiss, в Испании или за рубежом) — доступ ко всем местам в основной фазе; или без PAU через «Fase de Extranjeros» (для окончивших школу за рубежом после 1 января 2023 — правило 2026/2027, меняется ежегодно) и дополнительную фазу на свободные места.'),
              'quals': T('Homologation of the school qualification is mandatory; a provisional place can be requested with the homologation receipt, and the final credential must be presented during the first year.',
                         'Омологация школьного документа обязательна; временное место можно получить по квитанции о подаче на омологацию, окончательный документ нужно представить в течение первого курса.')},
    documents=[T('Homologation of the school qualification (or the application receipt).', 'Омологация школьного документа (или квитанция о подаче).'), T('UNEDasiss accreditation if taking the PAU route.', 'Аккредитация UNEDasiss при пути через PAU.')],
    platforms=['UGR pre-enrolment', 'UNEDasiss'],
    costs=cost('2026–2027', 'previous-cycle', gr_info, D2,
               T('2026/27: €12.62 per ECTS credit at first enrolment — €757.20 for a usual 60-credit first year, the same for Spanish and international students.',
                 '2026/27: €12,62 за кредит ECTS при первом зачислении — €757,20 за обычный первый курс из 60 кредитов, одинаково для испанских и иностранных студентов.'),
               T('Prices are set each year by the regional government of Andalusia, usually in July. Repeated credits cost more (€25.25 the second time). An administrative fee of about €64.80 is charged in the first year. Payment in two instalments is possible. Living costs are separate.',
                 'Цены каждый год устанавливает правительство Андалусии, обычно в июле. Повторные кредиты дороже (€25,25 во второй раз). В первый год берётся административный сбор около €64,80. Можно платить в два взноса. Проживание отдельно.'),
               tuition=757.2, items=[(T('60 ECTS at €12.62, first enrolment 2026/27', '60 ECTS по €12,62, первое зачисление 2026/27'), 757.2)]),
    deadlines=[],
    sources=[(T('Admission from countries outside the EU without agreements (2026/27)', 'Приём из стран вне ЕС без соглашений (2026/27)'), gr_info),
             (T('Admission with homologable pre-university studies', 'Приём с омологируемым школьным образованием'), gr)],
    gaps=[T('A named degree taught in English; 2027/2028 dates and places in the foreign-students phase (published by the Andalusian single district); 2027/28 prices.',
            'Конкретная программа на английском; даты и места фазы для иностранцев 2027/2028 (публикует единый округ Андалусии); цены 2027/28.')])

# ---------------------------------------------------------------- University of Valencia (replaces University of Barcelona: its site is behind an automated access check)
vl = 'https://www.uv.es/uvweb/college/en/undergraduate-studies/admission/non-eu-secondary-school-certificate-1285846510741.html'
vl_eco = 'https://www.uv.es/uvweb/college/en/undergraduate-studies/undergraduate-studies-/degree-programmes-offered/degree-economics-1285846094474/Titulacio.html?id=1285847455792'
vl_fee = 'https://www.uv.es/uvweb/college/en/undergraduate-studies/enrolment/fees-exemptions-1285846107112.html'
uni('es', 'university-of-valencia', 'University of Valencia', 'UV', T('Valencia', 'Валенсия'), T('Valencian Community', 'Валенсийское сообщество'),
    'public', T('Public university', 'Государственный университет'),
    T('Degree in Economics — four years, 240 ECTS, 210 places, taught in Spanish and Valencian at the Faculty of Economics (part of the degree can be studied in English); applicants with a non-EU school certificate enter through homologation, UNEDasiss accreditation and the joint pre-enrolment of the five Valencian public universities.',
      'Degree in Economics — четыре года, 240 ECTS, 210 мест, на испанском и валенсийском на экономическом факультете (часть программы можно пройти на английском); выпускники школ вне ЕС поступают через омологацию, аккредитацию UNEDasiss и общую предварительную регистрацию пяти государственных университетов Валенсии.'),
    ['economics'],
    {'website': 'https://www.uv.es/', 'admissions': vl, 'international': vl, 'portal': vl, 'programs': vl_eco, 'cost': vl_eco},
    day=D2, language='Spanish and Valencian',
    english={'requirement': 'unknown', 'note': T('Language requirements are listed per degree in a separate document (“degrees with special conditions”) that was not read.', 'Языковые требования указаны для каждой программы в отдельном документе («программы с особыми условиями»), который не читался.')},
    academic={'sat': None,
              'note': T('UNEDasiss issues an access certificate with an entrance grade (5–6 points on its own); optional Specific Competence Tests (PCE, 4–6 subjects, usually registration in February and exams in May) can raise it to 14 points. Places are assigned by grade in the joint pre-enrolment; results usually in mid-July.',
                        'UNEDasiss выдаёт сертификат доступа с проходным баллом (сам по себе 5–6 баллов); дополнительные тесты PCE (4–6 предметов, обычно запись в феврале и экзамены в мае) поднимают его до 14. Места распределяются по баллу в общей предрегистрации; результаты обычно в середине июля.'),
              'quals': T('Official recognition (homologation) requested first, then the UNEDasiss certification of completed pre-university studies.', 'Сначала запрос на омологацию, затем сертификат UNEDasiss об окончании школы.')},
    documents=[T('Homologation request and UNEDasiss access certificate.', 'Запрос на омологацию и сертификат доступа UNEDasiss.'), T('Apostilled or legalised documents with official translation.', 'Документы с апостилем или легализацией и официальным переводом.')],
    platforms=['Valencian pre-enrolment', 'UNEDasiss'],
    costs=cost(None, 'not-published', vl_eco, D2, None,
               T('The degree page lists a first-enrolment price of €12.79 per credit and €25.58 per credit for non-EU students from abroad, but does not say which academic year it applies to, so no yearly figure is shown. Prices are set each year by the Generalitat Valenciana (Decree 122/2026 amending Decree 101/2024); non-EU students are treated as non-resident until they prove residence in Spain.',
                 'На странице программы указана цена первого зачисления €12,79 за кредит и €25,58 за кредит для студентов из стран вне ЕС, но не сказано, к какому учебному году она относится, поэтому годовая сумма не показана. Цены каждый год устанавливает Generalitat Valenciana (Decreto 122/2026, изменяющий Decreto 101/2024); студенты вне ЕС считаются нерезидентами, пока не подтвердят проживание в Испании.')),
    deadlines=[],
    sources=[(T('Degree in Economics', 'Degree in Economics'), vl_eco),
             (T('Admission with a non-EU secondary school certificate', 'Приём с аттестатом из страны вне ЕС'), vl),
             (T('Fees and exemptions', 'Оплата и льготы'), vl_fee)],
    gaps=[T('The academic year of the per-credit prices; how much of the Economics degree is taught in English; 2027/2028 pre-enrolment dates.',
            'Учебный год цен за кредит; какая часть программы по экономике идёт на английском; даты предрегистрации 2027/2028.')])

COUNTRY['es'] = {'overview': T('Fifteen universities, each described through one named bachelor’s route. Private universities often teach fully in English with their own tests; public universities teach mainly in Spanish and admit non-EU school leavers through homologation and UNEDasiss.',
                               'Пятнадцать университетов, у каждого описан один конкретный маршрут бакалавриата. Частные вузы часто учат полностью на английском и проводят свои тесты; государственные учат в основном на испанском и принимают выпускников школ вне ЕС через омологацию и UNEDasiss.')}

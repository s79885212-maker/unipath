# -*- coding: utf-8 -*-
# China: awards and English-taught routes, read on 25 December 2026 (executed inside tools/europe_expansion.py
# after china_expansion_cn.py). Every award is a separate entry with its own source; the largest award is shown
# only where the university itself states what is covered. The embassy-run Chinese Government Scholarship (Type A)
# is itemised only for universities whose own page itemises it.

D2 = '2026-12-25'
CN = {x['id']: x for x in PLAN['cn']}

SAT_NO = ('No SAT or ACT is asked for: the test every applicant takes is the CSCA, China’s national entrance test for international bachelor applicants. ',
          'SAT и ACT не требуются: все абитуриенты сдают CSCA — национальный вступительный тест Китая для иностранцев на бакалавриат. ')
SAT_LABEL = T('CSCA test required — SAT/ACT not needed', 'Нужен тест CSCA — SAT/ACT не требуется')
SAT_ALT = T('CSCA, SAT, ACT or another accepted result', 'CSCA, SAT, ACT или другой принимаемый результат')
IELTS_ZH = T('Not needed — taught in Chinese (HSK)', 'Не нужен — обучение на китайском (HSK)')
EMB = T('Set by the sending authority in each country (usually between November and April)', 'Устанавливает направляющая организация каждой страны (обычно с ноября по апрель)')
CSC_NAME = T('Chinese Government Scholarship (CSC, Type A)', 'Стипендия правительства Китая (CSC, Type A)')
CSC_FULL = T('Tuition, housing, medical insurance and a monthly living allowance', 'Обучение, жильё, медицинская страховка и ежемесячные выплаты на жизнь')
CSC_CARD = T('Chinese Government Scholarship', 'Стипендия правительства Китая')
CSC_NOT_ITEMISED = T('Coverage is set by the China Scholarship Council; the page read here does not itemise it', 'Покрытие определяет China Scholarship Council; на прочитанной странице оно не расписано')
CSC_APP = T('Through the Chinese embassy or another sending authority in your country, naming this university as the first choice.', 'Через посольство Китая или другую направляющую организацию в вашей стране, указав этот университет первым выбором.')
AUTO = T('No separate application: every admitted applicant is considered.', 'Отдельная заявка не нужна: рассматривают всех зачисленных.')
TICK = T('Choose the scholarship in the online admission application.', 'Отметьте стипендию в онлайн-заявке на поступление.')
ADMITTED = T('International applicants admitted to a bachelor’s programme', 'Иностранцы, зачисленные на бакалавриат')


def plus(a, b):
    return T(a['en'].rstrip() + ' ' + b['en'], a['ru'].rstrip() + ' ' + b['ru'])


def pre(pair, t):
    return T(pair[0] + t['en'], pair[1] + t['ru'])


def aw(aid, name, amount, elig, src, app=AUTO, basis='merit', renew=None, note=None, when=None, auto=False, day=D2, year='2027', status=None):
    """One award. when: a deadline sentence shown as stated; auto: considered with the admission application."""
    a = {'id': aid, 'category': 'scholarship', 'name': name, 'amount': amount, 'eligibility': elig, 'basis': basis, 'deadline': when,
         'application': app, 'renewable': renew, 'note': note, 'internationalEligible': True, 'firstYearEligible': True,
         'entryTerm': 'Autumn', 'entryYear': year, 'source': src, 'verified': day}
    if auto:
        a['deadlineScope'] = 'no-separate-application'
    elif when:
        a['deadlineScope'] = 'as-stated'
    if status:
        a['status'] = status
    return a


def csc(uid, src, itemised=None, elig=None, when=EMB, app=CSC_APP, note=None):
    return dict(aw(uid + '-csc-a', CSC_NAME, itemised or CSC_NOT_ITEMISED, elig or T('Non-Chinese citizens put forward by the sending authority of their country', 'Граждане других стран, которых представляет направляющая организация их страны'), src,
              app=app, basis='external', when=when, note=note), cardLabel=CSC_CARD)


def grants(uid, awards, top=None, covers=None, note=None, tiers=None, renew=None, renew_note=None, compete=None, page=None, quote=None, test=None):
    """Attach the awards; `top` names the largest award whose coverage the page itself lists."""
    x = CN[uid]
    x['merit'] = awards
    x['links'] = dict(x['links'], scholarships=page or awards[0]['source'])
    for a in awards:
        if not any(s['url'] == a['source'] for s in x['sources']):
            x['sources'].append({'label': T('Scholarship page', 'Страница о стипендиях'), 'url': a['source'], 'verified': a['verified']})
    if top:
        a = [i for i in awards if i['id'] == top][0]
        c = {'tuition': None, 'housing': None, 'meals': False, 'insurance': None, 'books': None, 'stipend': None}
        c.update(covers)
        f = {'available': True, 'internationalEligible': True, 'basis': a['basis'], 'covers': c, 'renewable': renew if renew is not None else a['renewable'],
             'renewalConditions': renew_note, 'competitiveness': compete, 'howToApply': a['application'], 'note': note, 'tiers': tiers, 'testRequirement': test,
             'id': a['id'], 'category': a['category'], 'entryTerm': a['entryTerm'], 'entryYear': a['entryYear'], 'deadline': a['deadline'],
             'source': a['source'], 'detailsSource': a['source'], 'detailsVerified': a['verified'], 'verified': a['verified']}
        if quote:
            f.update({'quote': quote, 'quoteSource': a['source']})
        for k in ('deadlineScope', 'status'):
            if k in a:
                f[k] = a[k]
        x['fullRide'] = f


def due(uid, aid, iso, name=None, src=None, quote=None, time=None, applies=SCH_APPL, day=D2):
    """Link an award to its dated round: reuse the round already on the record or add one."""
    x = CN[uid]
    r = next((d for d in x['deadlines'] if d['kind'] == 'scholarship' and d['dateISO'] == iso and not d.get('awardId')), None)
    if r is None:
        if time:
            bjt(iso, time)
        r = C(day, name, 'scholarship', iso, src, quote, 'explicit-date', applies, None, None, time, BJ if time else None)
        x['deadlines'].append(r)
    elif name:
        r['name'] = name
    r['awardId'], r['awardCategory'] = aid, 'scholarship'


def en_route(uid, label, fields, ielts, note, sources, *, ie_sections=None, toefl=None, toefl_new=None, toefl_sections=None, other=None, waiver=None,
             sat='not-applicable', sat_note=None, quals=None, docs=(), entry=E27, variant=None, req='required-unless-exempt', local=(), route_note=None, rid='english-taught', day=D2):
    x = CN[uid]
    sc = []
    if toefl is not None:
        sc.append({'period': 'pre2026' if toefl_new is not None else 'legacy', 'min': toefl, 'sections': toefl_sections or {}})
    if toefl_new is not None:
        sc.append({'period': 'post2026', 'min': toefl_new, 'sections': {}})
    r = {'id': uid + '-' + rid, 'label': label, 'language': 'en', 'kind': 'direct', 'level': 'bachelor', 'applicant': 'international-first-year',
         'programmeIds': list(fields), 'applicability': entry,
         'english': {'requirement': req, 'note': note, 'waiver': waiver, 'alternatives': other,
                     'ielts': {'accepted': True, 'variant': variant or 'IELTS; variant not stated in this source', 'min': ielts, 'sections': ie_sections or {}, 'role': 'admission'},
                     'toefl': {'accepted': True, 'scales': sc}},
         'academic': {'satPolicy': sat, 'entryRequirements': quals, 'note': sat_note}, 'localLanguage': list(local), 'documents': list(docs),
         'sources': [{'label': a, 'url': b, 'verified': day} for a, b in sources], 'note': route_note}
    x.setdefault('moreRoutes', []).append(r)
    for a, b in sources:
        if not any(s['url'] == b for s in x['sources']):
            x['sources'].append({'label': a, 'url': b, 'verified': day})


def english(uid, note, ielts=None, toefl=None, card=None, fields=None, taught=None):
    x = CN[uid]
    e = x['english']
    e['ielts'].update({'min': ielts, 'note': note, 'cardLabel': card})
    e['toefl'].update({'min': toefl, 'note': note})
    e['note'] = note
    if x['route']:
        x['route']['english']['note'] = T('This is the Chinese-taught route: it asks for HSK, not IELTS or TOEFL.', 'Это маршрут на китайском: для него нужен HSK, а не IELTS или TOEFL.')
    if fields is not None:
        x['englishTaughtPrograms'] = list(fields)
        for f in fields:
            if f not in x['fields']:
                x['fields'].append(f)
        x['languageOfInstruction'] = T('Chinese and English', 'Китайский и английский')
    if taught:
        x['englishTaughtAny'] = True


def card_min(v):
    return T('Min %s — English-taught programmes' % v, 'От %s — программы на английском' % v)


CSCA_EN = T(SAT_NO[0] + 'Applicants to English-taught programmes take it in English.', SAT_NO[1] + 'Абитуриенты программ на английском сдают его на английском.')
CSCA_PLAIN = T(SAT_NO[0].strip(), SAT_NO[1].strip())
NATIVE = T('Native speakers of English are exempt.', 'Носители английского освобождены.')

# --- SAT/ACT statement on every record -----------------------------------------------------------------------
for _u, _x in CN.items():
    _alt = _x['academic']['sat']['policy'] == 'required-alternatives'
    _x['academic']['sat'].update({'label': SAT_ALT if _alt else SAT_LABEL, 'cardLabel': SAT_ALT if _alt else SAT_LABEL})
    if not _alt:
        _n = _x['academic']['sat']['note']
        _n = CSCA_PLAIN if _n is CSCA_ACAD else pre(SAT_NO, _n)
        _x['academic']['sat']['note'] = _x['academic']['act']['note'] = _n
        if _x['route']:
            _x['route']['academic']['note'] = _n
    if not _x['english']['ielts'].get('min'):
        _x['english']['ielts']['cardLabel'] = IELTS_ZH

# --- Tsinghua ------------------------------------------------------------------------------------------------
th_s = 'https://international.join-tsinghua.edu.cn/Admission1/Freshmen_Scholarships1.htm'
grants('tsinghua-university', [
    aw('thu-freshmen', T('Tsinghua International Undergraduate Freshmen Scholarship', 'Стипендия первокурсника Tsinghua (International Undergraduate Freshmen Scholarship)'),
       T('Full, half or partial tuition for the first year', 'Полная, половинная или частичная оплата обучения за первый год'),
       T('Outstanding international freshmen; about 45% of the 2026 international freshmen received it', 'Сильные иностранные первокурсники; в 2026 году её получили около 45% иностранных первокурсников'), th_s,
       app=T('Apply for it in the Tsinghua application system.', 'Подайте заявку в системе Tsinghua.'), renew=False, when=T('With the admission application', 'Вместе с заявкой на поступление'),
       note=T('Freshmen scholarships are mutually exclusive: only one can be held.', 'Стипендии первокурсников не совмещаются: можно получать только одну.')),
    csc('thu', th_s, when=T('Usually November 2026 – April 2027, depending on the country', 'Обычно ноябрь 2026 – апрель 2027, зависит от страны'))],
    top='thu-freshmen', covers={'tuition': True, 'housing': False}, tiers=T('Full, half or partial first-year tuition.', 'Полная, половинная или частичная оплата первого года.'),
    note=T('The full-tuition level is for the first year only; later years are not promised.', 'Полная оплата обучения даётся только на первый год; следующие годы не обещаны.'),
    test=T('Awarded on the admission application: CSCA, SAT, ACT, A-Level, AP or IB results.', 'Присуждают по заявке на поступление: результаты CSCA, SAT, ACT, A-Level, AP или IB.'), compete=T('About 45% of the 2026 international freshmen received one of the levels; the share with full tuition is not published.', 'Один из уровней получили около 45% иностранных первокурсников 2026 года; доля с полной оплатой не опубликована.'))
english('tsinghua-university', CN['tsinghua-university']['english']['note'], card=T('IELTS or TOEFL required — no minimum on the page', 'Нужен IELTS или TOEFL — минимум на странице не указан'))
en_route('tsinghua-university', T('English-taught programmes (Zijing College, Zhishan PES, Tsinghua–CUHK economics) — autumn 2027', 'Программы на английском (Zijing College, Zhishan PES, экономика Tsinghua–CUHK) — осень 2027'),
         ['engineering', 'social-sciences', 'economics'], None,
         T('Applicants whose native language is not English submit an official test result (TOEFL, IELTS or other). The eligibility page prints no minimum score.', 'Те, для кого английский не родной, подают официальный результат (TOEFL, IELTS или другой). Минимальный балл на странице требований не указан.'),
         [(T('Eligibility', 'Кто может подать'), th_el)], waiver=NATIVE, sat='required-alternatives',
         sat_note=T('Submit CSCA results or another recognised test: SAT, ACT, A-Level, AP or IB.', 'Подайте CSCA или другой признанный тест: SAT, ACT, A-Level, AP или IB.'), quals=CN['tsinghua-university']['academic']['internationalQualifications'])

# --- Peking --------------------------------------------------------------------------------------------------
grants('peking-university', [
    aw('pku-beijing', T('Beijing Government Scholarship for International Students', 'Стипендия правительства Пекина для иностранных студентов'),
       T('Type A: tuition, housing, medical insurance and a monthly living allowance; Type B: tuition, housing and insurance; Type C: tuition and insurance', 'Type A: обучение, жильё, медицинская страховка и ежемесячные выплаты; Type B: обучение, жильё и страховка; Type C: обучение и страховка'),
       ADMITTED, pk, auto=True),
    aw('pku-freshman', T('Peking University Freshman Scholarship', 'Стипендия первокурсника Пекинского университета'),
       T('Full or partial tuition, medical insurance and a monthly living allowance', 'Полная или частичная оплата обучения, медицинская страховка и ежемесячные выплаты'), ADMITTED, pk, auto=True),
    csc('pku', pk, CSC_FULL, T('Applicants with a valid CSCA score who are put forward by the sending authority of their country', 'Кандидаты с действующим результатом CSCA, которых представляет направляющая организация их страны'))],
    top='pku-beijing', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True},
    tiers=T('Type A, Type B and Type C — only Type A includes the living allowance.', 'Type A, Type B и Type C — выплаты на жизнь есть только в Type A.'),
    note=T('The guide does not state the monthly amount, the number of places or the duration. Every scholarship holder takes part in a yearly review.', 'Руководство не указывает сумму выплат, число мест и срок. Все стипендиаты проходят ежегодную проверку.'),
    compete=T('Awarded on merit after a comprehensive evaluation; the number of awards is not published.', 'Присуждают лучшим по итогам общей оценки; число стипендий не опубликовано.'),
    quote='A类：免除学费、提供住宿、提供医疗保险，并按月发放生活费。')

# --- Fudan ---------------------------------------------------------------------------------------------------
fe = 'https://iso.fudan.edu.cn/33/8a/c52157a799626/page.htm'
fe_list = 'https://iso.fudan.edu.cn/33/85/c52157a799621/page.htm'
fe_info = 'https://iso.fudan.edu.cn/33/84/c52157a799620/page.htm'
fudan = CN['fudan-university']
grants('fudan-university', [
    aw('fudan-shanghai', T('Shanghai Government Scholarship', 'Стипендия правительства Шанхая'),
       T('Type A: tuition, a free dormitory or housing subsidy, medical insurance and CN¥2,500 a month; Type B: tuition and medical insurance', 'Type A: обучение, бесплатное общежитие или субсидия на жильё, медицинская страховка и CN¥2 500 в месяц; Type B: обучение и медицинская страховка'),
       T('Admitted applicants of Chinese-taught and English-taught programmes', 'Зачисленные на программы на китайском и на английском'), fe, auto=True),
    aw('fudan-isa', T('Fudan University International Students’ Scholarship', 'Стипендия Fudan для иностранных студентов'), T('Tuition for the first year', 'Оплата обучения за первый год'),
       T('Admitted applicants of Chinese-taught and English-taught programmes', 'Зачисленные на программы на китайском и на английском'), fe, auto=True, renew=False),
dict(aw('fudan-dean', T('Dean’s Scholarship, School of Economics', 'Стипендия декана, Школа экономики'), T('Up to half of the tuition paid', 'До половины уплаченной стоимости обучения'),
       T('Current students of the English-taught economics (UIPE) and international trade (UIPI) programmes', 'Уже обучающиеся на программах экономики (UIPE) и международной торговли (UIPI) на английском'), fe_info,
       app=T('Awarded at the end of each academic year, mainly on academic results.', 'Присуждают в конце каждого учебного года, в основном по успеваемости.'), when=T('End of each academic year', 'Конец каждого учебного года')), firstYearEligible=False),
    csc('fudan', fd, elig=T('Applicants to Chinese-taught programmes put forward by the sending authority of their country', 'Кандидаты на программы на китайском, которых представляет направляющая организация их страны'))],
    top='fudan-shanghai', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True},
    tiers=T('Type A (with housing and CN¥2,500 a month) and Type B (tuition and insurance).', 'Type A (с жильём и CN¥2 500 в месяц) и Type B (обучение и страховка).'),
    note=T('Results are sent by email from July 2027. The number of awards and the renewal rules are not stated in the 2027 guide.', 'Результаты присылают по почте с июля 2027. Число стипендий и условия продления в руководстве 2027 не указаны.'),
    compete=T('Merit-based: Fudan compares all admitted applicants.', 'По заслугам: Fudan сравнивает всех зачисленных.'), quote='Stipend: 2,500RMB/month')
english('fudan-university', T('English-taught programmes: IELTS 6.5, TOEFL iBT 90 (4.5 on the scale used since 21 January 2026), Duolingo 110 or PTE Academic 61. Chinese-taught programmes ask for HSK instead.',
                              'Программы на английском: IELTS 6.5, TOEFL iBT 90 (4.5 по шкале, действующей с 21 января 2026), Duolingo 110 или PTE Academic 61. Для программ на китайском вместо этого нужен HSK.'),
        6.5, 90, card_min('6.5'), ['economics', 'business', 'social-sciences', 'data-science', 'computer-science', 'medicine'])
fudan['programme'] = fudan['description'] = plus(fudan['programme'], T('Seven more degrees are taught in English: global governance, economics, international trade, fintech, data science, artificial intelligence and medicine (MBBS).',
    'Ещё семь программ — на английском: глобальное управление, экономика, международная торговля, финтех, наука о данных, искусственный интеллект и медицина (MBBS).'))
en_route('fudan-university', T('English-taught bachelor’s programmes (7) — autumn 2027', 'Программы бакалавриата на английском (7) — осень 2027'), ['economics', 'business', 'social-sciences', 'data-science', 'computer-science', 'medicine'], 6.5,
         T('Test results are valid for two years.', 'Результаты тестов действуют два года.'), [(T('2027 English-taught admission guide', 'Руководство 2027 по программам на английском'), fe), (T('2027 English-taught programmes and fees', 'Программы на английском и стоимость 2027'), fe_list)],
         toefl=90, toefl_new=4.5, other=T('Duolingo English Test 110 or PTE Academic 61 are accepted instead.', 'Вместо них принимают Duolingo English Test 110 или PTE Academic 61.'),
         waiver=T('Native speakers of English and graduates of a high school taught fully in English are exempt.', 'Освобождены носители английского и выпускники школ с обучением полностью на английском.'),
         sat_note=T(SAT_NO[0] + 'English-taught programmes require its English version: mathematics for global governance, economics, trade and fintech; mathematics and physics for data science; mathematics, physics and chemistry for medicine. SAT, ACT, AP, IB or A-Level results may be uploaded as extra evidence. Shortlisted applicants are interviewed.',
                    SAT_NO[1] + 'Для программ на английском нужна его английская версия: математика — для глобального управления, экономики, торговли и финтеха; математика и физика — для науки о данных; математика, физика и химия — для медицины. SAT, ACT, AP, IB или A-Level можно приложить дополнительно. Отобранных кандидатов приглашают на собеседование.'),
         quals=fudan['academic']['internationalQualifications'], docs=[T('Two recommendation letters.', 'Два рекомендательных письма.')])
_c = fudan['costs']
_c['headline'] = plus(_c['headline'], T('English-taught programmes 2027: CN¥100,000 a year (global governance, economics, international trade), CN¥108,000 (fintech), CN¥120,000 (data science), CN¥140,000 (artificial intelligence), CN¥75,000 (MBBS, six years).',
    'Программы на английском 2027: CN¥100 000 в год (глобальное управление, экономика, международная торговля), CN¥108 000 (финтех), CN¥120 000 (наука о данных), CN¥140 000 (искусственный интеллект), CN¥75 000 (MBBS, шесть лет).'))
_c['items'] += [dict(label=a, amount=b, group='tuition') for a, b in [
    (T('English-taught: global governance, economics, international trade', 'На английском: глобальное управление, экономика, международная торговля'), 100000), (T('English-taught: fintech', 'На английском: финтех'), 108000),
    (T('English-taught: data science', 'На английском: наука о данных'), 120000), (T('English-taught: artificial intelligence', 'На английском: искусственный интеллект'), 140000), (T('English-taught: MBBS', 'На английском: MBBS'), 75000)]]
_c['breakdown']['tuitionText'] = T('CN¥23,000–42,000 a year in Chinese, CN¥75,000–140,000 in English', 'CN¥23 000–42 000 в год на китайском, CN¥75 000–140 000 на английском')
fudan['annualCost'] = {'min': 23000, 'max': 140000, 'note': T('Chinese-taught CN¥23,000–42,000; English-taught CN¥75,000–140,000', 'На китайском CN¥23 000–42 000; на английском CN¥75 000–140 000')}
fudan['deadlines'] += [C(D2, T('English-taught programmes — round 1', 'Программы на английском — раунд 1'), 'round-1', '2027-02-26', fe, 'Round 1: December 1, 2026 – February 26, 2027'),
                       C(D2, T('English-taught programmes — round 2', 'Программы на английском — раунд 2'), 'round-2', '2027-04-15', fe, 'Round 2: April 1 – April 15, 2027')]
fudan['gaps'] = [T('How many scholarships are awarded; the CSCA subjects of the artificial intelligence programme (the table cell is merged with data science).', 'Сколько стипендий присуждают; предметы CSCA для программы по искусственному интеллекту (ячейка таблицы объединена с наукой о данных).')]

# --- Shanghai Jiao Tong --------------------------------------------------------------------------------------
sj_s = 'https://en.sjtu.edu.cn/study-sjtu/prospective/scholarships/62'
sj_en = 'https://en.sjtu.edu.cn/study-sjtu/prospective/degree-programs/856'
sj_ai = 'https://en.sjtu.edu.cn/study-sjtu/prospective/degree-programs/914'
sj_cs = 'https://en.sjtu.edu.cn/study-sjtu/prospective/degree-programs/863'
sjtu = CN['shanghai-jiao-tong-university']
grants('shanghai-jiao-tong-university', [
    aw('sjtu-en', T('SJTU Scholarship — English-taught programmes', 'Стипендия SJTU — программы на английском'),
       T('First class: tuition, CN¥2,500 a month for living, CN¥1,100 a month for housing and insurance; second class: 50% of tuition, CN¥1,100 a month for housing and insurance; third class: 25% of tuition and insurance', 'Первая категория: обучение, CN¥2 500 в месяц на жизнь, CN¥1 100 в месяц на жильё и страховка; вторая: 50% обучения, CN¥1 100 в месяц на жильё и страховка; третья: 25% обучения и страховка'),
       T('Applicants admitted to an English-taught programme who hold no other scholarship', 'Зачисленные на программу на английском, у которых нет другой стипендии'), sj_s, auto=True, renew=True, note=T('Awarded for four years.', 'Даётся на четыре года.')),
    aw('sjtu-zh', T('SJTU Scholarship — Chinese-taught programmes', 'Стипендия SJTU — программы на китайском'),
       T('First class: tuition, CN¥2,500 a month for living, a housing subsidy and insurance; second class: tuition, CN¥1,100 a month for housing and insurance; third class: CN¥1,100 a month for housing and insurance', 'Первая категория: обучение, CN¥2 500 в месяц на жизнь, субсидия на жильё и страховка; вторая: обучение, CN¥1 100 в месяц на жильё и страховка; третья: CN¥1 100 в месяц на жильё и страховка'),
       T('Applicants admitted to a Chinese-taught programme who hold no other scholarship', 'Зачисленные на программу на китайском, у которых нет другой стипендии'), sj_s,
       app=T('Click “Apply for scholarship” in the online application form.', 'Нажмите «Apply for scholarship» в онлайн-заявке.'), renew=True, when=T('With the admission application', 'Вместе с заявкой на поступление'),
       note=T('The Shanghai Government Scholarship is part of this award; no separate application is needed.', 'Стипендия правительства Шанхая входит в эту награду; отдельная заявка не нужна.')),
    csc('sjtu', 'https://en.sjtu.edu.cn/study-sjtu/prospective/scholarships/60')],
    top='sjtu-en', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True},
    tiers=T('First, second and third class, for English-taught and for Chinese-taught programmes.', 'Первая, вторая и третья категории — отдельно для программ на английском и на китайском.'), renew_note=T('Period: four years.', 'Срок: четыре года.'),
    note=T('Housing is paid as a subsidy of CN¥1,100 a month, which may not cover the whole rent.', 'Жильё оплачивают субсидией CN¥1 100 в месяц — она может не покрыть всю аренду.'),
    compete=T('Decided on a comprehensive ranking of academic and interview results; announced with admission.', 'Решают по общему рейтингу учёбы и собеседования; объявляют вместе с зачислением.'),
    quote='Covers tuition, living allowance (2,500 CNY per month), accommodation subsidy (1,100 CNY per month), insurance')
_sf = ['engineering', 'computer-science', 'data-science', 'business', 'law', 'social-sciences']
english('shanghai-jiao-tong-university', T('English-taught programmes: IELTS 6.0 (artificial intelligence 6.5), TOEFL iBT 90 (4.5 on the scale used since 21 January 2026) or Duolingo 120. Chinese-taught applicants also send English proof, with no stated minimum.',
    'Программы на английском: IELTS 6.0 (искусственный интеллект — 6.5), TOEFL iBT 90 (4.5 по шкале, действующей с 21 января 2026) или Duolingo 120. Абитуриенты программ на китайском тоже подают подтверждение английского, минимум не указан.'), 6, 90, card_min('6.0'), _sf)
sjtu['programme'] = sjtu['description'] = plus(sjtu['programme'], T('SJTU also lists more than twenty bachelor’s programmes taught in English, from engineering, computer science and artificial intelligence to business, law and communication.',
    'SJTU также указывает больше двадцати программ бакалавриата на английском — от инженерии, информатики и искусственного интеллекта до бизнеса, права и коммуникаций.'))
en_route('shanghai-jiao-tong-university', T('English-taught bachelor’s programmes — autumn 2027', 'Программы бакалавриата на английском — осень 2027'), _sf, 6,
         T('Artificial Intelligence asks for IELTS 6.5; the other programme pages read ask for 6.0.', 'Программа Artificial Intelligence требует IELTS 6.5; остальные прочитанные страницы — 6.0.'),
         [(T('English-taught programmes', 'Программы на английском'), sj_en), (T('Computer Science (2027 requirements)', 'Computer Science (требования 2027)'), sj_cs), (T('Artificial Intelligence (2027 requirements)', 'Artificial Intelligence (требования 2027)'), sj_ai)],
         toefl=90, toefl_new=4.5, other=T('Duolingo English Test 120 is accepted instead.', 'Вместо них принимают Duolingo English Test 120.'),
         waiver=T('Most programme pages exempt applicants with SAT Reading and Writing 650+, ACT Reading and English 27+ each, or recent long study in a listed English-speaking country.', 'Большинство страниц программ освобождает при SAT Reading and Writing от 650, ACT Reading и English от 27 каждый или после недавней долгой учёбы в англоязычной стране из списка.'),
         sat='optional', sat_note=T('A CSCA score in mathematics is required and can arrive by 30 June 2027. SAT, ACT, A-Level or IB results may be sent first for review, but they do not replace the CSCA.', 'Нужен результат CSCA по математике, его можно дослать до 30 июня 2027. SAT, ACT, A-Level или IB можно отправить для первичного рассмотрения, но CSCA они не заменяют.'),
         quals=sjtu['academic']['internationalQualifications'], docs=[T('Applications start in the Common Application; the SJTU portal follows after the first review.', 'Заявку начинают в Common Application; портал SJTU — после первичной проверки.')])
_c = sjtu['costs']
_c['headline'] = plus(_c['headline'], T('English-taught programmes: CN¥100,000–198,000 a year on the programme pages read (computer science CN¥150,000, artificial intelligence CN¥198,000); the rates are still being filed with the authorities.',
    'Программы на английском: CN¥100 000–198 000 в год на прочитанных страницах (информатика — CN¥150 000, искусственный интеллект — CN¥198 000); ставки ещё регистрируют в ведомствах.'))
_c['items'] = [dict(label=T('Chinese-taught programmes', 'Программы на китайском'), amount=50000, group='tuition'), dict(label=T('English-taught: civil engineering, marine science', 'На английском: гражданское строительство, морские науки'), amount=100000, group='tuition'),
               dict(label=T('English-taught: aerospace, communication', 'На английском: аэрокосмическая инженерия, коммуникации'), amount=120000, group='tuition'), dict(label=T('English-taught: computer science, robotics, business, law and others', 'На английском: информатика, робототехника, бизнес, право и другие'), amount=150000, group='tuition'),
               dict(label=T('English-taught: artificial intelligence', 'На английском: искусственный интеллект'), amount=198000, group='tuition')]
_c['breakdown']['tuitionText'] = T('CN¥50,000 a year in Chinese, CN¥100,000–198,000 in English', 'CN¥50 000 в год на китайском, CN¥100 000–198 000 на английском')
sjtu['annualCost'] = {'min': 50000, 'max': 198000, 'note': T('Chinese-taught CN¥50,000; English-taught CN¥100,000–198,000', 'На китайском CN¥50 000; на английском CN¥100 000–198 000')}
sjtu['deadlines'].append(C(D2, T('English-taught programmes — application deadline (most programmes)', 'Программы на английском — срок подачи (большинство программ)'), 'regular', '2027-05-31', sj_cs, '0:00, January 8 – 23:59, May 31, 2027 (Beijing Time, GMT+8)', time='23:59', tz=BJ,
                              note=T('Opens 8 January 2027. Some close earlier: materials science on 31 March, civil engineering and robotics on 30 April 2027 — check the programme page.', 'Открывается 8 января 2027. Некоторые закрываются раньше: материаловедение — 31 марта, гражданское строительство и робототехника — 30 апреля 2027; проверьте страницу программы.')))
bjt('2027-05-31', '23:59')
sjtu['gaps'] = [T('The list of Chinese-taught majors (a separate PDF); the requirements of the Global College engineering programmes (a separate page).', 'Список специальностей на китайском (отдельный PDF); требования инженерных программ Global College (отдельная страница).')]

# --- Zhejiang ------------------------------------------------------------------------------------------------
zj_e = 'https://iczu.zju.edu.cn/_upload/article/files/0f/d6/b10d4dee4017b5f2898acb548c3a/291c6d13-dfab-41be-9d98-116e62a17387.pdf'
zj_cit = 'https://iczu.zju.edu.cn/admissionsen/2026/1209/c95568a3237022/page.htm'
zj_uoe = 'https://zje.zju.edu.cn/zje/FeesandScholarships/list.htm'
zj_ism = 'https://ism.zju.edu.cn/89761/list.htm'
zj_gov = 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95568a3225338/page.htm'
zj_csc = 'https://iczu.zju.edu.cn/admissionsen/2022/0530/c95568a3225030/page.htm'
zju = CN['zhejiang-university']
grants('zhejiang-university', [
    aw('zju-ssc', T('Sustainable and Smart Cities scholarship', 'Стипендия программы Sustainable and Smart Cities'), T('First class: full tuition for the whole degree; second class: 50% of tuition for the whole degree', 'Первая категория: полная оплата обучения на весь срок; вторая: 50% обучения на весь срок'),
       T('Students admitted to English-taught Civil Engineering or Architecture (Sustainable and Smart Cities)', 'Зачисленные на Civil Engineering или Architecture (Sustainable and Smart Cities) на английском'), zj_cit, auto=True, renew=True,
       note=T('Covers tuition only. The college says it aims to give a scholarship to every student of the programme.', 'Покрывает только обучение. Колледж пишет, что стремится дать стипендию каждому студенту программы.')),
    aw('zju-uoe', T('ZJU–University of Edinburgh Institute undergraduate scholarship', 'Стипендия бакалавриата Института ZJU — Университета Эдинбурга'), T('Tuition waiver of CN¥200,000 (all tuition), 140,000, 80,000 or 40,000 a year for four years', 'Скидка на обучение CN¥200 000 (вся стоимость), 140 000, 80 000 или 40 000 в год на четыре года'),
       T('Applicants to Integrative Biomedical Sciences or Biomedical Informatics (dual degree, in English)', 'Кандидаты на Integrative Biomedical Sciences или Biomedical Informatics (двойной диплом, на английском)'), zj_uoe, auto=True, renew=True),
    aw('zju-lead', T('Lead Scholarship, International School of Medicine', 'Lead Scholarship, Международная школа медицины'), T('CN¥30,000 for MBBS or CN¥20,000 for Biomedical Engineering', 'CN¥30 000 для MBBS или CN¥20 000 для Biomedical Engineering'),
       T('About 15% of new MBBS students and about 5% of new students of English-taught Biomedical Engineering', 'Около 15% новых студентов MBBS и около 5% новых студентов Biomedical Engineering на английском'), zj_ism, auto=True, renew=False),
    aw('zju-gov', T('Zhejiang Government Scholarship', 'Стипендия правительства провинции Чжэцзян'), T('CN¥20,000 for one year', 'CN¥20 000 на один год'), T('Applicants to Chinese-taught programmes who hold no other scholarship', 'Кандидаты на программы на китайском, у которых нет другой стипендии'), zj_gov,
       app=T('Add the scholarship form to the ZJU online application.', 'Приложите форму стипендии к онлайн-заявке ZJU.'), note=T('Strong students can apply again in later years.', 'Успешные студенты могут подать снова в следующие годы.')),
    csc('zju', zj_csc, elig=T('Applicants to Chinese-taught programmes only', 'Только кандидаты на программы на китайском'), when=T('Pre-admission notice from ZJU: apply by 28 February 2027; the embassy sets its own date', 'Письмо о предварительном приёме от ZJU: до 28 февраля 2027; посольство устанавливает свой срок'))],
    top='zju-ssc', covers={'tuition': True, 'housing': False, 'insurance': False, 'books': False}, page='https://iczu.zju.edu.cn/admissionsen/95568/list.htm',
    tiers=T('Full or half tuition.', 'Полная или половинная оплата обучения.'), renew_note=T('Kept for the whole period of study while the academic requirements are met.', 'Сохраняется на весь срок учёбы при выполнении учебных требований.'),
    note=T('Housing, insurance, textbooks and living costs are paid by the student.', 'Жильё, страховку, учебники и расходы на жизнь оплачивает студент.'),
    compete=T('Ranked on school results, test scores, English and the interview.', 'Рейтинг по школьным оценкам, тестам, английскому и собеседованию.'))
due('zhejiang-university', 'zju-gov', '2027-02-28', T('Zhejiang Government Scholarship — application deadline', 'Стипендия правительства Чжэцзяна — срок подачи'), zj_gov, '申请期限 即日起至2027年2月28日。')
_zf = ['medicine', 'engineering', 'biology', 'social-sciences', 'arts']
english('zhejiang-university', T('English-taught programmes: IELTS 6.0 with at least 5.0 in each part or TOEFL iBT 75 (medicine, biomedical engineering, civil engineering, architecture); IELTS 6.5 or TOEFL 80 for Global Communication and Management. Chinese-taught programmes ask for HSK.',
    'Программы на английском: IELTS 6.0 (не ниже 5.0 в каждой части) или TOEFL iBT 75 (медицина, биомедицинская инженерия, гражданское строительство, архитектура); IELTS 6.5 или TOEFL 80 — для Global Communication and Management. Для программ на китайском нужен HSK.'), None, None, card_min('6.0'), _zf)
_zs = [(T('2027 English-taught catalogue (PDF, pages 1–2)', 'Каталог программ на английском 2027 (PDF, с. 1–2)'), zj_e)]
en_route('zhejiang-university', T('English-taught MBBS, Biomedical Engineering, Civil Engineering and Architecture — autumn 2027', 'MBBS, Biomedical Engineering, Civil Engineering и Architecture на английском — осень 2027'), ['medicine', 'engineering', 'arts'], 6,
         T('Medicine and biomedical engineering also ask for school marks of at least 70% in mathematics, physics, chemistry and biology.', 'Для медицины и биомедицинской инженерии также нужны школьные оценки не ниже 70% по математике, физике, химии и биологии.'), _zs,
         ie_sections={'reading': 5, 'writing': 5, 'listening': 5, 'speaking': 5}, toefl=75, toefl_sections={'reading': 15, 'writing': 15, 'listening': 15, 'speaking': 15}, variant='IELTS Academic',
         other=T('Cambridge C1 Advanced 170 or Duolingo 100 are accepted instead.', 'Вместо них принимают Cambridge C1 Advanced 170 или Duolingo 100.'),
         waiver=T('For medicine and biomedical engineering, IB, A-Level or similar results, or a full high school in English, can replace the English certificate.', 'Для медицины и биомедицинской инженерии сертификат английского могут заменить IB, A-Level и подобные результаты или школа полностью на английском.'),
         sat_note=T(SAT_NO[0] + 'It is taken in English: mathematics and chemistry for medicine and biomedical engineering, mathematics and physics for civil engineering.', SAT_NO[1] + 'Его сдают на английском: математика и химия — для медицины и биомедицинской инженерии, математика и физика — для гражданского строительства.'),
         quals=zju['academic']['internationalQualifications'])
en_route('zhejiang-university', T('English-taught Global Communication and Management — autumn 2027', 'Global Communication and Management на английском — осень 2027'), ['social-sciences'], 6.5,
         T('Taught on the Haining International Campus.', 'Обучение в кампусе Haining International Campus.'), _zs, toefl=80, other=T('Duolingo 120 is accepted instead.', 'Вместо них принимают Duolingo 120.'), rid='global-communication',
         sat_note=T(SAT_NO[0] + 'It is taken in English: mathematics.', SAT_NO[1] + 'Его сдают на английском: математика.'), quals=zju['academic']['internationalQualifications'])
_c = zju['costs']
_c['headline'] = plus(_c['headline'], T('English-taught 2027: MBBS CN¥68,000, Biomedical Engineering CN¥42,800, Global Communication CN¥65,000, Civil Engineering CN¥80,000, ZJU–Edinburgh dual degrees CN¥200,000 a year.',
    'На английском 2027: MBBS CN¥68 000, Biomedical Engineering CN¥42 800, Global Communication CN¥65 000, Civil Engineering CN¥80 000, двойные дипломы ZJU–Эдинбург CN¥200 000 в год.'))
_c['items'] += [dict(label=a, amount=b, group='tuition') for a, b in [(T('English-taught: Biomedical Engineering', 'На английском: Biomedical Engineering'), 42800), (T('English-taught: Global Communication and Management', 'На английском: Global Communication and Management'), 65000),
    (T('English-taught: MBBS', 'На английском: MBBS'), 68000), (T('English-taught: Civil Engineering (Smart Cities)', 'На английском: Civil Engineering (Smart Cities)'), 80000), (T('English-taught: ZJU–Edinburgh dual degrees', 'На английском: двойные дипломы ZJU–Эдинбург'), 200000)]]
_c['breakdown']['tuitionText'] = T('CN¥19,800–29,800 a year in Chinese, CN¥42,800–200,000 in English', 'CN¥19 800–29 800 в год на китайском, CN¥42 800–200 000 на английском')
zju['annualCost'] = {'min': 19800, 'max': 200000, 'note': T('Chinese-taught CN¥19,800–29,800; English-taught CN¥42,800–200,000', 'На китайском CN¥19 800–29 800; на английском CN¥42 800–200 000')}
zju['deadlines'].append(C(D2, T('English-taught programmes — last application deadline', 'Программы на английском — последний срок подачи'), 'regular', '2027-05-31', zj_e, 'Application deadline: May 31, 2027',
                             note=T('Civil Engineering and Architecture also have a first round until 28 February 2027.', 'У Civil Engineering и Architecture есть и первый раунд — до 28 февраля 2027.')))
zju['gaps'] = [T('English minimum of the ZJU–Edinburgh dual degrees (set on the institute’s own page).', 'Минимум по английскому для двойных дипломов ZJU–Эдинбург (на отдельной странице института).')]

# --- Nanjing, Renmin -----------------------------------------------------------------------------------------
nj_c = 'https://hwxy.nju.edu.cn/lxnd/zsxx/jxj/njszfjxj/index.html'
grants('nanjing-university', [
    csc('nju', nj),
    aw('nju-city', T('Nanjing Municipal Government Scholarship (2026 terms)', 'Стипендия правительства Нанкина (условия 2026)'), T('CN¥10,000 for bachelor’s students', 'CN¥10 000 для студентов бакалавриата'), T('Full-time NJU students, new and current; 20 bachelor’s places in 2026', 'Очные студенты NJU, новые и текущие; 20 мест для бакалавриата в 2026'), nj_c,
       app=T('Applied for after enrolment.', 'Подают после зачисления.'), when=T('2026: 24–28 August; the 2027 dates are not published', '2026: 24–28 августа; даты 2027 не опубликованы'), year='2026', status='previous-cycle')], page=nj)
CN['nanjing-university']['english']['ielts']['cardLabel'] = T('Not needed for most majors — taught in Chinese (HSK)', 'Не нужен для большинства специальностей — обучение на китайском (HSK)')
grants('renmin-university-of-china', [
    aw('ruc-beijing', T('Beijing Government Scholarship for International Students', 'Стипендия правительства Пекина для иностранных студентов'), T('Not stated in the 2027 guide', 'В руководстве 2027 не указано'), ADMITTED, ru_g, app=T('Through RUC; the procedure will be announced separately.', 'Через RUC; порядок объявят отдельно.'), when=T('To be announced by RUC', 'Объявит RUC')),
    csc('ruc', ru_g),
    aw('ruc-silk', T('Chinese Government Scholarship — Silk Road (Type B)', 'Стипендия правительства Китая — Silk Road (Type B)'), CSC_NOT_ITEMISED, T('Applicants the China Scholarship Council approves for the Silk Road programme', 'Кандидаты, которых China Scholarship Council утвердит по программе Silk Road'), ru_g,
       app=T('Through RUC in the CSC system (agency number 10002).', 'Через RUC в системе CSC (код 10002).'), basis='external', when=T('Not stated in the 2027 guide', 'В руководстве 2027 не указано'))])

# --- Tongji --------------------------------------------------------------------------------------------------
tj_x = 'https://study.tongji.edu.cn/en/info/1049/1001.htm'
tj_en = 'https://study.tongji.edu.cn/info/1014/1622.htm'
tongji = CN['tongji-university']
grants('tongji-university', [
    aw('tongji-excellence', T('Tongji International Student Excellence Scholarship', 'Tongji International Student Excellence Scholarship'),
       T('Full tuition, medical insurance, on-campus housing or CN¥700 a month, and CN¥2,500 a month for living', 'Полная оплата обучения, медицинская страховка, общежитие или CN¥700 в месяц и CN¥2 500 в месяц на жизнь'),
       T('Applicants to English-taught bachelor’s programmes aged 18–25, with school marks of at least 85/100 (or 3.8/5) and high CSCA and SAT, IB or A-Level results', 'Кандидаты на бакалавриат на английском 18–25 лет, со школьными оценками от 85/100 (или 3.8/5) и высокими результатами CSCA и SAT, IB или A-Level'), tj_x,
       app=T('Apply in the Tongji online application system.', 'Подайте заявку в онлайн-системе Tongji.'), when=T('Between October and May; the exact date depends on the programme', 'С октября по май; точная дата зависит от программы')),
    csc('tongji', tj_pdf, elig=T('Applicants to Chinese-taught programmes', 'Кандидаты на программы на китайском')),
    aw('tongji-shanghai', T('Shanghai Government Scholarship', 'Стипендия правительства Шанхая'), T('Not stated on the pages read', 'На прочитанных страницах не указано'), T('Applicants to Chinese-taught programmes', 'Кандидаты на программы на китайском'), tj_pdf, app=T('See the 2027 guide.', 'См. руководство 2027.'), when=T('Not stated on the pages read', 'На прочитанных страницах не указано'), day=D)],
    top='tongji-excellence', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True}, renew_note=T('Reviewed every year.', 'Проверяют каждый год.'), renew=True,
    note=T('It cannot be combined with another Chinese government scholarship. If the dormitories are full, the student rents housing with the CN¥700 monthly subsidy.', 'Не совмещается с другой стипендией правительства Китая. Если общежития заняты, студент снимает жильё с субсидией CN¥700 в месяц.'),
    compete=T('For applicants with top school marks and test results; the number of awards is not published.', 'Для кандидатов с лучшими оценками и тестами; число стипендий не опубликовано.'),
    test=T('High CSCA results, plus SAT, IB, A-Level or similar.', 'Высокий результат CSCA, а также SAT, IB, A-Level или подобный.'), quote='Living allowance: 2,500 CNY/month')
english('tongji-university', T('English-taught programmes: IELTS 6.5 or TOEFL iBT 85. Chinese-taught programmes ask for HSK 5.', 'Программы на английском: IELTS 6.5 или TOEFL iBT 85. Для программ на китайском нужен HSK 5.'), 6.5, 85, card_min('6.5'), taught=True)
en_route('tongji-university', T('English-taught bachelor’s programmes — autumn 2027', 'Программы бакалавриата на английском — осень 2027'), [], 6.5, T('The list of programmes was not read.', 'Список программ не прочитан.'), [(T('2027 English-taught admission guide', 'Руководство 2027 по программам на английском'), tj_en)], toefl=85, sat='optional',
         sat_note=T('A CSCA report in English is required with the application. SAT, IB, A-Level or UEC results can be added as extra evidence, and the Excellence Scholarship looks at them.', 'К заявке нужен результат CSCA на английском. SAT, IB, A-Level или UEC можно приложить дополнительно; их учитывает стипендия Excellence.'),
         quals=T('Full-time secondary education; scholarship applicants must be 17–25.', 'Очное среднее образование; кандидатам на стипендию — 17–25 лет.'))
tongji['deadlines'].append(C(D2, T('English-taught programmes — application deadline', 'Программы на английском — срок подачи'), 'regular', '2027-03-31', tj_en, 'December 10 ,2026 to March 31, 2027'))
tongji['gaps'] = [T('Tuition per major and the list of English-taught programmes (published as separate files).', 'Стоимость по специальностям и список программ на английском (отдельные файлы).')]

# --- Wuhan ---------------------------------------------------------------------------------------------------
wh_c = 'https://sie.whu.edu.cn/info/1251/22031.htm'
grants('wuhan-university', [csc('whu', wh_c, elig=T('Applicants to Chinese-taught bachelor’s programmes', 'Кандидаты на бакалавриат на китайском'), when=T('Generally early December – end of March, depending on the country', 'Обычно с начала декабря до конца марта, зависит от страны'),
    note=T('The 2027 notice covers the study period fixed at admission, including a Chinese preparatory year where needed.', 'По объявлению 2027 стипендия действует весь срок обучения, установленный при зачислении, включая подготовительный год китайского, если он нужен.'))])
english('wuhan-university', CN['wuhan-university']['english']['note'], 6, 80, card_min('6.0'), taught=True)
en_route('wuhan-university', T('English-taught bachelor’s programmes — 2026 guide', 'Программы бакалавриата на английском — руководство 2026'), [], 6, T('TOEFL Essentials 8 is also accepted.', 'Также принимают TOEFL Essentials 8.'), [(T('2026 bachelor admissions guide for international applicants', 'Руководство 2026 по приёму иностранцев в бакалавриат'), wh)], toefl=80, entry=E26, day=D,
         waiver=T('Native speakers and applicants whose previous study was in English are exempt with the university’s approval.', 'Носители языка и те, кто раньше учился на английском, освобождаются с одобрения университета.'), sat_note=CSCA_PLAIN, quals=CN['wuhan-university']['academic']['internationalQualifications'])

# --- HUST ----------------------------------------------------------------------------------------------------
hu_s = 'https://iso.hust.edu.cn/info/1194/5153.htm'
hu_b = 'https://iso.hust.edu.cn/Scholarships/Scholarship_Information_and_Tips.htm'
hust = CN['huazhong-university-of-science-and-technology']
grants(hust['id'], [
    aw('hust-silk', T('Chinese Government Scholarship — Silk Road (Type B) for bachelor’s students', 'Стипендия правительства Китая — Silk Road (Type B) для бакалавриата'), T('Tuition, housing, a monthly stipend and medical insurance', 'Обучение, жильё, ежемесячная стипендия и медицинская страховка'),
       T('Only citizens of Russia, Malaysia, Mongolia, Laos, Indonesia, Cambodia, Thailand, Bangladesh, Vietnam or Pakistan, under 25, for Architecture or Software Engineering in Chinese, with HSK 4 (180+) and CSCA', 'Только граждане России, Малайзии, Монголии, Лаоса, Индонезии, Камбоджи, Таиланда, Бангладеш, Вьетнама и Пакистана, до 25 лет, на архитектуру или программную инженерию на китайском, с HSK 4 (от 180) и CSCA'), hu_s,
       app=T('Apply through HUST.', 'Подайте заявку через HUST.'), basis='partnership'),
    csc('hust', hu_b, elig=T('Applicants to Chinese-taught bachelor’s programmes', 'Кандидаты на бакалавриат на китайском'), when=T('Usually late November – early April, depending on the country', 'Обычно с конца ноября до начала апреля, зависит от страны'))])
due(hust['id'], 'hust-silk', '2027-04-30', T('Silk Road scholarship (Type B) — application deadline', 'Стипендия Silk Road (Type B) — срок подачи'), hu_s, 'Undergraduate Programs: April 30, 2027.')
_hf = ['engineering', 'computer-science', 'medicine']
english(hust['id'], T('English-taught programmes: IELTS 5.5, TOEFL 80 or Duolingo 110. Chinese-taught programmes ask for HSK.', 'Программы на английском: IELTS 5.5, TOEFL 80 или Duolingo 110. Для программ на китайском нужен HSK.'), 5.5, 80, card_min('5.5'), _hf)
en_route(hust['id'], T('English-taught Telecommunications, Software and Biomedical Engineering, MBBS and Pharmacy — autumn 2027', 'Telecommunications, Software и Biomedical Engineering, MBBS и Pharmacy на английском — осень 2027'), _hf, 5.5,
         T('Other recognised equivalent certificates are accepted.', 'Принимают и другие признанные равноценные сертификаты.'), [(T('2027 application guide for international undergraduate programs', 'Руководство 2027 по поступлению иностранцев в бакалавриат'), hu)], toefl=80,
         other=T('Duolingo English Test 110 is accepted instead.', 'Вместо них принимают Duolingo English Test 110.'), waiver=T('Applicants whose previous education was in English are exempt.', 'Те, кто раньше учился на английском, освобождены.'),
         sat_note=T(SAT_NO[0] + 'Mathematics and physics for telecommunications and software; mathematics and chemistry for biomedical engineering, medicine and pharmacy.', SAT_NO[1] + 'Математика и физика — для телекоммуникаций и программной инженерии; математика и химия — для биомедицинской инженерии, медицины и фармации.'), quals=hust['academic']['internationalQualifications'])
hust['gaps'] = [T('What the embassy-run Type A scholarship covers (not itemised on the HUST page).', 'Что покрывает стипендия Type A через посольство (на странице HUST не расписано).')]

# --- Sun Yat-sen ---------------------------------------------------------------------------------------------
sy_s = 'https://iso.sysu.edu.cn/cn/jxjxm/1420553.htm'
grants('sun-yat-sen-university', [
    aw('sysu-uni', T('Sun Yat-sen University scholarship (2026 terms)', 'Стипендия Университета Сунь Ятсена (условия 2026)'), T('First class: tuition and CN¥30,000 a year for living; second class: tuition; third class: half of tuition', 'Первая категория: обучение и CN¥30 000 в год на жизнь; вторая: обучение; третья: половина обучения'),
       T('Applicants recommended by an SYSU-recognised organisation in their country, without another Chinese scholarship', 'Кандидаты с рекомендацией признанной SYSU организации в их стране, без другой китайской стипендии'), sy_s, app=T('Fill in the scholarship section of the SYSU application.', 'Заполните раздел о стипендии в заявке SYSU.'),
       when=T('2026: 28 February and 30 April; the 2027 dates are not published', '2026: 28 февраля и 30 апреля; даты 2027 не опубликованы'), year='2026', status='previous-cycle'),
    csc('sysu', sy)],
    top='sysu-uni', covers={'tuition': True, 'housing': None, 'stipend': True}, note=T('These are the 2026 terms; the 2027 terms are not published yet.', 'Это условия 2026 года; условия 2027 ещё не опубликованы.'), tiers=T('First, second and third class.', 'Первая, вторая и третья категории.'))

# --- Xi'an Jiaotong ------------------------------------------------------------------------------------------
xj_s = 'https://sie.xjtu.edu.cn/info/1376/5723.htm'
xj_b = 'https://sie.xjtu.edu.cn/info/1268/2411.htm'
xj_e = 'https://sie.xjtu.edu.cn/info/1223/5685.htm'
xjtu = CN['xian-jiaotong-university']
grants(xjtu['id'], [
    aw('xjtu-fresh', T('XJTU freshman scholarship (non-medical programmes)', 'Стипендия первокурсника XJTU (кроме медицины)'), T('100%, 75%, 50%, 25% or 10% of tuition for the first year', '100%, 75%, 50%, 25% или 10% обучения за первый год'), T('International students admitted to a non-medical bachelor’s programme', 'Иностранцы, зачисленные на немедицинский бакалавриат'), xj_s,
       app=T('Apply directly in the XJTU international student system.', 'Подайте заявку прямо в системе XJTU для иностранных студентов.'), renew=None, when=T('With the admission application', 'Вместе с заявкой на поступление')),
    aw('xjtu-city', T('Xi’an “Belt and Road” scholarship', 'Стипендия Сианя «Один пояс, один путь»'), T('CN¥15,000 for the first year', 'CN¥15 000 за первый год'), T('Bachelor’s students under 25 from Belt and Road countries', 'Студенты бакалавриата до 25 лет из стран «Одного пояса, одного пути»'), xj_b, app=T('No separate application; follow the admission guide.', 'Отдельная заявка не нужна; следуйте руководству по приёму.'), renew=False, auto=True,
       note=T('The page is dated October 2022; the 2027 guide still lists the award without an amount.', 'Страница датирована октябрём 2022; руководство 2027 по-прежнему называет эту стипендию, но без суммы.')),
    csc('xjtu', xj)],
    top='xjtu-fresh', covers={'tuition': True, 'housing': False}, tiers=T('100%, 75%, 50%, 25% or 10% of tuition.', '100%, 75%, 50%, 25% или 10% обучения.'), renew_note=T('First year only; later years are assessed again.', 'Только первый год; дальше оценивают заново.'),
    note=T('For the English-taught engineering programmes XJTU adds that first-year awards can reach 100% of tuition plus a monthly living allowance.', 'Для инженерных программ на английском XJTU добавляет, что в первый год награды могут покрыть 100% обучения и ежемесячные выплаты.'), quote='特等奖学金（免除100%学费）')
english(xjtu['id'], T('English-taught programmes: IELTS 6.0, TOEFL 80 or Duolingo 110. Chinese-taught programmes ask for HSK 4.', 'Программы на английском: IELTS 6.0, TOEFL 80 или Duolingo 110. Для программ на китайском нужен HSK 4.'), 6, 80, card_min('6.0'))
en_route(xjtu['id'], T('English-taught engineering and medicine — autumn 2027', 'Инженерия и медицина на английском — осень 2027'), ['engineering', 'medicine'], 6, T('Four engineering programmes: intelligent manufacturing, energy and power, electrical engineering and materials science.', 'Четыре инженерные программы: умное производство, энергетика, электротехника и материаловедение.'),
         [(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), xj), (T('2027 English-taught engineering programmes', 'Инженерные программы на английском 2027'), xj_e)], toefl=80, other=T('Duolingo English Test 110 is accepted instead.', 'Вместо них принимают Duolingo English Test 110.'), waiver=NATIVE,
         sat_note=T(SAT_NO[0] + 'Mathematics and physics for most engineering programmes, mathematics and chemistry for materials science.', SAT_NO[1] + 'Математика и физика — для большинства инженерных программ, математика и химия — для материаловедения.'), quals=xjtu['academic']['internationalQualifications'])
_c = xjtu['costs']
_c['headline'] = plus(_c['headline'], T('English-taught engineering: CN¥180,000 a year.', 'Инженерия на английском: CN¥180 000 в год.'))
_c['items'].append(dict(label=T('English-taught engineering', 'Инженерия на английском'), amount=180000, group='tuition'))
_c['note'] = T('Fees for medicine in English were not established. ' + NO_LIVING['en'], 'Стоимость медицины на английском не установлена. ' + NO_LIVING['ru'])
_c['breakdown']['tuitionText'] = T('CN¥20,000–40,000 a year in Chinese, CN¥180,000 for engineering in English', 'CN¥20 000–40 000 в год на китайском, CN¥180 000 за инженерию на английском')
xjtu['annualCost'] = {'min': 20000, 'max': 180000, 'note': T('Chinese-taught CN¥20,000–40,000; engineering in English CN¥180,000', 'На китайском CN¥20 000–40 000; инженерия на английском CN¥180 000')}
xjtu['gaps'] = [T('Tuition of medicine and dentistry in English (the published table could not be read reliably).', 'Стоимость медицины и стоматологии на английском (таблицу не удалось прочитать надёжно).')]

# --- Harbin --------------------------------------------------------------------------------------------------
hi_s = 'https://studyathit.hit.edu.cn/18367/list.htm'
hit = CN['harbin-institute-of-technology']
grants(hit['id'], [
    csc('hit', hi, T('Tuition, housing, comprehensive medical insurance and CN¥2,500 a month', 'Обучение, жильё, комплексная медицинская страховка и CN¥2 500 в месяц')),
    aw('hit-isa', T('HIT International Students Scholarship', 'HIT International Students Scholarship'), T('100%, 50%, 30% or 20% of tuition for four years', '100%, 50%, 30% или 20% обучения на четыре года'), T('Bachelor’s applicants under 25', 'Кандидаты на бакалавриат до 25 лет'), hi_s, app=TICK, renew=True)],
    top='hit-csc-a', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True}, page=hi_s, note=T('HIT’s own Elite level waives 100% of tuition for four years but pays no living allowance.', 'Собственная категория HIT Elite освобождает от 100% оплаты обучения на четыре года, но без выплат на жизнь.'), quote='Monthly living allowance: CNY 2,500')
due(hit['id'], 'hit-isa', '2027-04-20')
english(hit['id'], T('English-taught programmes: IELTS 6.0 with no band below 5.5, or TOEFL iBT 80. Chinese-taught programmes ask for HSK 4.', 'Программы на английском: IELTS 6.0 без секций ниже 5.5 или TOEFL iBT 80. Для программ на китайском нужен HSK 4.'), 6, 80, card_min('6.0'), taught=True)
en_route(hit['id'], T('English-taught bachelor’s programmes — autumn 2027', 'Программы бакалавриата на английском — осень 2027'), [], 6, T('A programme runs only with at least 20 students.', 'Программа открывается только при наборе от 20 студентов.'), [(T('Bachelor admissions (2027 intake)', 'Приём в бакалавриат (набор 2027)'), hi)],
         ie_sections={'reading': 5.5, 'writing': 5.5, 'listening': 5.5, 'speaking': 5.5}, toefl=80, waiver=NATIVE, sat_note=CSCA_PLAIN, quals=hit['academic']['internationalQualifications'])

# --- Beijing Normal ------------------------------------------------------------------------------------------
bn_b = 'https://admission-is.bnu.edu.cn/english/international/beijinggovernmentscholarshipforinternational/index.html'
grants('beijing-normal-university', [
    aw('bnu-beijing', T('Beijing Government Scholarship for International Students', 'Стипендия правительства Пекина для иностранных студентов'),
       T('Type A: tuition, housing, living allowance and medical insurance; Type B: tuition, housing and insurance; Type C: tuition and insurance', 'Type A: обучение, жильё, выплаты на жизнь и медицинская страховка; Type B: обучение, жильё и страховка; Type C: обучение и страховка'),
       T('New international students admitted to BNU, under 25 for a bachelor’s degree, without another scholarship from a Chinese government body or a social organisation', 'Новые иностранные студенты, зачисленные в BNU, до 25 лет для бакалавриата, без другой стипендии китайских органов власти или общественных организаций'), bn_b, app=TICK, renew=True, when=T('With the admission application (closes 15 March 2027)', 'Вместе с заявкой на поступление (до 15 марта 2027)')),
    csc('bnu', bn)],
    top='bnu-beijing', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True}, tiers=T('Type A, Type B and Type C — only Type A includes the living allowance.', 'Type A, Type B и Type C — выплаты на жизнь есть только в Type A.'),
    renew_note=T('For the standard length of the degree, with a yearly review.', 'На стандартный срок обучения, с ежегодной проверкой.'), note=T('The page does not state the monthly amount or the number of awards.', 'Страница не указывает сумму выплат и число стипендий.'),
    quote='Type A: Covers tuition fees, accommodation fees (providing dormitories or accommodation subsidies), living allowances, and comprehensive medical insurance.')

# --- Nankai --------------------------------------------------------------------------------------------------
nk_l = 'https://sie.nankai.edu.cn/info/1045/1807.htm'
nk_g = 'https://sie.nankai.edu.cn/info/1044/1907.htm'
grants('nankai-university', [
    aw('nankai-tianjin', T('Tianjin Government Scholarship / Study at Nankai Scholarship', 'Стипендия правительства Тяньцзиня / «Учись в Нанькае»'), T('Support for tuition, living costs and insurance; the levels and amounts are decided each year', 'Поддержка на обучение, жизнь и страховку; уровни и суммы определяют каждый год'),
       T('Applicants pre-admitted to Nankai; the level depends on the interview and the application', 'Кандидаты, предварительно зачисленные в Нанькай; уровень зависит от собеседования и заявки'), nk, app=TICK),
    csc('nankai', nk, when=T('Usually November – early February; the embassy sets the exact date', 'Обычно с ноября до начала февраля; точную дату устанавливает посольство')),
    aw('nankai-silk', T('Chinese Government Scholarship — Silk Road (Type B)', 'Стипендия правительства Китая — Silk Road (Type B)'), CSC_NOT_ITEMISED, T('Limited to certain nationalities and majors, announced in April 2027', 'Только для некоторых гражданств и специальностей, их объявят в апреле 2027'), nk, app=T('Pre-admitted applicants with top interview results are recommended by Nankai.', 'Нанькай рекомендует предварительно зачисленных с лучшими результатами собеседования.'), basis='external', when=T('Details in April 2027', 'Подробности — в апреле 2027'))], page=nk_l)
due('nankai-university', 'nankai-tianjin', '2027-05-30')
CN['nankai-university']['gaps'] = [T('The amounts of the Tianjin Government and Study at Nankai scholarships.', 'Суммы стипендий правительства Тяньцзиня и «Учись в Нанькае».')]

# --- Beihang (site not reachable on 25 December; facts read on 15 December) ------------------------------------
buaa = CN['beihang-university']
grants(buaa['id'], [
    aw('buaa-excellence', T('BUAA Excellence freshman scholarship', 'Стипендия первокурсника BUAA Excellence'), T('Full tuition, a living allowance and housing', 'Полная оплата обучения, выплаты на жизнь и жильё'), T('New international bachelor’s students', 'Новые иностранные студенты бакалавриата'), bh, app=TICK, day=D),
    aw('buaa-partner', T('Partner scholarships', 'Партнёрские стипендии'), T('100%, 80%, 50% or 20% of tuition', '100%, 80%, 50% или 20% обучения'), T('Applicants through BUAA partner organisations', 'Кандидаты через партнёрские организации BUAA'), bh, app=T('Through the partner organisation.', 'Через партнёрскую организацию.'), basis='partnership', when=T('Not stated on the page read', 'На прочитанной странице не указано'), day=D),
    dict(csc('buaa', bh, elig=T('Applicants to Chinese-taught programmes only', 'Только кандидаты на программы на китайском')), verified=D)],
    top='buaa-excellence', covers={'tuition': True, 'housing': True, 'stipend': True}, note=T('The amount of the living allowance and the renewal rules were not recorded.', 'Сумма выплат и условия продления не записаны.'))
due(buaa['id'], 'buaa-excellence', '2027-04-30')
english(buaa['id'], buaa['english']['note'], 6, 90, card_min('6.0'), taught=True)
en_route(buaa['id'], T('English-taught bachelor’s programmes — autumn 2027', 'Программы бакалавриата на английском — осень 2027'), [], 6, T('The list of English-taught programmes was not confirmed.', 'Список программ на английском не подтверждён.'), [(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), bh)], toefl=90, day=D,
         waiver=T('A certificate of an English-medium secondary school is accepted instead.', 'Вместо теста принимают справку о школе с обучением на английском.'), sat_note=CSCA_PLAIN, quals=buaa['academic']['internationalQualifications'])

# --- Tianjin -------------------------------------------------------------------------------------------------
td_q = 'https://sie.tju.edu.cn/jxj/qsjxj/202410/t20241015_323979.html'
td_u = 'https://sie.tju.edu.cn/jxj/zxjxj/202410/t20241015_323981.html'
td_c = 'https://sie.tju.edu.cn/jxj/zxjxj/202410/t20241015_323983.html'
tju = CN['tianjin-university']
_ta = T('Attach the scholarship form to the online bachelor’s application.', 'Приложите форму стипендии к онлайн-заявке на бакалавриат.')
grants(tju['id'], [
    aw('tju-qiushi', T('Qiushi Scholarship', 'Стипендия Qiushi'), T('CN¥20,000 a year for tuition, CN¥2,500 a month for living and a free dormitory', 'CN¥20 000 в год на обучение, CN¥2 500 в месяц на жизнь и бесплатное общежитие'), T('New international bachelor’s students', 'Новые иностранные студенты бакалавриата'), td_q, app=_ta),
    aw('tju-uni', T('Tianjin University Scholarship', 'Стипендия Тяньцзиньского университета'), T('CN¥20,000 for tuition plus CN¥1,400 a month for 10 months, or CN¥20,000, 10,000 or 6,000 for tuition — one year', 'CN¥20 000 на обучение и CN¥1 400 в месяц на 10 месяцев либо CN¥20 000, 10 000 или 6 000 на обучение — один год'), T('New international bachelor’s students', 'Новые иностранные студенты бакалавриата'), td_u, app=_ta, renew=False),
    aw('tju-chem', T('Chemical Engineering scholarship', 'Стипендия факультета химической инженерии'), T('CN¥20,000 a year for tuition, with or without CN¥1,400 a month for 10 months a year, for four years', 'CN¥20 000 в год на обучение, с выплатами CN¥1 400 в месяц на 10 месяцев в году или без них, на четыре года'), T('New students of Chemical Engineering and Technology', 'Новые студенты Chemical Engineering and Technology'), td_c, app=_ta, renew=True, note=T('Kept after a yearly review by the school.', 'Сохраняется после ежегодной проверки факультетом.')),
    csc('tju', tu, elig=T('Applicants to Chinese-taught programmes only', 'Только кандидаты на программы на китайском'))],
    top='tju-qiushi', covers={'tuition': True, 'housing': True, 'stipend': True}, note=T('CN¥20,000 equals the 2027 tuition of standard majors. Architecture and software engineering cost CN¥26,000, and the joint overseas-style colleges more, so part of the tuition remains there.', 'CN¥20 000 равны стоимости обычных специальностей в 2027. Архитектура и программная инженерия стоят CN¥26 000, а международные колледжи — дороже, там часть оплаты остаётся.'), quote='学费补助：20,000元人民币/学年、生活费补助：2,500元人民币/月、免校内住宿费')
due(tju['id'], 'tju-qiushi', '2027-04-01', T('Qiushi Scholarship — application deadline', 'Стипендия Qiushi — срок подачи'))
for _a, _n in (('tju-uni', T('Tianjin University Scholarship — application deadline', 'Стипендия Тяньцзиньского университета — срок подачи')), ('tju-chem', T('Chemical Engineering scholarship — application deadline', 'Стипендия факультета химической инженерии — срок подачи'))):
    due(tju['id'], _a, '2027-04-01', _n, tu, '请申请奖学金的同学 在 2027年4 月 1 日 前提交申请')
english(tju['id'], T('English-taught programmes: IELTS 6.0 or TOEFL 80. Chinese-taught programmes ask for HSK.', 'Программы на английском: IELTS 6.0 или TOEFL 80. Для программ на китайском нужен HSK.'), 6, 80, card_min('6.0'))
en_route(tju['id'], T('English-taught bachelor’s programmes (13 majors) — autumn 2027', 'Программы бакалавриата на английском (13 специальностей) — осень 2027'), ['engineering'], 6, T('Includes chemical engineering, environmental engineering and pharmacy.', 'В их числе химическая инженерия, экологическая инженерия и фармация.'), [(T('2027 bachelor admissions guide for international students', 'Руководство 2027 по приёму иностранцев в бакалавриат'), tu)], toefl=80,
         waiver=T('Applicants from countries the university recognises as English-speaking may be exempt.', 'Кандидаты из стран, которые университет признаёт англоязычными, могут быть освобождены.'), sat='optional', sat_note=T('The CSCA is required. SAT, ACT, A-Level, AP or IB results may be added to the school marks.', 'Нужен CSCA. К школьным оценкам можно добавить SAT, ACT, A-Level, AP или IB.'), quals=tju['academic']['internationalQualifications'])

# --- Beijing Institute of Technology -------------------------------------------------------------------------
bit = CN['beijing-institute-of-technology']
grants(bit['id'], [
    aw('bit-study', T('“Study at BIT” Scholarship', 'Стипендия «Учись в BIT»'), T('Whole degree: first class — tuition, housing, living allowance and insurance; second class — two of these items; third class — one. First year only: from tuition with one more item down to 50% or 25% of tuition', 'На весь срок: первая категория — обучение, жильё, выплаты на жизнь и страховка; вторая — две из этих статей; третья — одна. Только на первый год: от обучения и ещё одной статьи до 50% или 25% обучения'),
       T('International bachelor’s applicants', 'Иностранные кандидаты на бакалавриат'), bi, app=T('Upload the scholarship form with the application.', 'Загрузите форму стипендии вместе с заявкой.'), renew=True),
    aw('bit-beijing', T('Beijing Government Scholarship for International Students', 'Стипендия правительства Пекина для иностранных студентов'), T('Type A: tuition, housing, living allowance and insurance; Type B: three of these items; Type C: two', 'Type A: обучение, жильё, выплаты на жизнь и страховка; Type B: три из этих статей; Type C: две'), T('Applicants to the Beijing campus', 'Кандидаты в пекинский кампус'), bi, app=T('Upload the scholarship form with the application.', 'Загрузите форму стипендии вместе с заявкой.')),
    aw('bit-guangdong', T('Guangdong Government scholarship', 'Стипендия правительства Гуандуна'), T('CN¥10,000', 'CN¥10 000'), T('Applicants to the Zhuhai campus', 'Кандидаты в кампус Чжухай'), bi, app=T('Upload the scholarship form with the application.', 'Загрузите форму стипендии вместе с заявкой.')),
    csc('bit', bi, elig=T('Applicants to Chinese-taught programmes only', 'Только кандидаты на программы на китайском'), when=T('Usually November – April, depending on the country', 'Обычно с ноября по апрель, зависит от страны'))],
    top='bit-study', covers={'tuition': True, 'housing': True, 'insurance': True, 'stipend': True}, tiers=T('Three levels for the whole degree and four levels for the first year.', 'Три уровня на весь срок обучения и четыре — на первый год.'),
    renew_note=T('Whole-degree awards are kept after a yearly review.', 'Стипендии на весь срок сохраняются после ежегодной проверки.'), note=T('The guide does not state the monthly amount or the number of awards.', 'Руководство не указывает сумму выплат и число стипендий.'))
due(bit['id'], 'bit-study', '2027-05-01', T('“Study at BIT” Scholarship — application deadline', 'Стипендия «Учись в BIT» — срок подачи'))
for _a, _n in (('bit-beijing', T('Beijing Government Scholarship — application deadline', 'Стипендия правительства Пекина — срок подачи')), ('bit-guangdong', T('Guangdong Government scholarship — application deadline', 'Стипендия правительства Гуандуна — срок подачи'))):
    due(bit['id'], _a, '2027-05-01', _n, bi, '申请截止日期：2027年5月1日')
_bf = ['engineering', 'computer-science', 'economics', 'business']
english(bit['id'], T('English-taught programmes: IELTS 6.0, TOEFL 85 or Duolingo 110. Chinese-taught programmes ask for HSK 5.', 'Программы на английском: IELTS 6.0, TOEFL 85 или Duolingo 110. Для программ на китайском нужен HSK 5.'), 6, 85, card_min('6.0'), _bf)
en_route(bit['id'], T('English-taught bachelor’s programmes in Beijing and Zhuhai — autumn 2027', 'Программы бакалавриата на английском в Пекине и Чжухае — осень 2027'), _bf, 6,
         T('Beijing: aerospace, mechatronics, mechanical engineering, electronics, automation, computer science, materials science, international economics and trade. Zhuhai: artificial intelligence, intelligent manufacturing, financial technology and accounting.', 'Пекин: аэрокосмическая инженерия, мехатроника, машиностроение, электроника, автоматизация, информатика, материаловедение, международная экономика и торговля. Чжухай: искусственный интеллект, умное производство, финансовые технологии и бухгалтерский учёт.'),
         [(T('2027 bachelor guide (PDF, pages 3–7)', 'Руководство 2027 по бакалавриату (PDF, с. 3–7)'), bi)], toefl=85, other=T('Duolingo English Test 110 is accepted instead.', 'Вместо них принимают Duolingo English Test 110.'), waiver=NATIVE,
         sat_note=T(SAT_NO[0] + 'Mathematics and physics for engineering and computing, mathematics for economics and accounting. Proof of registration is accepted until the score arrives.', SAT_NO[1] + 'Математика и физика — для инженерии и информатики, математика — для экономики и учёта. Пока нет результата, принимают подтверждение регистрации.'), quals=bit['academic']['internationalQualifications'])
bit['gaps'] = [T('The monthly living allowance and the number of scholarships.', 'Сумма выплат на жизнь и число стипендий.')]

# --- Xiamen --------------------------------------------------------------------------------------------------
xm_s = 'https://admissions.xmu.edu.cn/Scholarships/Xiamen_University_Scholarships.htm'
xm_f = 'https://admissions.xmu.edu.cn/Scholarships/Fujian_Provincial_Govt__Scholarship.htm'
xm_e = 'https://admissions.xmu.edu.cn/Programs/English_Medium_Bachelor_s.htm'
xmu = CN['xiamen-university']
grants(xmu['id'], [
    aw('xmu-uni', T('Xiamen University Scholarship for New Students', 'Стипендия Сямэньского университета для новых студентов'), T('First class: tuition and CN¥2,500 a month (5 places); second class: tuition (20 places); third class: 50% of tuition (70 places)', 'Первая категория: обучение и CN¥2 500 в месяц (5 мест); вторая: обучение (20 мест); третья: 50% обучения (70 мест)'), T('New bachelor’s students under 25', 'Новые студенты бакалавриата до 25 лет'), xm_s, app=TICK, renew=True),
    aw('xmu-fujian', T('Fujian Provincial Government Scholarship', 'Стипендия правительства провинции Фуцзянь'), T('CN¥30,000 for one year; about 15 places for new students of all levels', 'CN¥30 000 на один год; около 15 мест для новых студентов всех уровней'), T('New bachelor’s students under 30', 'Новые студенты бакалавриата до 30 лет'), xm_f, app=TICK, renew=False),
    aw('xmu-csc-b', T('Chinese Government Scholarship — University Programs (CSC, Type B)', 'Стипендия правительства Китая — университетская программа (CSC, Type B)'), CSC_NOT_ITEMISED, T('Applicants XMU recommends to the China Scholarship Council', 'Кандидаты, которых XMU рекомендует в China Scholarship Council'), xm, app=T('Through XMU (agency number 10384).', 'Через XMU (код 10384).'), basis='external', note=T('Check with XMU which degree levels are open; the guide does not limit it to one level.', 'Уточните у XMU, для каких уровней она открыта; руководство не ограничивает её одним уровнем.')),
    csc('xmu', xm)],
    top='xmu-uni', covers={'tuition': True, 'housing': None, 'stipend': True}, tiers=T('First, second and third class.', 'Первая, вторая и третья категории.'), renew_note=T('For four or five years, with a yearly review.', 'На четыре или пять лет, с ежегодной проверкой.'), compete=T('Only 5 first-class places for bachelor’s students.', 'Для бакалавриата только 5 мест первой категории.'), quote='Tuition fee and living allowance (RMB 2,500/month)')
due(xmu['id'], 'xmu-csc-b', '2027-02-20')
due(xmu['id'], 'xmu-uni', '2027-04-30', T('Xiamen University Scholarship — application deadline', 'Стипендия Сямэньского университета — срок подачи'))
due(xmu['id'], 'xmu-fujian', '2027-04-30', T('Fujian Government Scholarship — application deadline', 'Стипендия правительства Фуцзяни — срок подачи'), xm, 'Apr. 30, 2027 Fujian Provincial Government Scholarship')
english(xmu['id'], T('English-medium programmes: IELTS Academic 6.0 or TOEFL iBT 80. Chinese-medium programmes ask for HSK.', 'Программы на английском: IELTS Academic 6.0 или TOEFL iBT 80. Для программ на китайском нужен HSK.'), 6, 80, card_min('6.0'))
en_route(xmu['id'], T('English-medium MBBS and design programmes — autumn 2027', 'MBBS и дизайн на английском — осень 2027'), ['medicine', 'arts'], 6, T('Clinical Medicine (MBBS), Environmental Design, Visual Communication Design and Digital Media Art.', 'Clinical Medicine (MBBS), Environmental Design, Visual Communication Design и Digital Media Art.'), [(T('2027 admission guide for undergraduate programs', 'Руководство 2027 по поступлению в бакалавриат'), xm), (T('2027 English-medium programmes', 'Программы на английском 2027'), xm_e)],
         toefl=80, variant='IELTS Academic', waiver=T('Applicants from countries where English is official, or with an English-medium high-school certificate, are exempt.', 'Освобождены кандидаты из стран, где английский — официальный язык, и те, у кого есть справка о школе с обучением на английском.'), sat_note=CSCA_EN, quals=xmu['academic']['internationalQualifications'])

# --- Sichuan -------------------------------------------------------------------------------------------------
sc_a = 'https://global.scu.edu.cn/oso/article/index/1135'
grants('sichuan-university', [csc('scu', sc_a, note=T('The university lists this scholarship; its page showed no details when it was read.', 'Университет указывает эту стипендию; при чтении на её странице не было подробностей.'))])
english('sichuan-university', T('English-taught majors: IELTS 6.0 or TOEFL 80. Chinese-taught majors ask for HSK 5.', 'Специальности на английском: IELTS 6.0 или TOEFL 80. Для специальностей на китайском нужен HSK 5.'), 6, 80, card_min('6.0'), taught=True)
en_route('sichuan-university', T('English-taught bachelor’s majors — current requirements page', 'Специальности бакалавриата на английском — действующая страница требований'), [], 6, T('The 2027 guide is not published yet.', 'Руководство 2027 ещё не опубликовано.'), [(T('Application requirements for undergraduates', 'Требования к поступающим в бакалавриат'), sc)], toefl=80, entry=E26, day=D,
         waiver=T('Native speakers and applicants whose last study was in English are exempt.', 'Освобождены носители языка и те, чья последняя учёба была на английском.'), sat_note=CSCA_PLAIN, quals=CN['sichuan-university']['academic']['internationalQualifications'])

for _x in CN.values():
    _x['fundingNote'] = T('No need-based aid for international bachelor’s students was found on the pages read. The awards above are given on merit or by a government.', 'На прочитанных страницах нет помощи по финансовой нужде для иностранцев на бакалавриате. Награды выше дают за успехи или от правительства.')
    if _x.get('fullRide') and not _x['fullRide'].get('testRequirement') and _x['id'] != 'tsinghua-university':
        _x['fullRide']['testRequirement'] = T('The CSCA result required for admission. No other test is named for this award on the page read.', 'Результат CSCA, обязательный для поступления. Другого теста для этой стипендии прочитанная страница не называет.')
    for _s in _x['sources']:
        _s['verified'] = _s.get('verified') or D
    if _x.get('annualCost'):
        _x['annualCost']['verified'] = D
    if _x['id'] != 'beihang-university':
        _x['verified'] = D2  # sources keep the day each page was read
for _u in ('fudan-university', 'shanghai-jiao-tong-university', 'zhejiang-university', 'xian-jiaotong-university'):
    CN[_u]['costs']['note'] = plus(CN[_u]['costs']['note'], T('The English-taught fees come from the university’s 2027 page about English-taught programmes, read on 25 December 2026 (see Sources).',
        'Стоимость программ на английском — со страницы университета о программах на английском 2027, прочитанной 25 декабря 2026 (см. «Источники»).'))
for _x in CN.values():
    if not _x.get('fullRide'):  # the embassy-run award may be large, but no page read itemises it
        _x['fullRide'] = {'available': None, 'internationalEligible': None, 'basis': None, 'covers': {'tuition': None, 'housing': None, 'meals': None, 'insurance': None, 'books': None}, 'renewable': None,
                          'competitiveness': None, 'howToApply': None, 'status': 'not-published', 'source': _x['merit'][0]['source'], 'verified': D2,
                          'note': T('The pages read do not itemise an award that covers all tuition for every nationality. The scholarships they name, including the Chinese government one, are listed below.', 'На прочитанных страницах не расписана награда, которая покрывает всё обучение для любого гражданства. Названные там стипендии, включая правительственную, перечислены ниже.')}

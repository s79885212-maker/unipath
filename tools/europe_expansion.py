# -*- coding: utf-8 -*-
"""Europe expansion (December 2026): Italy, France and Spain to 15 profiles each;
China (December 2026): 20 universities, research/china/country-cn.json.

Each profile describes ONE named bachelor programme read on the university's own
pages on the day given in `verified`. Facts the pages do not state stay null and are
listed in `gaps`. A cost or a date from 2026/27 stays previous-cycle; a deadline is
confirmed for Autumn 2027 only with a quote that ties it to that intake.

Readings live in tools/europe_expansion_<code>.py. This tool writes them into
research/europe/country-<code>.json (replacing entries with the same id, keeping the
others) and the regular builder tools/europe_batch.py turns those files into
data/universities.<code>.js.

    python3 tools/europe_expansion.py && (cd tools && python3 europe_batch.py)
"""
import json, os, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
       'September', 'October', 'November', 'December']


def T(en, ru):
    return {'en': en, 'ru': ru}


FY = T('International first-year bachelor applicants', 'Иностранные абитуриенты первого курса бакалавриата')
EA = T('Early Action', 'Early Action (ранняя подача)')
RD = T('Regular Decision', 'Regular Decision (основная подача)')
ROLL_EU = T('Rolling admission', 'Приём по мере поступления')
NOFIX_EU = T('No fixed application deadline', 'Нет фиксированного срока подачи')
APPLY_DEADLINE = T('Application deadline', 'Срок подачи')
NONEU = T('Non-EU applicants living abroad', 'Кандидаты из стран вне ЕС, живущие за границей')
ANNUAL_NOTE = T('The official page states a recurring date without establishing the entry cycle. No year or time zone has been inferred from the date of this review.',
                'Официальная страница указывает ежегодный срок, но не устанавливает набор. Год и часовой пояс не выведены из даты просмотра.')


def shown(iso):
    y, m, d = iso.split('-')
    return '%d %s %s' % (int(d), MON[int(m) - 1], y)


def C(day, name, kind, iso, src, quote, basis='explicit-date', applies=FY, binding=None, conditions=None,
      time=None, tz=None, note=None):
    d = {'name': name, 'kind': kind, 'entryTerm': 'Autumn', 'entryYear': '2027', 'dateISO': iso, 'date': shown(iso)}
    if time: d['time'] = time
    if tz: d['timezone'] = tz
    d.update({'status': 'confirmed', 'binding': binding, 'appliesTo': applies, 'conditions': conditions,
              'source': src, 'verified': day, 'note': note,
              'cycleEvidence': {'basis': basis, 'entryTerm': 'Autumn', 'entryYear': '2027', 'source': src,
                                'verified': day, 'quote': quote}})
    return d


def P(day, name, kind, iso, src, quote, year='2026', applies=FY, conditions=None, note=None):
    return {'name': name, 'kind': kind, 'entryTerm': 'Autumn', 'entryYear': year, 'dateISO': iso, 'date': shown(iso),
            'status': 'previous-cycle', 'binding': None, 'appliesTo': applies, 'conditions': conditions,
            'source': src, 'verified': day, 'note': note, 'quote': quote}


def A(day, name, kind, text, src, quote, applies=FY, conditions=None, note=None):
    return {'name': name, 'kind': kind, 'entryTerm': None, 'entryYear': None, 'dateISO': None, 'date': text,
            'status': 'annual-rule', 'binding': None, 'appliesTo': applies, 'conditions': conditions,
            'source': src, 'verified': day, 'note': note or ANNUAL_NOTE,
            'cycleEvidence': {'basis': 'annual-rule', 'entryTerm': None, 'entryYear': None, 'source': src,
                              'verified': day, 'quote': quote}}


def cost(year, status, source, day, headline, note, tuition=None, items=(), period='year', currency='EUR'):
    c = {'currency': currency, 'academicYear': year, 'status': status,
         'breakdown': ({'tuition': tuition, 'period': period} if tuition is not None else None),
         'headline': headline, 'items': [dict(label=a, amount=b, group='tuition') for a, b in items],
         'billedSubtotal': None, 'totalText': None, 'note': note, 'source': source, 'verified': day}
    return c


def uni(code, uid, name, short, city, region, kind, typ, programme, fields, links, *, day, english, academic,
        documents, costs, sources, gaps, deadlines=(), platforms=(), notes=(), fee=None, language='English',
        description=None, funding=None, entry=None, english_fields=None, local=(), founded=None, annual=None):
    """english: dict(ielts, toefl, note, waiver, requirement); academic: dict(sat, note, quals, entry)."""
    ie = english
    eng = {'ielts': {'min': ie.get('ielts'), 'recommended': None, 'note': ie['note']},
           'toefl': {'min': ie.get('toefl'), 'recommended': None, 'note': ie.get('toeflNote', ie['note'])},
           'waiver': ie.get('waiver'), 'note': ie['note']}
    ac = academic
    aca = {'sat': {'policy': ac.get('sat'), 'note': ac['note']}, 'act': {'policy': ac.get('act', ac.get('sat')), 'note': ac['note']},
           'otherTests': ac.get('other'), 'internationalQualifications': ac['quals']}
    srcs = [{'label': a, 'url': b} for a, b in sources]
    route = {
        'id': uid + '-programme', 'label': programme, 'language': LANG_CODE.get(language, 'en' if language == 'English' else language[:2].lower()),
        'kind': 'direct', 'level': 'bachelor', 'applicant': 'international-first-year', 'programmeIds': list(fields),
        'applicability': entry or {'label': T('Current programme rules; intake year not stated unless explicitly identified below',
                                              'Действующие правила программы; год набора не указан, если ниже не отмечено иное'),
                                   'entryYears': [], 'status': 'year-not-stated'},
        'english': {'requirement': ie.get('requirement', 'unknown'), 'note': ie['note'], 'waiver': ie.get('waiver'),
                    'ielts': {'accepted': True if ie.get('ielts') is not None else None,
                              'variant': ie.get('variant', 'IELTS; variant not stated in this source'),
                              'min': ie.get('ielts'), 'sections': {}, 'role': 'admission'}},
        'academic': {'satPolicy': ac.get('sat'), 'entryRequirements': ac['quals'], 'note': ac['note']},
        'localLanguage': list(local), 'documents': list(documents),
        'sources': [{'label': a, 'url': b, 'verified': day} for a, b in sources]}
    x = {'id': uid, 'name': name, 'shortName': short, 'city': city, 'region': region, 'institutionKind': kind,
         'type': typ, 'description': description or programme, 'programme': programme, 'fields': list(fields),
         'links': links, 'documents': list(documents), 'notes': list(notes), 'platforms': list(platforms),
         'english': eng, 'academic': aca, 'costs': costs, 'fundingNote': funding, 'sources': srcs,
         'gaps': list(gaps), 'route': route, 'deadlines': list(deadlines), 'languageOfInstruction': language,
         'verified': day}
    if fee is not None:
        x['fee'] = fee
    if english_fields is not None:  # only these fields have an English-taught degree; None keeps the language rule
        x['englishTaughtPrograms'] = list(english_fields)
    if founded:
        x['founded'] = founded
    if annual:  # published yearly tuition range (min, max) for the match page
        x['annualCost'] = annual
    PLAN.setdefault(code, []).append(x)


PLAN = {}
LANG_CODE = {'Chinese': 'zh', 'Chinese and English': 'zh'}
# Where each country's research file lives (default research/europe).
RESEARCH_DIR = {'cn': 'research/china'}
COUNTRY = {}
# Shown strings that are built by the site from record fields (date + time + zone, teaching language).
SHOWN = [T('English and Italian', 'Английский и итальянский'), T('Spanish and Valencian', 'Испанский и валенсийский'), T('German, Italian and English', 'Немецкий, итальянский и английский'),
         T('7 March 2027, 23:59 CET', '7 марта 2027, 23:59 по центральноевропейскому времени'),
         T('28 April 2027, 12:00 CET', '28 апреля 2027, 12:00 по центральноевропейскому времени'),
         T('1 March 2027, 23:59 CET', '1 марта 2027, 23:59 по центральноевропейскому времени'), T('English and French', 'Английский и французский'),
         T('English or French', 'Английский или французский'), T('English and Spanish', 'Английский и испанский'),
         T('Spanish and English', 'Испанский и английский'), T('English or bilingual', 'Английский или двуязычно'), T('Spanish', 'Испанский'),
         T('18 November 2026, 23:59 CET', '18 ноября 2026, 23:59 по центральноевропейскому времени'),
         T('20 January 2027, 23:59 CET', '20 января 2027, 23:59 по центральноевропейскому времени'),
         T('3 June 2027, 12:00 CET', '3 июня 2027, 12:00 по центральноевропейскому времени'),
         T('Universidad Europea admission advisers', 'Консультанты по приёму Universidad Europea'),
         T('Valencian pre-enrolment', 'Предрегистрация в вузы Валенсии')]

SHOWN_CN = []  # filled by china_expansion_cn.py
here = os.path.dirname(os.path.abspath(__file__))
for name in ('europe_expansion_it', 'europe_expansion_fr', 'europe_expansion_es', 'china_expansion_cn', 'china_expansion_grants'):
    f = os.path.join(here, name + '.py')
    if os.path.exists(f):
        exec(open(f, encoding='utf-8').read())


def main():
    for code, entries in PLAN.items():
        p = ROOT / RESEARCH_DIR.get(code, 'research/europe') / ('country-%s.json' % code)
        d = json.loads(p.read_text(encoding='utf-8')) if p.exists() else {'country': {'code': code}, 'universities': []}
        p.parent.mkdir(parents=True, exist_ok=True)
        new_ids = [e['id'] for e in entries]
        assert len(new_ids) == len(set(new_ids)), code
        kept = [u for u in d['universities'] if u['id'] not in new_ids]
        by_id = {e['id']: e for e in entries}
        # entries that replace an existing profile keep its position; new ones follow
        out = [by_id.get(u['id'], u) for u in d['universities']]
        out += [e for e in entries if e['id'] not in [u['id'] for u in d['universities']]]
        d['universities'] = out
        if code in COUNTRY:
            d['country'].update(COUNTRY[code])
        p.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding='utf-8')
        print(code, len(out), 'profiles;', len(kept), 'kept unchanged')
    p = ROOT / 'research/europe/expansion-shown-strings.json'
    p.write_text(json.dumps(SHOWN, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    if SHOWN_CN:
        p = ROOT / 'research/china/shown-strings.json'
        p.write_text(json.dumps(SHOWN_CN, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()

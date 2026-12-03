# -*- coding: utf-8 -*-
"""Remove repeated paragraphs from the eight Europe starter profiles (November 2026 batch).

The starter builder copied one paragraph into several fields (documents, notes, every
English and academic sub-field, interview, recommendations, essay), so a profile page
showed the same text up to 16 times. No fact is changed here: each text is kept once,
in the field where it belongs, and Bologna's single paragraph is split into the parts
it already stated. Figures, dates, sources and check dates stay as they were.

    python3 tools/europe_starter_dedupe.py && (cd tools && python3 europe_batch.py)
Re-running changes nothing.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STARTER = {'it': ['bocconi-university', 'university-of-bologna'],
           'fr': ['ecole-polytechnique', 'essec-business-school', 'epita'],
           'es': ['carlos-iii-university-of-madrid', 'ie-university', 'autonomous-university-of-barcelona']}


def T(en, ru):
    return {'en': en, 'ru': ru}


def en(x):
    return x.get('en') if isinstance(x, dict) else x


BOLOGNA = {
    'description': T('Economics and Finance (CLEF) — a three-year first-cycle degree taught in English in Bologna, with restricted admission.',
                     'Economics and Finance (CLEF) — трёхлетний бакалавриат на английском в Болонье с конкурсным приёмом.'),
    'documents': [T('A foreign school qualification obtained after at least twelve years of schooling.',
                    'Иностранный школьный документ, полученный после не менее 12 лет обучения.'),
                  T('Application on Studenti Online and an entrance examination; applicants who need a visa also complete the separate Universitaly steps.',
                    'Заявка в Studenti Online и вступительный экзамен; кандидатам, которым нужна виза, — ещё отдельные шаги Universitaly.')],
    'notes': [T('The enrolment page read describes the 2026/27 route; the exact 2027/28 call and its test rules are not established.',
                'Прочитанная страница зачисления описывает маршрут 2026/27; точный конкурс 2027/28 и правила теста не установлены.')],
    'english': T('Language-score thresholds for this English-taught degree are not established on the page read.',
                 'Минимальные языковые баллы для этой англоязычной программы на прочитанной странице не установлены.'),
}


def dedupe(u):
    if u['id'] == 'university-of-bologna':
        u['description'] = u['programme'] = BOLOGNA['description']
        u['documents'] = BOLOGNA['documents']
        u['notes'] = BOLOGNA['notes']
        u['english']['note'] = BOLOGNA['english']
        u['academic']['internationalQualifications'] = None
        old = 'Economics and Finance (CLEF) is a three-year'
        for k in ('ielts', 'toefl'):
            if isinstance(u['english'].get(k), dict) and (en(u['english'][k].get('note')) or '').startswith(old):
                u['english'][k]['note'] = None
        for k in ('sat', 'act'):
            if (en(u['academic'][k].get('note')) or '').startswith(old):
                u['academic'][k]['note'] = None
        if (en(u['academic'].get('otherTests')) or '').startswith(old):
            u['academic']['otherTests'] = None
        r = u.get('route') or {}
        if (en((r.get('english') or {}).get('alternatives')) or '').startswith(old):
            r['english']['alternatives'] = None
        ra = r.get('academic') or {}
        for k in ('entryRequirements', 'note'):
            if (en(ra.get(k)) or '').startswith(old):
                ra[k] = BOLOGNA['documents'][1] if k == 'note' else BOLOGNA['documents'][0]
        u['gaps'] = [BOLOGNA['notes'][0] if (en(g) or '').startswith(old) else g for g in u.get('gaps', [])]
        if r.get('documents') and (en(r['documents'][0]) or '').startswith(old):
            r['documents'] = BOLOGNA['documents']
    e, a = u['english'], u['academic']
    if isinstance(e.get('duolingo'), dict) and en(e['duolingo'].get('note')) == en(e.get('note')):
        e['duolingo']['note'] = None
    eng_note, quals = en(e.get('note')), en(a.get('internationalQualifications'))
    costs_head = en((u.get('costs') or {}).get('headline'))
    # English: the shared paragraph stays in english.note only.
    for k in ('ielts', 'toefl'):
        if isinstance(e.get(k), dict) and en(e[k].get('note')) == eng_note:
            e[k]['note'] = None
    if en(e.get('waiver')) == eng_note:
        e['waiver'] = None
    # Academic: the shared paragraph stays in one place — the documents list when it
    # already holds it, otherwise internationalQualifications.
    in_docs = any(en(d) == quals for d in u.get('documents', []))
    for k in ('sat', 'act'):
        if isinstance(a.get(k), dict) and en(a[k].get('note')) == quals:
            a[k]['note'] = None
    if en(a.get('otherTests')) == quals:
        a['otherTests'] = None
    if in_docs and quals:
        a['internationalQualifications'] = None
    for k in ('interview', 'recommendations', 'essay'):
        if u.get(k) is not None and en(u[k]) in (quals, eng_note, en(u.get('documents', [None])[0]) if u.get('documents') else None):
            u[k] = None
    # Requirement route block: keep the entry-rules paragraph once.
    r = u.get('route') or {}
    ra = r.get('academic') or {}
    if ra.get('note') is not None and en(ra.get('note')) == en(ra.get('entryRequirements')):
        ra['note'] = None
    if r.get('documents'):
        r['documents'] = [d for d in r['documents'] if en(d) != en(ra.get('entryRequirements'))]
    re_ = r.get('english') or {}
    if re_.get('waiver') is not None and en(re_.get('waiver')) == en(re_.get('note')):
        re_['waiver'] = None
    # Documents: drop the English paragraph (it has its own section).
    u['documents'] = [d for d in u.get('documents', []) if en(d) != eng_note]
    # Notes: drop texts shown elsewhere on the profile.
    shown = {en(u.get('description')), eng_note, quals, costs_head} | {en(d) for d in u.get('documents', [])}
    u['notes'] = [n for n in u.get('notes', []) if en(n) not in shown]
    return u


def main():
    for code, ids in STARTER.items():
        p = ROOT / 'research/europe' / ('country-%s.json' % code)
        d = json.loads(p.read_text(encoding='utf-8'))
        for u in d['universities']:
            if u['id'] in ids:
                dedupe(u)
        p.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding='utf-8')
    print('starter profiles de-duplicated')


if __name__ == '__main__':
    main()

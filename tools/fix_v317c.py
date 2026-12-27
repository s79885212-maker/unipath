# -*- coding: utf-8 -*-
"""v317: award timing already stated on the pages: Berea, UTokyo and Okayama (JASSO)."""
import io, re
from us200_std import L, flush, ROOT
import json
j = lambda v: json.dumps(v, ensure_ascii=False)
def sub(path, a, b):
    p = ROOT + '/' + path; s = io.open(p, encoding='utf-8').read(); assert s.count(a) == 1, (path, s.count(a), a[:80]); io.open(p, 'w', encoding='utf-8').write(s.replace(a, b))
def scope(path, name):
    p = ROOT + '/' + path; s = io.open(p, encoding='utf-8').read(); i = s.index(name); m = re.compile(r'"?deadline"?: null,').search(s, i); assert m and m.start() - i < 700
    io.open(p, 'w', encoding='utf-8').write(s[:m.end()] + " deadlineScope: 'no-separate-application'," + s[m.end():])
import sys
for f in ('data/universities.js', 'data/universities.us.js', 'data/universities.jp.js', 'data/award-details.js', 'data/admission-profiles.js', 'data/universities.us2.js'):
    try: s = io.open(ROOT + '/' + f, encoding='utf-8').read()
    except IOError: continue
    for n in ('Berea College Tuition Promise Scholarship', 'UTokyo Design Merit-Based Scholarship'):
        if n in s and re.search(re.escape(n) + r'.{0,700}?"?deadline"?: null', s, re.S): scope(f, n); print(f, n)
old = re.search(r'\{"name": "JASSO honors scholarship".*?\}', io.open(ROOT + '/data/universities.jp.js', encoding='utf-8').read()).group(0)
d = json.loads(old)
d.update(name=L('JASSO scholarship for new arrivals', 'Стипендия JASSO для приехавших студентов'), amount=L('¥48,000 a month for the first six months after arrival', '¥48 000 в месяц первые шесть месяцев после приезда'),
         eligibility=L('Students living outside Japan when admitted', 'Студенты, которые при зачислении живут не в Японии'), deadlineScope='no-separate-application',
         application=L('Okayama University applies on behalf of its new students.', 'Университет Окаямы сам подаёт заявку за новых студентов.'))
sub('data/universities.jp.js', old, j(d))
flush()

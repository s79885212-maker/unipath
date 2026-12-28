# -*- coding: utf-8 -*-
"""v319: Dartmouth's current family income limits; read on 28 December 2026."""
from us200_std import L, flush
from fix_v317 import block, j

OLD = ('Dartmouth is need-blind for all applicants regardless of citizenship and meets 100% of demonstrated need with no loans. '
       'Families with income up to $65,000 and typical assets have no parent contribution; families up to $125,000 are guaranteed a full-tuition scholarship — both apply regardless of citizenship.')

def main():
    block('data/universities.us2.js', 'dartmouth-college', [
        ("'%s'" % OLD, j(L(
            'Dartmouth is need-blind for all applicants regardless of citizenship and meets 100% of demonstrated need with no required loans. '
            'With typical assets, families earning below $125,000 a year have no parent contribution, and families earning $125,000–$175,000 can expect scholarships that cover full tuition. '
            'The student still contributes from summer earnings, a campus job or savings. Read on 28 December 2026 at financialaid.dartmouth.edu.',
            'Dartmouth не учитывает платёжеспособность при отборе, независимо от гражданства, и покрывает 100% подтверждённой потребности без обязательных займов. '
            'При обычных активах семьи с доходом ниже $125 000 в год освобождены от родительского взноса, а при доходе $125 000–175 000 стипендия покрывает всю стоимость обучения. '
            'Сам студент вносит небольшую часть из летнего заработка, работы на кампусе или сбережений. Прочитано 28 декабря 2026 на financialaid.dartmouth.edu.'))),
    ])
    flush()

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
import csv
from pathlib import Path
src=Path('/home/ubuntu/galio_research/galio_matches_553.csv')
rows=list(csv.DictReader(src.open(encoding='utf-8-sig')))
print('FIELDS', '|'.join(rows[0].keys()))
for profile in sorted({r['profile'] for r in rows}):
    own=[r for r in rows if r['profile']==profile and r.get('build_class')=='AP probable' and r.get('result') in {'Victoire','Défaite'}]
    for outcome in ['Victoire','Défaite']:
        subset=[r for r in own if r['result']==outcome]
        def score(r):
            k,d,a=(int(r.get(x) or 0) for x in ('kills','deaths','assists'))
            return (k+a)/(max(1,d))
        subset.sort(key=score,reverse=True)
        print('\n',profile,'—',outcome,'n=',len(subset))
        for r in subset[:3]:
            print(r.get('match_id'),r.get('region'),r.get('rune_keystone'),r.get('kills'),r.get('deaths'),r.get('assists'),r.get('cs'),round(score(r),2),r.get('items_text','')[:130])

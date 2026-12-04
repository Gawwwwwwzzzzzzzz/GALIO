#!/usr/bin/env python3
"""Parse les inventaires finaux concaténés via les noms français Data Dragon."""
import csv
import json
from collections import Counter, defaultdict
from pathlib import Path

PATCH = '16.23.1'
CATALOG = Path(f'/tmp/galio_item_fr_{PATCH}.json')
SRC = Path('/home/ubuntu/galio_research/galio_matches_553.csv')
OUT = Path('/home/ubuntu/galio-ap-matchup/item_frequency_analysis.json')
raw = json.loads(CATALOG.read_text(encoding='utf-8'))
items = []
for item_id, spec in raw.get('data', {}).items():
    name = spec.get('name')
    if name and str(item_id).isdigit() and spec.get('maps', {}).get('11') is True:
        items.append((name, item_id))
items.sort(key=lambda pair: len(pair[0]), reverse=True)


def parse_inventory(text):
    found = []
    pos = 0
    text = (text or '').strip()
    while pos < len(text):
        while pos < len(text) and text[pos].isspace():
            pos += 1
        if pos >= len(text):
            break
        match = next(((name, item_id) for name, item_id in items if text.startswith(name, pos)), None)
        if match:
            found.append({'name': match[0], 'id': match[1]})
            pos += len(match[0])
        else:
            # Preserve missing tokens in a count only if no catalog string can start here.
            next_space = text.find(' ', pos)
            pos = len(text) if next_space < 0 else next_space + 1
    # Return each final inventory item once; repeated potion/ward entries are not build cores.
    unique = {}
    for item in found:
        unique[item['id']] = item
    return list(unique.values())

rows = list(csv.DictReader(SRC.open(encoding='utf-8-sig')))
ap = [r for r in rows if r.get('build_class') == 'AP probable' and r.get('result') in {'Victoire', 'Défaite'}]
stats = defaultdict(Counter)
parse_failures = []
for r in ap:
    result = r['result']
    parsed = parse_inventory(r.get('items_text', ''))
    if not parsed:
        parse_failures.append(r.get('match_id'))
    for item in parsed:
        c = stats[item['id']]
        c['name'] = item['name']
        c['games'] += 1
        c['wins'] += result == 'Victoire'
        c['losses'] += result == 'Défaite'
        c['profile_count_' + r['profile']] += 1
        c['wins_profile_' + r['profile']] += result == 'Victoire'
report = []
for item_id, c in stats.items():
    n = int(c['games'])
    report.append({
        'id': item_id,
        'name': c['name'],
        'games': n,
        'wins': int(c['wins']),
        'losses': int(c['losses']),
        'win_rate_pct': round(c['wins'] / n * 100, 1) if n else None,
    })
report.sort(key=lambda x: (-x['games'], x['name']))
result = {
    'patch_catalog': PATCH,
    'profile_rows_ap_probable': len(ap),
    'parsed_item_rows': len(ap) - len(parse_failures),
    'items': report,
    'parse_failures': parse_failures,
    'caveat': 'Item présences comptées dans l’inventaire final du résumé de profil. Le résumé n’indique pas l’ordre d’achat; les fréquences sont observationnelles, confondues par profil, matchup, patch et résultat; elles ne sont pas des WR causaux ni par champion adverse.',
}
OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(result, ensure_ascii=False, indent=2))

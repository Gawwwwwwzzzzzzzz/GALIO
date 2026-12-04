#!/usr/bin/env python3
"""Analyse descriptive des exports League of Graphs déjà collectés.
Les objets du tableau de profils sont des inventaires finaux, pas des chemins d'achat.
"""
import csv
import json
from collections import Counter, defaultdict
from pathlib import Path

SRC = Path('/home/ubuntu/galio_research/galio_matches_553.csv')
OUT = Path('/home/ubuntu/galio-ap-matchup/profile_analysis.json')
rows = list(csv.DictReader(SRC.open(encoding='utf-8-sig')))

ranked = [r for r in rows if r.get('result') in {'Victoire', 'Défaite'}]
ap = [r for r in ranked if r.get('build_class') == 'AP probable']

by_profile = defaultdict(Counter)
by_rune = defaultdict(Counter)
for r in ap:
    profile, rune, result = r['profile'], r['rune_keystone'], r['result']
    by_profile[profile]['games'] += 1
    by_profile[profile]['wins'] += result == 'Victoire'
    by_profile[profile]['losses'] += result == 'Défaite'
    by_profile[profile + '|' + rune]['games'] += 1
    by_profile[profile + '|' + rune]['wins'] += result == 'Victoire'
    by_rune[rune]['games'] += 1
    by_rune[rune]['wins'] += result == 'Victoire'

item_counts = defaultdict(Counter)
# Count item mentions in final inventory strings; this cannot recover purchase timing.
for r in ap:
    result = r['result']
    items = r.get('items_text', '')
    # Treat each space-delimited known item from the inventory text as mention by item name.
    # Product names are extracted by a stable list from the complete dataset.
    seen = set()
    for token in items.split():
        if token not in {'Brouilleur', 'oraculaire', 'Balise', 'camouflée'}:
            seen.add(token)
    # A full item-token model is intentionally not fabricated; retain item-string records
    # and summarize frequent meaningful terms as exploratory, not item winrates.
    for token in seen:
        if len(token) >= 5:
            item_counts[token]['games_with_term'] += 1
            item_counts[token]['wins_with_term'] += result == 'Victoire'

files = Counter(r.get('queue', '') for r in rows)
summary = {
    'source': str(SRC),
    'total_profile_rows': len(rows),
    'ranked_result_rows': len(ranked),
    'ranked_queues': dict(files),
    'ap_probable_games': len(ap),
    'ap_probable_by_profile': {
        k: {
            'games': int(v['games']), 'wins': int(v['wins']), 'losses': int(v['losses']),
            'win_rate_pct': round(v['wins'] / v['games'] * 100, 1) if v['games'] else None,
        }
        for k, v in sorted(by_profile.items()) if '|' not in k
    },
    'ap_probable_by_profile_and_keystone': {
        k.split('|', 1)[0] + ' — ' + k.split('|', 1)[1]: {
            'games': int(v['games']), 'wins': int(v['wins']),
            'win_rate_pct': round(v['wins'] / v['games'] * 100, 1) if v['games'] else None,
        }
        for k, v in sorted(by_profile.items()) if '|' in k
    },
    'ap_probable_by_keystone': {
        k: {'games': int(v['games']), 'wins': int(v['wins']),
            'win_rate_pct': round(v['wins'] / v['games'] * 100, 1) if v['games'] else None}
        for k, v in sorted(by_rune.items())
    },
    'caveat': 'Profile table omits opponent-mid and purchase timeline for nearly all rows. Final inventories are unordered snapshots. Do not infer matchup WR or item order from this file.',
}
OUT.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps(summary, ensure_ascii=False, indent=2))

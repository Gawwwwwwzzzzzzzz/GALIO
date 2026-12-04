import json
from pathlib import Path

project = Path('/home/ubuntu/galio-ap-matchup')
champions = json.loads(Path('/tmp/galio_champion_fr_16.23.1.json').read_text())['data']
items_root = json.loads(Path('/tmp/galio_item_fr_16.23.1.json').read_text())['data']
runes_root = json.loads(Path('/tmp/galio_runes_fr_16.23.1.json').read_text())
item_needles = [
    'Anneau de Doran', 'Sceau noir', 'Ceinture-roquette Hextech', 'Chaussures du sorcier',
    'Chaussures de sorcier', 'Sablier de Zhonya', 'Mandat impérial', 'Voleur d’âmes de Mejai',
    'Coiffe de Rabadon', 'Flamme-ombre', 'Bâton du vide', 'Onde orageuse', 'Alternateur Hextech',
    'Banshee', 'Orbe de l’oubli', 'Morellonomicon'
]
print('ITEMS EXACTS')
for n in item_needles:
    m = [(i, item['name'], item['image']['full']) for i,item in items_root.items() if item['name'].casefold()==n.casefold()]
    if not m:
        m = [(i, item['name'], item['image']['full']) for i,item in items_root.items() if n.casefold() in item['name'].casefold()]
    print(n, m[:4])
print('RUNES EXACTES')
for tree in runes_root:
    for slot in tree['slots']:
        for r in slot['runes']:
            if r['id'] in [8112,8128,8126,8139,8135,8106,8230,8224,8226,8210,8234,8275,8237,8236,8233,8242,8299,8446,8444,8473,8137,8140,8141,9101,9104,8299]:
                print(r['id'], r['name'], r['icon'])
print('CHAMPION COUNT',len(champions))

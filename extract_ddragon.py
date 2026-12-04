import json
from pathlib import Path

items = json.loads(Path('/tmp/galio_item_16.23.1.json').read_text())['data']
champions = json.loads(Path('/tmp/galio_champion_fr_16.23.1.json').read_text())['data']
needles = ['Doran\'s Ring','Hextech Rocketbelt','Sorcerer\'s Shoes','Zhonya\'s Hourglass','Imperial Mandate','Mejai\'s Soulstealer','Rabadon\'s Deathcap','Shadowflame','Void Staff','Dark Seal','Banshee\'s Veil','Oblivion Orb','Morellonomicon','Luden\'s Companion']
print('ITEMS')
for needle in needles:
    matches = [(iid, item['name'], item['image']['full']) for iid,item in items.items() if item['name'].casefold()==needle.casefold()]
    if not matches:
        matches = [(iid, item['name'], item['image']['full']) for iid,item in items.items() if needle.casefold() in item['name'].casefold()]
    print(needle, matches[:6])
print('CHAMPIONS',len(champions))
print([(c['id'],c['name'],c['title'],c['tags']) for c in champions.values() if c['name'] in ['Akali','Mordekaiser','Annie','Veigar','Fizz','Naafiri','Galio']])

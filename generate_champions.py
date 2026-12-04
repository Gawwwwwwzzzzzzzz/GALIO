import json
from pathlib import Path
src = json.loads(Path('/tmp/galio_champion_fr_16.23.1.json').read_text())['data']
rows = [{'id': c['id'], 'name': c['name'], 'title': c['title']} for c in src.values()]
rows.sort(key=lambda x: x['name'].casefold())
out = Path('/home/ubuntu/galio-ap-matchup/client/src/data/champions.ts')
out.write_text('// Données officielles Riot Data Dragon 16.23.1 (fr_FR), noms utilisés pour la recherche.\nexport const champions = '+json.dumps(rows, ensure_ascii=False, separators=(',', ':'))+' as const;\n',encoding='utf-8')
print('Wrote',len(rows),'champions to',out)

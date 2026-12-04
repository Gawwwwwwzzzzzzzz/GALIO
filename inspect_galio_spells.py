import json
from pathlib import Path
j=json.loads(Path('/tmp/Galio_fr_16.23.1.json').read_text(encoding='utf-8'))
c=j['data']['Galio']
for s in c.get('spells',[]): print(s.get('name'), '|',s.get('image',{}).get('full'))

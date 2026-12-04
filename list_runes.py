import json
from pathlib import Path
for tree in json.loads(Path('/tmp/galio_runes_fr_16.23.1.json').read_text()):
 print('\n'+tree['name'])
 for slot in tree['slots']:
  print(', '.join(f"{r['id']} {r['name']}" for r in slot['runes']))

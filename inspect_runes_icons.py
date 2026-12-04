import json
from pathlib import Path
runes=json.loads(Path('/tmp/galio_runes_fr_16.23.1.json').read_text(encoding='utf-8'))
needed={8112,8128,8230,8126,8143,8137,8135,8106,8224,8226,8275,8210,8234,8237,8233,8232,8236,8473,8444,8451,8453,8242,8446,8437,8439,8313,8345,8410}
for tree in runes:
  for slot in tree.get('slots',[]):
    for rune in slot.get('runes',[]):
      if rune.get('id') in needed:
        print(rune['id'], '|', rune['name'], '|', rune['icon'])

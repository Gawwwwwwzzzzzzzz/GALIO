import json
from pathlib import Path
j=json.loads(Path('/tmp/galio_champion_fr_16.23.1.json').read_text(encoding='utf-8'))
print('root_type',type(j).__name__)
print('root_keys',list(j.keys())[:12] if isinstance(j,dict) else 'not-dict')
d=j.get('data') if isinstance(j,dict) else None
print('data_type',type(d).__name__)
print('data_keys_sample',list(d.keys())[:5] if isinstance(d,dict) else None)
if isinstance(d,dict):
 for k,v in d.items():
  if k.casefold()=='galio' or (isinstance(v,dict) and str(v.get('id','')).casefold()=='galio'):
   print('galio_key',k,'value_keys',list(v.keys())[:15])
   print('spells',v.get('spells'))

import json
from pathlib import Path
p=Path('/tmp/galio_item_fr_16.23.1.json')
data=json.loads(p.read_text(encoding='utf-8'))['data']
need=['Anneau de Doran','Sceau noir','Ceinture-roquette Hextech','Chaussures de sorcier','Chaussures de lanceur de sorts','Sablier de Zhonya','Flamme-ombre','Coiffe de Rabadon','Bâton du vide','Voleur d’âmes de Mejai','Voleur d\'âmes de Mejai','Onde orageuse','Mandat impérial','Miroir en verre de Bandle','Protège-bras du savant','Alternateur Hextech']
for name in need:
  matches=[]
  for iid, item in data.items():
    if item.get('name') == name:
      matches.append({'id':iid,'maps':item.get('maps'),'inStore':item.get('inStore'),'description':item.get('description','')[:70]})
  if matches: print(name, json.dumps(matches,ensure_ascii=False))

import json
from pathlib import Path
p=Path('/tmp/galio_item_fr_16.23.1.json')
data=json.loads(p.read_text(encoding='utf-8'))['data']
terms=['Doran','Sceau noir','Roquette','sorcier','lanceur de sorts','Zhonya','Flamme-ombre','Rabadon','vide','Mejai','Onde orageuse','Mandat impérial','Luden','Liandry','Voile de la banshee','Banshee','Riftmaker','faille','Volonté cosmique','Protège-bras','Alternateur Hextech','Bottes']
seen=set()
for term in terms:
  print('\n##',term)
  for iid,spec in data.items():
    name=spec.get('name','')
    if term.casefold() in name.casefold() and iid not in seen:
      seen.add(iid)
      m=spec.get('maps',{})
      print(iid, '|',name,'| SR=',m.get('11'),'| stats=',spec.get('stats'),'| from=',spec.get('from'),'| into=',spec.get('into'))

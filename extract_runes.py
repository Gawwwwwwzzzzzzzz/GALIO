import json
from pathlib import Path
obj=json.loads(Path('/tmp/galio_runes_fr_16.23.1.json').read_text())
needles=['Électrocution','Moisson noire','Assaut du maraudeur','Sorcery','Arcaniste axiomatique','Ruban de mana','Transcendance','Célérité','Plaque d’os','Inébranlable','Coup bas','Arracheur d’œil','Chasseur ultime','Chasseur de trésors','Tempête menaçante','Brûlure','Concentration absolue','Manteau nuageux','Goût du sang','Triomphe','Présence d’esprit']
for tree in obj:
 print('\nTREE', tree['id'], tree['name'], tree['icon'])
 for slot in tree['slots']:
  for r in slot['runes']:
   if any(n.casefold() in r['name'].casefold() for n in needles):
    print(r['id'], r['name'], r['icon'])

from pathlib import Path
specs=[
('lan','1719428295','16 / 1 / 12'),
('kr','8469660530','16 / 1 / 14'),
('euw','7964621799','10 / 0 / 21'),
('euw','8060861886','16 / 5 / 25'),
('kr','8460800355','11 / 1 / 16'),
('kr','8473992010','9 / 2 / 25'),
]
for region,mid,kda in specs:
    f=next(iter(Path('/home/ubuntu/upload').glob(f'www.leagueofgraphs.com_fr_match_{region}_{mid}*.md')),None)
    print('\n===',mid,kda)
    if not f: print('FILE MISSING'); continue
    lines=f.read_text(encoding='utf-8').splitlines()
    occ=[i for i,s in enumerate(lines) if kda in s]
    if len(occ)<2: print('DETAILED KDA MISSING'); continue
    idx=occ[1]
    start=max((i for i in range(idx) if 'Objets chronologie des achats' in lines[i]),default=-1)
    if start<0: print('TIMELINE MISSING');continue
    for i in range(start,min(idx+1,start+45)):
        print(lines[i])

from pathlib import Path
specs=[
('euw','7976107358','19 / 5 / 22'),
('euw','8051023146','10 / 2 / 18'),
('kr','8479425799','9 / 0 / 15'),
('lan','1764416318','23 / 2 / 7'),
('lan','1719428295','16 / 1 / 12'),
('kr','8469660530','16 / 1 / 14'),
('euw','7964621799','10 / 0 / 21'),
('euw','8060861886','16 / 5 / 25'),
('kr','8460800355','11 / 1 / 16'),
('kr','8473992010','9 / 2 / 25'),
]
for region,mid,kda in specs:
    matches=list(Path('/home/ubuntu/upload').glob(f'www.leagueofgraphs.com_fr_match_{region}_{mid}*.md'))
    if not matches:
        print('\n===',mid,'FILE MISSING');continue
    lines=matches[0].read_text(encoding='utf-8').splitlines()
    kidxs=[i for i,line in enumerate(lines) if kda in line]
    if not kidxs:
        print('\\n===',mid,'KDA MISSING');continue
    # The first KDA is the roster summary, the second starts Galio's detailed block.
    kidx=kidxs[1] if len(kidxs)>1 else kidxs[0]
    sidx=next((i for i in range(kidx,len(lines)) if '### Ordre des skills' in lines[i]),None)
    didx=next((i for i in range((sidx or kidx),len(lines)) if 'Diff. de CS à 15' in lines[i]),None)
    print('\n===',mid,'KDA',kda,'line',kidx+1,'skills',None if sidx is None else sidx+1,'csdiff',None if didx is None else didx+1)
    if sidx is not None:
        for i in range(sidx,min(sidx+9,len(lines))): print(lines[i])
    if didx is not None:
        for i in range(didx,min(didx+3,len(lines))): print(lines[i])

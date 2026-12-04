import concurrent.futures
import re
from pathlib import Path
import requests

root = Path(__file__).parent
source = (root / "client/src/data/matchups.ts").read_text(encoding="utf-8")
patch = re.search(r'PATCH = "([^"]+)"', source).group(1)
champions_match = re.search(r'MIDLANE_IDS = \[(.*?)\] as const', source, re.S)
champion_ids = re.findall(r'"([A-Za-z0-9]+)"', champions_match.group(1))
item_ids = sorted(set(re.findall(r'"(\d+)"', source)))
rune_paths = sorted(set(re.findall(r'"(perk-images/[^\"]+)"', source)))
spell_names = re.findall(r'icon: `\$\{SPELL\}([^`]+)`', source)
urls = {}
for champion in champion_ids:
    urls[f"champion:{champion}"] = f"https://ddragon.leagueoflegends.com/cdn/{patch}/img/champion/{champion}.png"
for item in item_ids:
    urls[f"item:{item}"] = f"https://ddragon.leagueoflegends.com/cdn/{patch}/img/item/{item}.png"
for path in rune_paths:
    urls[f"rune:{path.split('/')[-1]}"] = f"https://ddragon.leagueoflegends.com/cdn/img/{path}"
for spell in spell_names:
    urls[f"spell:{spell}"] = f"https://ddragon.leagueoflegends.com/cdn/{patch}/img/spell/{spell}"

def check(entry):
    label, url = entry
    try:
        response = requests.get(url, timeout=18, stream=True)
        status = response.status_code
        response.close()
        return label, status, url
    except Exception as exc:
        return label, f"ERROR {type(exc).__name__}", url

with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
    results = list(pool.map(check, urls.items()))
failures = [row for row in results if row[1] != 200]
print(f"{len(results) - len(failures)}/{len(results)} icons HTTP 200; patch {patch}")
for label, status, url in failures:
    print(f"{status} {label} {url}")

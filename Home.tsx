// Forge Index — manuel tactique éditorial, ivoire/ardoise/cuivre; une fiche AP mid lisible en quelques secondes.
import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, ExternalLink, Search, Shield, Sparkles, Swords, Target, Timer, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { champions } from "@/data/champions";
import { DATA_NOTE, iconForChampion, iconForItem, matchupPlans, MIDLANE_IDS, MID_FLEX_IDS, PATCH, QUICK_PICK_IDS, RUNE_GLOBAL_STATS, SPELL_ICONS, type EvidenceCase, type ItemStep, type MatchupPlan, type RuneChoice, type SkillKey } from "@/data/matchups";

const logoUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663918956181/LJH9XNQypK4bjVpgAopuZK/forge-index-mark-ggS4stwBQ33NpeJ7nYHyz9.png";
const heroUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663918956181/LJH9XNQypK4bjVpgAopuZK/forge-index-hero-UyLNK66pDzA8BbFvkJsNxu.webp";
const sealUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663918956181/LJH9XNQypK4bjVpgAopuZK/forge-index-seal-4Z72BoZ935EGR9VfruUCbB.webp";
const MID_SET = new Set<string>(MIDLANE_IDS);
const FLEX_SET = new Set<string>(MID_FLEX_IDS);
type Champion = typeof champions[number];
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").trim();
const midChampions = champions.filter((champion) => MID_SET.has(champion.id));
function hashMidId() {
  let fromHash = "";
  try { fromHash = decodeURIComponent(window.location.hash.slice(1)); } catch { return ""; }
  if (MID_SET.has(fromHash)) return fromHash;
  return MIDLANE_IDS.find((id) => id.toLocaleLowerCase("en") === fromHash.toLocaleLowerCase("en")) ?? "";
}
function currentMidId() {
  const fromHash = hashMidId();
  if (fromHash) return fromHash;
  try {
    const saved = window.localStorage.getItem("galio-matchup-last");
    if (saved && MID_SET.has(saved)) return saved;
  } catch { /* La page reste utilisable si le stockage est bloqué. */ }
  return "Annie";
}
function championById(id: string): Champion { return midChampions.find((champion) => champion.id === id) ?? midChampions[0]; }
function RuneChip({ rune }: { rune: RuneChoice }) {
  return <div className="rune-chip" title={rune.name}><img src={rune.icon} alt="" /><span>{rune.name}</span></div>;
}
function ItemTile({ item, index }: { item: ItemStep; index: number }) {
  return <div className={`item-step ${item.optional ? "item-step-optional" : ""}`}>
    <div className="item-art-wrap"><span className="item-index">{String(index + 1).padStart(2, "0")}</span><img src={iconForItem(item.id)} alt={item.name} /></div>
    <div className="item-caption"><span className="item-name">{item.name}</span><span className="item-phase">{item.optional ? "Si avance / situation" : item.phase}</span></div>
  </div>;
}
function EvidenceRow({ match }: { match: EvidenceCase }) {
  const resultClass = match.result === "Victoire" ? "case-result win" : "case-result loss";
  return <article className="case-row">
    <div className="case-head"><span className={resultClass}>{match.result}</span><strong>{match.profile}</strong><span className="case-kda">{match.kda}</span>{match.cs15 !== undefined && <span className={match.cs15 >= 0 ? "case-cs up" : "case-cs down"}>{match.cs15 > 0 ? "+" : ""}{match.cs15} CS · 15</span>}</div>
    <div className="case-detail"><span><b>Rune</b> {match.rune}</span>{match.summoners && <span><b>Invocateurs</b> {match.summoners}</span>}{match.spells && <span><b>Sorts</b> {match.spells}</span>}<span><b>Items</b> {match.build}</span><a href={match.href} target="_blank" rel="noreferrer" aria-label={`Ouvrir la partie de ${match.profile}`}><ExternalLink size={14} /></a></div>
  </article>;
}
function SkillPlan({ start, maxOrder }: { start: SkillKey[]; maxOrder: SkillKey[] }) {
  return <div className="skill-card">
    <div className="skill-topline"><div className="subhead"><WandSparkles size={15} /> ORDRE DES SORTS</div><span className="skill-ult">R aux niveaux 6 / 11 / 16</span></div>
    <div className="skill-start" aria-label={`Ordre de départ ${start.join(", ")}`}>
      {start.map((key, index) => <div className="skill-level" key={`${key}-${index}`}><small>NIV. {index + 1}</small><img src={SPELL_ICONS[key].icon} alt="" /><strong>{key}</strong><span>{SPELL_ICONS[key].name}</span></div>)}
    </div>
    <div className="skill-max"><span>MAX CONSEILLÉ</span><strong>{maxOrder.join(" > ")}</strong><small>Ordre de départ adapté au matchup; max principal présenté ici.</small></div>
  </div>;
}

export default function Home() {
  const [selectedId, setSelectedId] = useState<string>(currentMidId);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const selected = championById(selectedId);
  const plan: MatchupPlan = matchupPlans[selected.id];
  const cases = plan.evidence ?? [];
  const exact = cases.length > 0;

  useEffect(() => {
    try { window.localStorage.setItem("galio-matchup-last", selected.id); } catch { /* Optionnel. */ }
  }, [selected.id]);
  useEffect(() => {
    if (!hashMidId()) window.history.replaceState({ matchup: selected.id }, "", `#${encodeURIComponent(selected.id)}`);
  }, []);
  useEffect(() => {
    const syncFromUrl = () => {
      const id = hashMidId();
      if (id) setSelectedId(id);
    };
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => { window.removeEventListener("hashchange", syncFromUrl); window.removeEventListener("popstate", syncFromUrl); };
  }, []);
  const filteredChampions = useMemo(() => {
    const needle = normalize(query);
    const list = !needle ? midChampions : midChampions.filter((champion) => normalize(`${champion.name} ${champion.id} ${champion.title}`).includes(needle));
    return list;
  }, [query]);
  const chooseChampion = (champion: Champion) => {
    setSelectedId(champion.id);
    const hash = `#${encodeURIComponent(champion.id)}`;
    if (window.location.hash !== hash) window.history.pushState({ matchup: champion.id }, "", hash);
    try { window.localStorage.setItem("galio-matchup-last", champion.id); } catch { /* La sélection reste à jour en mémoire. */ }
    setQuery(""); setOpen(false);
  };
  const chooseQuick = (id: string) => { const champion = midChampions.find((entry) => entry.id === id); if (champion) chooseChampion(champion); };

  return <div className="forge-site">
    <header className="topbar" id={selected.id}>
      <a className="brand" href={`#${encodeURIComponent(selected.id)}`} aria-label="Forge Galio, revenir en haut"><span className="brand-mark"><img src={logoUrl} alt="" /></span><span className="brand-lockup"><strong>FORGE / GALIO</strong><small>INDEX DE MATCHUP</small></span></a>
      <div className="top-meta"><span className="top-status"><i /> GALIO AP · MID</span><span className="patch-pill">PATCH {PATCH}</span></div>
    </header>
    <main id="top" className="site-main">
      <section className="hero-band" style={{ backgroundImage: `linear-gradient(90deg, rgba(247,244,236,.97) 0%, rgba(247,244,236,.90) 53%, rgba(247,244,236,.22) 100%), url(${heroUrl})` }}>
        <div className="hero-copy"><div className="eyebrow"><span>01</span> PRÉ-GAME <b /> GUIDE RAPIDE · AP MID</div><h1>Lis le mid.<br /><em>Forge ta lane.</em></h1><p>Rune, premier achat, ordre de sorts et plan de vague.<br className="desktop-break" /> Une fiche de matchup, sans détour.</p></div>
        <div className="hero-index"><strong>{midChampions.length.toString().padStart(2, "0")}</strong><span>MID MATCHUPS</span></div>
      </section>
      <div className="workbench">
        <aside className="selection-panel">
          <div className="section-kicker"><span>01</span> SÉLECTION DU MATCHUP</div><h2>Qui est en face ?</h2><p className="muted-copy">Pool filtré aux picks Middle et flex mid courants.</p>
          <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="outline" role="combobox" aria-expanded={open} className="champion-trigger"><span className="trigger-leading"><img src={iconForChampion(selected.id)} alt="" /><span><small>ADVERSAIRE MID</small><strong>{selected.name}</strong></span></span><ChevronDown size={18} /></Button></PopoverTrigger>
            <PopoverContent className="champion-popover" align="start"><Command shouldFilter={false}><div className="command-search-wrap"><Search size={16} /><CommandInput placeholder="Nom FR, nom anglais ou ID…" value={query} onValueChange={setQuery} /></div><CommandList>{filteredChampions.length === 0 && <CommandEmpty>Aucun midlaner trouvé.</CommandEmpty>}<CommandGroup heading="Middle · patch 16.23">{filteredChampions.map((champion) => <CommandItem key={champion.id} value={champion.id} onSelect={() => chooseChampion(champion)}><img className="champion-option-icon" src={iconForChampion(champion.id)} alt="" /><span>{champion.name}</span>{FLEX_SET.has(champion.id) && <small className="flex-tag">FLEX</small>}{champion.id === selected.id && <Check className="command-check" size={16} />}</CommandItem>)}</CommandGroup></CommandList></Command></PopoverContent>
          </Popover>
          <div className="quick-picks"><span className="mini-label">ACCÈS RAPIDE</span><div className="quick-pick-list">{QUICK_PICK_IDS.map((id) => <button className={selected.id === id ? "quick-chip active" : "quick-chip"} key={id} onClick={() => chooseQuick(id)}>{championById(id).name}</button>)}</div></div>
          <div className="selection-note"><span className="note-symbol"><Shield size={16} /></span><span><strong>Galio AP d’abord</strong><small>La voie tank n’apparaît pas par défaut.</small></span></div>
          <div className="sample-stamp"><span className="sample-dot" /> {cases.length ? `${cases.length} FICHE${cases.length > 1 ? "S" : ""} DE MATCH VÉRIFIÉE${cases.length > 1 ? "S" : ""}` : "PAS DE MATCHUP DIRECT VÉRIFIÉ"}</div>
        </aside>

        <section key={selected.id} className="recommendation-panel matchup-enter" aria-live="polite" aria-atomic="false">
          <div className="recommendation-head"><div className="opponent-lockup"><div className="matchup-medallion"><div className="medallion-back"><img src={sealUrl} alt="" /></div><span className="medallion-ring"><img className="opponent-portrait" src={iconForChampion(selected.id)} alt="" /></span><img className="galio-mini" src={iconForChampion("Galio")} alt="" /><span className="medallion-mark">AP</span></div><div><div className="section-kicker"><span>02</span> FICHE DE MATCHUP</div><h2>Galio <span>contre</span> {selected.name}</h2></div></div><span className={exact ? "evidence-tag observed" : "evidence-tag"}><i />{exact ? "OBSERVÉ DANS LES PROFILS" : "RECO TACTIQUE · PAS DE WR DIRECT"}</span></div>

          <div className="fast-read"><div><span className="fast-label">PLAN IMMÉDIAT</span><strong>{plan.runePage.keystone.name}</strong></div><span className="fast-separator">/</span><div><span className="fast-label">SORTS D’INVOCATEUR</span><strong>{plan.summoners.join(" + ")}</strong></div><span className="fast-separator">/</span><div><span className="fast-label">PRIORITÉ</span><strong>{plan.maxOrder.join(" > ")}, puis R</strong></div></div>

          <div className="tactical-grid">
            <div className="rune-card"><div className="rune-card-top"><div className="subhead"><Sparkles size={15} /> RUNES</div><span className="branch-label"><img src={plan.runePage.primaryIcon} alt="" /> {plan.runePage.primaryName}</span></div>
              <div className="keystone-row"><div className="keystone-icon"><img src={plan.runePage.keystone.icon} alt="" /></div><div className="keystone-copy"><small>PIERRE ANGULAIRE</small><strong>{plan.runePage.keystone.name}</strong></div></div>
              <div className="rune-details"><div className="rune-branch"><div className="rune-branch-title"><span>PRINCIPALE</span><img src={plan.runePage.primaryIcon} alt="" /></div><div className="rune-chip-list">{plan.runePage.primaryRunes.map((rune) => <RuneChip key={rune.id} rune={rune} />)}</div></div><div className="rune-branch secondary-branch"><div className="rune-branch-title"><span>SECONDAIRE · {plan.runePage.secondaryName.toUpperCase()}</span><img src={plan.runePage.secondaryIcon} alt="" /></div><div className="rune-chip-list">{plan.runePage.secondaryRunes.map((rune) => <RuneChip key={rune.id} rune={rune} />)}</div></div></div>
              <div className="shards-row"><span>ÉCLATS</span>{plan.runePage.shards.map((shard, index) => <span className="shard-pill" key={`${shard}-${index}`}>{shard}</span>)}</div><small className="rune-context-note">{exact ? "Pierre angulaire confirmée dans la fiche; secondaires et éclats sont la recommandation." : "Page proposée tactiquement; aucune rune n’est vérifiée sur ce duel."}</small>
            </div>
            <SkillPlan start={plan.skillStart} maxOrder={plan.maxOrder} />
          </div>

          <div className="build-section"><div className="build-heading"><div><div className="subhead"><span className="order-stamp">03</span> ACHATS DANS L’ORDRE</div><h3>Le chemin de forge</h3></div><span className="build-count">{plan.items.length} ÉTAPES · CLIC AVANT GAME</span></div><div className="item-path">{plan.items.map((item: ItemStep, index) => <ItemTile key={`${selected.id}-${item.id}-${index}`} item={item} index={index} />)}</div><div className="build-scroll-cue">GLISSER POUR VOIR LA SUITE <span>→</span></div></div>

          <div className="playbook-grid"><article className="play-note early-note"><div className="note-head"><span className="note-icon"><Timer size={16} /></span><div><span className="mini-label">NIVEAUX 1–6</span><h3>Early · premier cycle</h3></div></div><p>{plan.early}</p></article><article className="play-note wave-note"><div className="note-head"><span className="note-icon"><Target size={16} /></span><div><span className="mini-label">GESTION DE VAGUE</span><h3>Quand push / laisser push</h3></div></div><p>{plan.wave}</p></article><article className="play-note scale-note"><div className="note-head"><span className="note-icon"><Swords size={16} /></span><div><span className="mini-label">APRÈS LA LANE</span><h3>Scaling · teamfight</h3></div></div><p>{plan.scale}</p></article></div>

          <div className={`proof-panel ${exact ? "has-cases" : ""}`}><div className="proof-heading"><div><span className="mini-label">NIVEAU DE PREUVE</span><strong>{exact ? `${cases.length} partie${cases.length > 1 ? "s" : ""} détaillée${cases.length > 1 ? "s" : ""} sur ce matchup` : "Pas d’adversaire mid confirmé dans les pages détaillées"}</strong></div><span className={`confidence-pill ${exact ? "direct" : "tactical"}`}>{plan.confidence.toUpperCase()}</span></div><p className="confidence-note">{plan.confidenceNote}</p>{cases.length > 0 && <div className="case-list">{cases.map((match) => <EvidenceRow key={`${match.href}-${match.profile}`} match={match} />)}</div>}</div>
        </section>
      </div>

      <section className="data-ribbon"><div className="data-ribbon-head"><div className="field-note-title"><span className="note-mark">Σ</span><div><span className="mini-label">TENDANCE GLOBALE · PAS PAR MATCHUP</span><strong>Runes des 480 builds AP probables</strong></div></div><p>Descriptif des profils transmis, non causal; matchups et positions ne sont pas connus pour tous les résumés.</p></div><div className="rune-stats">{RUNE_GLOBAL_STATS.map((stat) => <div className="rune-stat" key={stat.name}><strong>{stat.name}</strong><span>{stat.winRate}</span><small>{stat.wins}/{stat.games} wins</small></div>)}</div><small className="data-limit">{DATA_NOTE}</small></section>
      <section className="field-notes"><div className="field-note-title"><span className="note-mark">A</span><div><span className="mini-label">MÉTHODE</span><strong>Conseil lisible. Preuve séparée.</strong></div></div><p>Les profils fournis apportent 553 résumés classés; seuls les matchs ouverts avec roster, mid adverse et détails sont marqués comme observés. Les builds affichés pour les autres champions sont des plans de jeu contextuels, pas un winrate établi.</p><a href="https://op.gg/lol/champions?position=mid" target="_blank" rel="noreferrer">Pool Middle · patch 16.23</a><a href="https://developer.riotgames.com/docs/lol#data-dragon" target="_blank" rel="noreferrer">Icônes Data Dragon · {PATCH}</a></section>
    </main>
    <footer className="site-footer"><div className="footer-brand"><img src={logoUrl} alt="" /><span>FORGE / GALIO <small>OUTIL INDÉPENDANT</small></span></div><p>Les recommandations de rune et d’objets sont des conseils, pas des résultats garantis. Les statistiques globales ne mesurent pas l’efficacité d’un choix contre un champion précis.</p><p className="riot-boilerplate">Forge / Galio n’est pas approuvé par Riot Games et ne reflète pas les vues ou opinions de Riot Games. League of Legends et les propriétés associées sont des marques de Riot Games, Inc.</p></footer>
  </div>;
}

// Forge Index — recommandations de pré-game Galio AP. Stats d’échantillon descriptives; aucune causalité ou WR matchup inventée.
export const PATCH = "16.23.1";
const ITEM = `https://ddragon.leagueoflegends.com/cdn/${PATCH}/img/item/`;
const RUNE = "https://ddragon.leagueoflegends.com/cdn/img/";
const SPELL = `https://ddragon.leagueoflegends.com/cdn/${PATCH}/img/spell/`;

export type RuneChoice = { id: number; name: string; icon: string };
export type RunePage = {
  primaryName: string; primaryIcon: string; keystone: RuneChoice;
  primaryRunes: RuneChoice[]; secondaryName: string; secondaryIcon: string;
  secondaryRunes: RuneChoice[]; shards: string[];
};
export type ItemStep = { id: string; name: string; phase: string; optional?: boolean };
export type SkillKey = "Q" | "W" | "E";
export type EvidenceCase = {
  profile: string; result: "Victoire" | "Défaite"; kda: string; cs15?: number;
  rune: string; summoners?: string; spells?: string; build: string; href: string;
};
export type MatchupPlan = {
  runePage: RunePage; summoners: string[]; items: ItemStep[];
  skillStart: SkillKey[]; maxOrder: SkillKey[]; early: string; wave: string; scale: string;
  confidence: "Observation directe" | "Conseil tactique";
  confidenceNote: string; evidence?: EvidenceCase[];
};

const rune = (id: number, name: string, path: string): RuneChoice => ({ id, name, icon: `${RUNE}${path}` });
const trees = {
  domination: `${RUNE}perk-images/Styles/7200_Domination.png`,
  sorcery: `${RUNE}perk-images/Styles/7202_Sorcery.png`,
  resolve: `${RUNE}perk-images/Styles/7204_Resolve.png`,
};
const runes = {
  electro: rune(8112, "Électrocution", "perk-images/Styles/Domination/Electrocute/Electrocute.png"),
  harvest: rune(8128, "Moisson noire", "perk-images/Styles/Domination/DarkHarvest/DarkHarvest.png"),
  assault: rune(8230, "Assaut du maraudeur", "perk-images/Styles/Sorcery/PhaseRush/StormraidersSurgeRuneIcon2.png"),
  cheap: rune(8126, "Coup bas", "perk-images/Styles/Domination/CheapShot/CheapShot.png"),
  impact: rune(8143, "Ruée offensive", "perk-images/Styles/Domination/SuddenImpact/SuddenImpact.png"),
  sense: rune(8137, "Sixième sens", "perk-images/Styles/Domination/SixthSense/SixthSense.png"),
  treasure: rune(8135, "Chasseur de trésors", "perk-images/Styles/Domination/TreasureHunter/TreasureHunter.png"),
  ultimate: rune(8106, "Chasseur ultime", "perk-images/Styles/Domination/UltimateHunter/UltimateHunter.png"),
  axiom: rune(8224, "Arcaniste axiomatique", "perk-images/Styles/Sorcery/NullifyingOrb/Axiom_Arcanist.png"),
  mana: rune(8226, "Ruban de mana", "perk-images/Styles/Sorcery/ManaflowBand/ManaflowBand.png"),
  nimbus: rune(8275, "Manteau nuageux", "perk-images/Styles/Sorcery/NimbusCloak/6361.png"),
  transcend: rune(8210, "Transcendance", "perk-images/Styles/Sorcery/Transcendence/Transcendence.png"),
  celerity: rune(8234, "Célérité", "perk-images/Styles/Sorcery/Celerity/CelerityTemp.png"),
  scorch: rune(8237, "Brûlure", "perk-images/Styles/Sorcery/Scorch/Scorch.png"),
  water: rune(8232, "Marche sur l’eau", "perk-images/Styles/Sorcery/Waterwalking/Waterwalking.png"),
  bone: rune(8473, "Plaque d’os", "perk-images/Styles/Resolve/BonePlating/BonePlating.png"),
  second: rune(8444, "Second souffle", "perk-images/Styles/Resolve/SecondWind/SecondWind.png"),
  overgrowth: rune(8451, "Surcroissance", "perk-images/Styles/Resolve/Overgrowth/Overgrowth.png"),
  unflinching: rune(8242, "Inébranlable", "perk-images/Styles/Sorcery/Unflinching/Unflinching.png"),
};
const makePage = (key: "assault" | "assaultSafe" | "electro" | "electroResolve" | "electroPoke" | "harvest"): RunePage => {
  if (key === "electro") return { primaryName: "Domination", primaryIcon: trees.domination, keystone: runes.electro,
    primaryRunes: [runes.impact, runes.sense, runes.ultimate], secondaryName: "Sorcellerie", secondaryIcon: trees.sorcery,
    secondaryRunes: [runes.transcend, runes.scorch], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
  if (key === "electroResolve") return { primaryName: "Domination", primaryIcon: trees.domination, keystone: runes.electro,
    primaryRunes: [runes.impact, runes.sense, runes.ultimate], secondaryName: "Volonté", secondaryIcon: trees.resolve,
    secondaryRunes: [runes.bone, runes.overgrowth], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
  if (key === "electroPoke") return { primaryName: "Domination", primaryIcon: trees.domination, keystone: runes.electro,
    primaryRunes: [runes.impact, runes.sense, runes.treasure], secondaryName: "Sorcellerie", secondaryIcon: trees.sorcery,
    secondaryRunes: [runes.mana, runes.scorch], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
  if (key === "harvest") return { primaryName: "Domination", primaryIcon: trees.domination, keystone: runes.harvest,
    primaryRunes: [runes.cheap, runes.sense, runes.treasure], secondaryName: "Sorcellerie", secondaryIcon: trees.sorcery,
    secondaryRunes: [runes.mana, runes.celerity], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
  if (key === "assaultSafe") return { primaryName: "Sorcellerie", primaryIcon: trees.sorcery, keystone: runes.assault,
    primaryRunes: [runes.mana, runes.transcend, runes.scorch], secondaryName: "Volonté", secondaryIcon: trees.resolve,
    secondaryRunes: [runes.second, runes.overgrowth], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
  return { primaryName: "Sorcellerie", primaryIcon: trees.sorcery, keystone: runes.assault,
    primaryRunes: [runes.nimbus, runes.celerity, runes.scorch], secondaryName: "Domination", secondaryIcon: trees.domination,
    secondaryRunes: [runes.cheap, runes.treasure], shards: ["Force adaptative", "Force adaptative", "PV par niveau"] };
};

const ITEM_NAMES: Record<string, string> = {
  "1056": "Anneau de Doran", "1054": "Bouclier de Doran", "1082": "Sceau noir", "3152": "Ceinture-roquette Hextech",
  "3020": "Chaussures de sorcier", "3009": "Bottes de célérité", "3158": "Bottes de lucidité", "3111": "Sandales de Mercure",
  "3157": "Sablier de Zhonya", "4645": "Flamme-ombre", "4646": "Onde orageuse", "4005": "Mandat impérial",
  "324005": "Mandat impérial", "3041": "Voleur d’âmes de Mejai", "3089": "Coiffe de Rabadon", "3135": "Bâton du vide",
  "6655": "Écho de Luden", "6653": "Tourment de Liandry", "3102": "Voile de la banshee", "3165": "Morellonomicon",
  "4629": "Volonté cosmique", "3100": "Fléau de liche", "2420": "Protège-bras du savant", "3137": "Fleur de crypte",
  "4633": "Créateur de failles", "3116": "Bâton séculaire", "3115": "Dent de Nashor",
  "3040": "Bâton de l’archange", "6656": "Bâton de l’archange", "3145": "Alternateur Hextech",
};
const BOOT_IDS = new Set(["3020", "3009", "3158", "3111", "3117"]);
const COMPONENT_IDS = new Set(["3145", "2420"]);
const buildItems = (ids: string[], optional: string[] = []): ItemStep[] => ids.map((id, i) => ({
  id, name: ITEM_NAMES[id] ?? `Objet ${id}`,
  phase: i === 0 ? "Départ" : BOOT_IDS.has(id) ? "Bottes" : COMPONENT_IDS.has(id) ? "Composant / défense" : id === "3041" ? "Si l’avance le permet" : i === 1 ? "Premier achat" : i < 5 ? "Cœur de build" : "Adaptation",
  ...(optional.includes(id) ? { optional: true } : {}),
}));
const qwe: SkillKey[] = ["Q", "W", "E"];
const qew: SkillKey[] = ["Q", "E", "W"];
const eqw: SkillKey[] = ["E", "Q", "W"];
const wqe: SkillKey[] = ["W", "Q", "E"];
const ewq: SkillKey[] = ["E", "W", "Q"];
const maxQ: SkillKey[] = ["Q", "W", "E"];
const maxE: SkillKey[] = ["E", "W", "Q"];

type Evidence = EvidenceCase[];
const proof: Record<string, Evidence> = {
  Fizz: [{ profile: "Aviz · EUW", result: "Victoire", kda: "19/5/22", cs15: 2, rune: "Assaut du maraudeur", summoners: "Flash + Embrasement", spells: "Q–W–E; max Q > W > E", build: "Ceinture-roquette → Sorcier → Mandat → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/euw/7976107358" }],
  Lissandra: [{ profile: "TURBOSPEEDSTER · EUW", result: "Victoire", kda: "10/2/18", cs15: 47, rune: "Assaut du maraudeur", summoners: "Flash + Embrasement", spells: "Q–W–E; max Q > W > E", build: "Ceinture-roquette → Mandat → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/euw/8051023146" }],
  Swain: [
    { profile: "Iove galio · KR", result: "Victoire", kda: "9/0/15", cs15: 12, rune: "Électrocution", summoners: "Fantôme + Flash", spells: "Q–E–W; max Q > W > E", build: "Onde orageuse → Flamme-ombre → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/kr/8479425799" },
    { profile: "l벚꽃l · KR", result: "Défaite", kda: "9/2/25", cs15: -12, rune: "Assaut du maraudeur", summoners: "Téléportation + Flash", spells: "Q–E–W; max Q > W > E", build: "Ceinture-roquette → Zhonya → Mandat impérial", href: "https://www.leagueofgraphs.com/fr/match/kr/8473992010" },
  ],
  Diana: [{ profile: "AD Next · LAN", result: "Victoire", kda: "23/2/7", cs15: 26, rune: "Moisson noire", summoners: "Flash + Embrasement", spells: "Q–E–W; max Q > W > E", build: "Onde orageuse → Flamme-ombre → Rabadon / Mejai", href: "https://www.leagueofgraphs.com/fr/match/lan/1764416318" }],
  AurelionSol: [{ profile: "AD Next · LAN", result: "Victoire", kda: "16/1/12", cs15: 31, rune: "Moisson noire", summoners: "Flash + Embrasement", spells: "Q–W–E; max Q > W > E", build: "Fléau de liche → Mejai → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/lan/1719428295" }],
  Vex: [{ profile: "Iove galio · KR", result: "Victoire", kda: "16/1/14", cs15: 33, rune: "Assaut du maraudeur", summoners: "Téléportation + Flash", spells: "W–Q–E; max Q > W > E", build: "Ceinture-roquette → Sorcier → Mejai → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/kr/8469660530" }],
  Ekko: [
    { profile: "TURBOSPEEDSTER · EUW", result: "Victoire", kda: "10/0/21", cs15: 46, rune: "Assaut du maraudeur", summoners: "Flash + Embrasement", spells: "E–Q–W; max E > W > Q", build: "Volonté cosmique → Mandat → Mejai → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/euw/7964621799" },
    { profile: "l벚꽃l · KR", result: "Victoire", kda: "11/1/16", cs15: 1, rune: "Assaut du maraudeur", summoners: "Téléportation + Flash", spells: "Q–W–E; max Q > W > E", build: "Ceinture-roquette → Zhonya → Mandat → Mejai", href: "https://www.leagueofgraphs.com/fr/match/kr/8460800355" },
  ],
  Azir: [{ profile: "Aviz · EUW", result: "Défaite", kda: "16/5/25", cs15: -6, rune: "Assaut du maraudeur", summoners: "Flash + Embrasement", spells: "Q–W–E; max Q > W > E", build: "Ceinture-roquette → Mandat → Zhonya", href: "https://www.leagueofgraphs.com/fr/match/euw/8060861886" }],
};

const make = (runeKey: Parameters<typeof makePage>[0], ids: string[], skillStart: SkillKey[], maxOrder: SkillKey[], early: string, wave: string, scale: string, confidence: MatchupPlan["confidence"] = "Conseil tactique", optional: string[] = []): Omit<MatchupPlan, "evidence" | "confidenceNote"> => ({
  runePage: makePage(runeKey), summoners: ["Saut éclair", "Embrasement"], items: buildItems(ids, optional),
  skillStart, maxOrder, early, wave, scale, confidence,
});

// Pool de choix Middle OP.GG patch 16.23 (hors miroir Galio et quelques entrées de pick exceptionnel) + six flex/niches mid.
export const MIDLANE_IDS = [
  "Ahri", "Ekko", "Katarina", "TwistedFate", "Fizz", "Lissandra", "Annie", "Yone", "Yasuo", "Vladimir", "Zed", "Xerath", "Viktor", "Vex", "Lux", "Akali", "Hwei", "Leblanc", "Malzahar", "Diana", "Syndra", "Sylas", "Aurora", "Locke", "Zoe", "Kassadin", "Veigar", "AurelionSol", "Talon", "Velkoz", "Akshan", "Anivia", "Taliyah", "Orianna", "Irelia", "Qiyana", "Swain", "Pantheon", "Azir", "Naafiri", "Kayle", "Ziggs", "Cassiopeia", "Ryze", "Brand", "Tristana", "Corki", "Jayce", "Lucian", "Mordekaiser", "Renekton", "Varus",
] as const;
export const MID_FLEX_IDS = ["Corki", "Jayce", "Lucian", "Mordekaiser", "Renekton", "Varus"] as const;

const plans: Record<string, MatchupPlan> = {
  Ahri: { ...make("assault", ["1056","3152","3020","3157","4645","3089","3135"], qwe, maxQ, "Reste derrière tes sbires pour casser la ligne de charme; punis après son E manqué avec Q puis E–W.", "Laisse-la pousser si elle garde son charme; garde E pour sortir de la zone de son ultime.", "En teamfight, réserve W pour son entrée ou son carry; joue les flancs quand son charme est en recharge."), confidenceNote: "Plan tactique; aucun duel Ahri vérifié dans les historiques fournis." },
  Ekko: { ...make("assaultSafe", ["1056","3152","3009","4629","4005","3157","3041","3135"], eqw, maxQ, "Surveille son ombre de W; trade après son Q et garde E pour interrompre sa poursuite.", "Ne suis pas son double dans le brouillard; la vague près de ta tour réduit ses angles de dive.", "Les profils montrent deux victoires, mais des ouvertures de sorts/builds différentes; Mejai seulement si tu es réellement devant.", "Observation directe", ["3041"]), confidenceNote: "Deux victoires observées, profils TURBOSPEEDSTER et l벚꽃l; n=2, pas de WR de matchup fiable.", evidence: proof.Ekko },
  Katarina: { ...make("electro", ["1056","3152","3020","3157","4645","3089","3135"], wqe, maxQ, "Garde W pour son entrée et ne te bats pas sur ses dagues; Q pour farm à distance.", "Si elle quitte la lane, ping immédiatement et pousse la vague au lieu de la suivre à l’aveugle.", "Garde ton contrôle pour interrompre son ultime en combat; accélère le burst sur les cibles fragiles."), confidenceNote: "Conseil tactique sans partie Katarina mid identifiée dans les fiches détaillées." },
  TwistedFate: { ...make("electroPoke", ["1056","6655","3020","3152","4645","3089","3135"], qwe, maxQ, "Punish ses last-hits quand la carte n’est pas dorée; garde une compétence pour le stun jaune.", "Pousse juste avant son niveau 6 et ping chaque disparition; évite le roam tardif derrière lui.", "Tu peux interrompre son accès aux carries; accélère la pression latérale si son ultime est indisponible."), confidenceNote: "Conseil tactique; pas de match TF mid vérifié dans l’échantillon détaillé." },
  Fizz: { ...make("assaultSafe", ["1056","1082","3152","3020","324005","3157","3041","3089"], qwe, maxQ, "Garde W et E pour son entrée; cherche un échange court après son E, pas pendant qu’il est intouchable.", "Laisse Fizz avancer s’il conserve son saut; évite de pousser sans vision avant son niveau 6.", "Zhonya avant Mejai si son ultime menace; les profils montrent Mejai uniquement dans la partie déjà gagnée.", "Observation directe", ["3041"]), confidenceNote: "Une victoire Aviz observée (19/5/22, +2 CS à 15); rune Assaut du maraudeur et cœur Rocketbelt–Mandat–Zhonya. n=1.", evidence: proof.Fizz },
  Lissandra: { ...make("assaultSafe", ["1056","1082","3152","3020","324005","3157","4645","3089"], qwe, maxQ, "Ne dépense pas E avant qu’elle ait utilisé sa cage; trades courts après son W manqué.", "Accepte une vague vers toi si son jungler peut venir; évite de rester au contact de ses sbires gelés.", "L’ultime de Galio est utile pour répondre à son engage sur une autre lane; Zhonya reste prioritaire si tu es la cible.", "Observation directe"), confidenceNote: "Une victoire TURBOSPEEDSTER (10/2/18, +47 CS à 15); +47 est un cas isolé, pas un WR.", evidence: proof.Lissandra },
  Annie: { ...make("assaultSafe", ["1056","3152","3020","3157","3102","4645","3089"], qwe, maxQ, "Compte sa barre d’étourdissement avant d’avancer; garde W ou E pour sa fenêtre de stun.", "Laisse-la pousser si elle a son passif prêt; ne traverse pas la vague lorsqu’elle peut te stun.", "Zhonya/Banshee donnent une réponse à son burst; en combat, joue après que son stun a touché une autre cible."), confidenceNote: "Conseil tactique; aucune partie Annie mid vérifiée." },
  Yone: { ...make("assaultSafe", ["1056","3152","3020","3157","4645","3089","3135"], wqe, maxQ, "Garde W pour son retour d’E; n’échange pas au milieu de ses sbires quand son Q3 est prêt.", "Laisse avancer la vague avant son niveau 6 et conserve un sort pour répondre à son ultime.", "Zhonya est la réponse défensive si tu es sa cible; frappe ensuite la backline avec ton burst AP."), confidenceNote: "Conseil tactique; partie Yone Galio non isolée dans les fiches détaillées." },
  Yasuo: { ...make("electroResolve", ["1056","3152","3020","3157","4645","3089","3135"], wqe, maxQ, "Trade quand son bouclier passif est tombé; évite d’envoyer Q à travers son mur.", "Garde la vague près de ta tour pour réduire ses dashs; ne poursuis pas dans les sbires.", "Attends qu’il dépense son mur avant de lancer ton combo sur la cible prioritaire."), confidenceNote: "Conseil tactique sans matchup vérifié." },
  Vladimir: { ...make("assault", ["1056","6653","3020","4645","3157","3089","3135"], qwe, maxQ, "Punish après son pool; ne gaspille pas tout ton burst pendant qu’il est invulnérable.", "Pousse par fenêtres lorsque son pool est indisponible; évite les trades longs avec son sustain.", "Force les combats avant qu’il empile trop de ressources; prends anti-soin seulement si la partie le justifie."), confidenceNote: "Conseil tactique; pas de partie Vladimir détaillée parmi les profils." },
  Zed: { ...make("electroResolve", ["1056","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Prends W au niveau 1 pour encaisser sa menace; achète le protège-bras si les shurikens touchent.", "Laisse la vague venir; garde E/W pour son all-in après qu’il ait placé son ombre.", "Zhonya avant les objets de greed si son ultime te cible; rejoins les combats avec ton contrôle prêt.", "Conseil tactique", ["2420"]), confidenceNote: "Conseil tactique; achat de Protège-bras conditionnel, pas une obligation systématique." },
  Xerath: { ...make("assault", ["1056","3152","3020","4629","3157","3089","3135"], qwe, maxQ, "Évite son E avant de canaliser W; cherche les échanges quand il rate une compétence longue portée.", "Laisse la lane se rapprocher si tu ne peux pas atteindre Xerath sans perdre trop de PV.", "Utilise les angles de flanc et ton ultime pour casser son siège; ne marche pas en ligne droite sous son poke."), confidenceNote: "Conseil tactique; matchup non documenté directement." },
  Viktor: { ...make("assault", ["1056","3152","3020","4629","4645","3157","3089"], qwe, maxQ, "Trades après son rayon laser; garde E pour éviter sa zone de ralentissement.", "Évite de rester dans son champ gravitationnel; laisse pousser si son contrôle est disponible.", "Roam tôt avant ses évolutions; plus tard, attends qu’il utilise W pour entrer."), confidenceNote: "Conseil tactique; pas de Viktor dans les fiches détaillées." },
  Vex: { ...make("assaultSafe", ["1056","3152","3020","3041","3157","4645","3089"], wqe, maxQ, "Surveille son passif effrayant; avance seulement après qu’elle l’a dépensé sur la vague.", "Reste hors de son E lorsque son passif est chargé; cherche l’échange après son sort manqué.", "Les profils montrent une victoire nette avec Assaut du maraudeur; Zhonya demeure le bouton de sécurité contre son ultime.", "Observation directe", ["3041"]), confidenceNote: "Une victoire Iove galio (16/1/14, +33 CS à 15), Assaut du maraudeur; n=1.", evidence: proof.Vex },
  Lux: { ...make("assault", ["1056","6655","3020","3152","3157","4645","3089"], qwe, maxQ, "Reste derrière les sbires contre Q; entre après qu’elle a manqué son contrôle.", "Laisse la vague se rapprocher pour limiter son angle de E; évite de prendre son E gratuitement.", "Tu peux utiliser ton ultime pour la punir lorsqu’elle reste seule sur une side lane."), confidenceNote: "Conseil tactique sans match Lux détaillé." },
  Akali: { ...make("electroResolve", ["1056","3152","3020","3157","4645","3089","3135"], wqe, maxQ, "Garde W/E pour sa ruée; cherche un trade court quand son voile vient de finir.", "Laisse-la s’avancer si elle a encore son E; ne poursuis pas dans son écran de fumée.", "Zhonya si elle te verrouille avec R; sinon accélère le burst AP pour la forcer à jouer prudemment."), confidenceNote: "Conseil tactique; aucun duel Akali vérifié." },
  Hwei: { ...make("assault", ["1056","6655","3020","3152","4629","3157","3089"], qwe, maxQ, "Attends qu’il utilise son contrôle défensif; ne traverse pas les zones de sorts posées au sol.", "Laisse Hwei pousser si ses contrôles sont disponibles; avance après sa compétence de peur manquée.", "Flanque plutôt que d’entrer de face dans ses zones; Zhonya si son ultime te touche."), confidenceNote: "Conseil tactique; pas de partie Hwei mid vérifiée." },
  Leblanc: { ...make("electro", ["1056","3152","3020","3157","3102","4645","3089"], wqe, maxQ, "Garde W/E après son dash d’entrée et punis son retour; n’échange pas lorsqu’elle a ses deux chaînes.", "Maintiens la vague près de toi pour éviter ses angles de chaîne; joue autour de son retour marqué.", "Zhonya ou Banshee si elle peut te supprimer; elle est plus vulnérable après son combo dépensé."), confidenceNote: "Conseil tactique sans duel documenté." },
  Malzahar: { ...make("electroPoke", ["1056","6655","3020","4645","3165","3157","3089"], qwe, maxQ, "Casse son bouclier passif avec Q avant le combo; évite de subir son silence en restant dans la vague.", "Pousse uniquement quand le bouclier est tombé; demande une couverture si son ultime est disponible.", "Zhonya réduit la fenêtre de son ultime; après le silence, engage la backline avec Galio R."), confidenceNote: "Conseil tactique; Morellonomicon seulement si soin adverse important." },
  Diana: { ...make("harvest", ["1056","4646","3020","4645","3041","3089","3135"], qew, maxQ, "Évite son Q avant de t’avancer; garde W pour sa ruée et cherche les resets de Moisson noire en escarmouche.", "Laisse-la pousser si son bouclier/ultime peuvent forcer un trade long; punis son Q manqué.", "Le profil AD Next a gagné 23/2/7 avec Moisson noire et +26 CS à 15; Mejai/Rabadon n’est pas le build automatique derrière.", "Observation directe", ["3041"]), confidenceNote: "Une victoire AD Next (23/2/7, +26 CS à 15), Moisson noire; la fiche corrigée oppose Diana mid, pas Gnar. n=1.", evidence: proof.Diana },
  Syndra: { ...make("assault", ["1056","3152","3020","3157","4645","3089","3135"], qwe, maxQ, "Ne marche pas dans sa ligne de sphère; engage après qu’elle dépense E.", "Laisse la vague côté Galio si son stun est disponible; Q pour farm sans entrer dans sa portée.", "Si Syndra rate E, utilise cette fenêtre pour combo et reculer avant son prochain burst."), confidenceNote: "Conseil tactique; matchup non vérifié directement." },
  Sylas: { ...make("electroResolve", ["1056","3152","3020","3157","3165","4645","3089"], qwe, maxQ, "Évite les échanges prolongés où son soin s’accumule; garde E pour sa seconde entrée.", "Ne gaspille pas R si Sylas peut le voler; échange après son E manqué.", "Anti-soin uniquement si son sustain devient déterminant; son R volé ne doit pas t’empêcher de répondre aux sides."), confidenceNote: "Conseil tactique; Morellonomicon est conditionnel à son soin et à celui de son équipe." },
  Aurora: { ...make("assault", ["1056","3152","3020","4645","3157","3089","3135"], qwe, maxQ, "Garde E pour sortir de sa zone ultime; cherche un échange quand elle a dépensé son ralentissement.", "N’avance pas au travers de ses murs; conserve une sortie avant son niveau 6.", "Zhonya si l’ultime enferme Galio; évite les combats longs dans sa zone."), confidenceNote: "Conseil tactique; pas de fiche Galio–Aurora vérifiée." },
  Locke: { ...make("assault", ["1056","3152","3020","3157","4645","3089","3135"], qwe, maxQ, "Teste la portée de ses compétences sans forcer le trade; garde E pour sortir de son contrôle.", "Fais jouer la vague côté sûr avant ses premiers gros timings; ping son roam.", "Attends qu’il ait dépensé son contrôle avant de canaliser W et d’engager."), confidenceNote: "Conseil tactique prudent : nouveau pick, aucun exemple Galio identifié dans les profils." },
  Zoe: { ...make("assault", ["1056","3152","3020","3102","4645","3157","3089"], qwe, maxQ, "Reste derrière les sbires contre sa bulle; avance après sa Q manquée.", "Ne chasse pas à travers le portail; maintiens la vague là où sa bulle a moins d’angles.", "Banshee/Zhonya si la bulle décide les combats; engage après qu’elle l’a ratée."), confidenceNote: "Conseil tactique; aucun match Zoe confirmé." },
  Kassadin: { ...make("electroPoke", ["1056","4646","3020","4645","3089","3157","3135"], qwe, maxQ, "Presse avant le niveau 6 et punis ses last-hits; évite de lui offrir un échange prolongé après son bouclier.", "Garde la vague à distance de sa tour sans la perdre; fais payer ses roams tardifs.", "Termine la partie avant qu’il empile les niveaux; garde W/R pour contrôler son accès aux carries."), confidenceNote: "Conseil tactique; pas de partie Kassadin mid vérifiée." },
  Veigar: { ...make("electroPoke", ["1056","3152","3020","3157","4645","3089","3135"], qwe, maxQ, "Ne traverse pas sa cage; garde E pour en sortir ou punis-le après qu’il l’a utilisée.", "Laisse la vague au milieu ou proche de ta tour si la cage est prête; évite de pousser sans vision.", "La mobilité d’Assaut est l’alternative si tu veux roam; ne donne pas de kills qui accélèrent son scaling."), confidenceNote: "Conseil tactique; aucune fiche Veigar Galio confirmée." },
  AurelionSol: { ...make("harvest", ["1056","3100","3020","3041","3157","4645","3089"], qwe, maxQ, "Punish son canal de Q s’il s’expose; garde E pour sortir de son ralentissement.", "Pousse puis roam avant qu’il ne contrôle la vague; n’ignore pas son niveau 6.", "Le profil AD Next a gagné 16/1/12 avec Moisson noire et +31 CS à 15; Mejai seulement avec avantage concret.", "Observation directe", ["3041"]), confidenceNote: "Une victoire AD Next (16/1/12, +31 CS à 15), Moisson noire; n=1.", evidence: proof.AurelionSol },
  Talon: { ...make("electroResolve", ["1056","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Respecte son niveau 2; garde E/W après sa projection et ne le suis pas dans le brouillard.", "Laisse-le pousser avant son premier roam; ping immédiatement s’il disparaît.", "Zhonya avant le greed s’il te marque avec R; utilise ton ultime pour répondre aux side lanes."), confidenceNote: "Conseil tactique; aucun matchup Talon vérifié." },
  Velkoz: { ...make("assault", ["1056","3152","3020","4629","4645","3089","3135"], qwe, maxQ, "Évite la ligne de son E; engage après qu’il a dépensé son knock-up.", "Ne reste pas à découvert dans la vague; prends l’angle de côté plutôt que de marcher face à ses sorts.", "Annule la canalisation de son ultime avec le contrôle si possible; flanque en teamfight."), confidenceNote: "Conseil tactique sans fiche Vel’Koz." },
  Akshan: { ...make("assaultSafe", ["1054","3152","3020","3157","4645","3089","3135"], wqe, maxQ, "Respecte son auto passive et son grappin; W pour son entrée, E seulement quand le tir est terminé.", "Garde la vague sous contrôle et punis son absence au mid; n’échange pas en plein dans ses sbires.", "Zhonya si sa marque d’exécution te vise; arrive avec R sur les escarmouches latérales."), confidenceNote: "Conseil tactique; départ Bouclier de Doran proposé contre son poke, build AP maintenu." },
  Anivia: { ...make("assault", ["1056","6655","3020","3152","3157","3089","3135"], qwe, maxQ, "Évite son mur qui sépare la vague; casse son passif avant de lancer le burst.", "Dégèle la lane sans rester dans son ultime; engage après son mur utilisé.", "Zhonya pour temporiser son burst; cherche les combats lorsque son passif est en recharge."), confidenceNote: "Conseil tactique; aucun duel Anivia vérifié." },
  Taliyah: { ...make("assault", ["1056","3152","3020","4629","3157","3089","3135"], qwe, maxQ, "Évite son E avant d’utiliser ton dash; cherche l’entrée après qu’elle a dépensé ses rochers.", "Ne reste pas sur terrain travaillé; ping ses déplacements et garde R pour la contre-rotation.", "Ses murs créent des picks : attends qu’elle les pose avant de choisir ta route de teamfight."), confidenceNote: "Conseil tactique; pas de partie Galio–Taliyah vérifiée." },
  Orianna: { ...make("assault", ["1056","6655","3020","3152","4645","3157","3089"], qwe, maxQ, "Sors de la portée de sa boule après chaque Q; punis quand elle est éloignée d’Orianna.", "Accepte de céder quelques sbires plutôt que d’encaisser Q/W répétés; engage après son ultime.", "Ne groupe pas tes alliés dans sa zone; ton R est meilleur en contre-engage."), confidenceNote: "Conseil tactique; matchup non documenté dans les parties détaillées." },
  Irelia: { ...make("electroResolve", ["1056","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Ne reste pas près des sbires marqués; attends qu’elle dépense son E avant d’entrer.", "Laisse pousser et garde W/E pour sa ruée; évite un combat prolongé avec ses stacks.", "Protège-bras puis Zhonya si elle snowball; engage sur sa backline plutôt que de la poursuivre."), confidenceNote: "Conseil tactique; objets défensifs conditionnels, AP conservé." },
  Qiyana: { ...make("electroResolve", ["1056","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Garde W pour son camouflage/ultime et ne te colle pas aux murs; échange après ses éléments dépensés.", "Laisse la vague avancer si elle contrôle la rivière; garde vision des entrées de jungle.", "Zhonya si son ultime est la menace principale; regroupe loin des murs pour limiter son engage."), confidenceNote: "Conseil tactique; aucune partie contre Qiyana trouvée." },
  Swain: { ...make("electro", ["1056","4646","3020","4645","3157","3041","3135"], qew, maxQ, "Trade court avec Électrocution après son E raté; ne reste pas dans son ultime.", "Garde E pour éviter son root et ne poursuis pas dans sa zone; Morello seulement si les soins dominent.", "Les profils ont une victoire Électrocution (+12 CS) et une défaite Assaut (−12 CS); cela ne permet pas de conclure que la rune cause l’écart.", "Observation directe", ["3041"]), confidenceNote: "Deux cas détaillés : une victoire Iove (9/0/15, +12 CS) et une défaite l벚꽃l (9/2/25, −12 CS); choix de rune/build confondus par profil et partie.", evidence: proof.Swain },
  Pantheon: { ...make("electroResolve", ["1054","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Ne prends pas son stun en échangeant; W quand il s’engage et Q pour farm.", "Laisse-le pousser au début et garde un œil sur son ultime global; évite de le suivre tard.", "Réponds à ses roams par R; Zhonya si son combo ciblé te menace."), confidenceNote: "Conseil tactique; départ défensif recommandé, build AP conservé." },
  Azir: { ...make("assault", ["1056","3152","3020","4645","3157","3089","3135"], qwe, maxQ, "Ne cours pas à travers ses soldats; échange après son déplacement/knockback utilisé.", "Sa portée domine la vague : prends les sbires à distance et conserve E pour sortir de sa ligne.", "Une fiche Aviz est une défaite (16/5/25, −6 CS à 15) malgré Assaut; n’en copie pas le build comme solution gagnante.", "Observation directe"), confidenceNote: "Une défaite Aviz documentée; elle sert de contre-exemple, pas de preuve qu’Assaut ou un item est mauvais.", evidence: proof.Azir },
  Naafiri: { ...make("electroResolve", ["1056","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Garde W après ses chiens et utilise E seulement lorsqu’elle a dépensé sa ruée.", "Laisse-la avancer pour limiter les angles de poursuite; protège-toi de son all-in niveau 6.", "Protège-bras/Zhonya si elle te cible; ton burst AP répond bien à son entrée quand elle n’a plus de sortie."), confidenceNote: "Conseil tactique; aucune timeline Naafiri vérifiée." },
  Kayle: { ...make("electroPoke", ["1056","3152","3020","4645","3089","3135","3157"], qwe, maxQ, "Presse-la avant le niveau 6 sans perdre trop de PV; garde E pour son ralentissement.", "Pousse la vague et cherche les roams avant qu’elle scale; ne dive pas sous son ultime.", "Ferme la partie avec les escarmouches; ajuste ton burst si son invulnérabilité retarde le kill."), confidenceNote: "Conseil tactique; matchup non vérifié." },
  Ziggs: { ...make("assault", ["1056","6655","3020","3152","4629","3089","3135"], qwe, maxQ, "Esquive ses bombes en diagonale; avance après qu’il a dépensé son satchel.", "Laisse la vague se rapprocher si tu prends trop de poke; évite de rester sous la tour lorsque son ultime est prêt.", "Galio R peut contre-engager ses roams; cherche la side lane plutôt que de subir le siège."), confidenceNote: "Conseil tactique; aucune partie Galio–Ziggs détaillée." },
  Cassiopeia: { ...make("assaultSafe", ["1056","3152","3020","3157","3102","4645","3135"], wqe, maxQ, "Ne dash pas dans son sol; W/E pour décrocher de son ralentissement et de son ultime.", "Laisse-la pousser si sa zone anti-dash est disponible; évite les combats longs dans le poison.", "Banshee/Zhonya selon sa composition; approche après qu’elle a dépensé son contrôle."), confidenceNote: "Conseil tactique; aucun match confirmé dans l’échantillon détaillé." },
  Ryze: { ...make("assault", ["1056","6655","3020","3152","4629","3157","3135"], qwe, maxQ, "Évite de prendre plusieurs rebonds de E; trade après qu’il a dépensé sa racine.", "Laisse la vague venir si son jungler joue autour du mid; garde vision des portails/roams.", "Zhonya si son contrôle déclenche un focus; engage pendant que son root est en recharge."), confidenceNote: "Conseil tactique; matchup non vérifié." },
  Brand: { ...make("assaultSafe", ["1056","3152","3020","3157","3102","4645","3089"], qwe, maxQ, "Ne reste pas dans la vague pour éviter ses rebonds; engage après son stun raté.", "Laisse la lane venir si tu es marqué par ses flammes; ne te regroupe pas avec les sbires.", "Zhonya/Banshee selon le contrôle reçu; les combats courts limitent son dégâts sur la durée."), confidenceNote: "Conseil tactique sans match Brand mid vérifié." },
  Tristana: { ...make("electroResolve", ["1054","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Respecte son saut et ses charges; W quand elle s’engage, E pour casser le suivi.", "Laisse-la pousser au niveau 1–3; ne combats pas sous sa vague empilée.", "Protège-bras/Zhonya si elle snowball; punis son saut dépensé avec ton contrôle."), confidenceNote: "Conseil tactique; Bouclier de Doran est un départ anti-poke, cœur AP inchangé." },
  Corki: { ...make("assault", ["1056","3152","3020","4629","4645","3089","3135"], qwe, maxQ, "Esquive ses roquettes latéralement; trade lorsqu’il n’a plus son paquet/outil d’engage.", "Garde la vague jouable et ping son déplacement; ne le suis pas dans les couloirs sans vision.", "Zhonya si son package force le combat; utilise R pour créer une supériorité sur une autre lane."), confidenceNote: "Flex mid; conseil tactique, aucun cas Corki vérifié dans les profils." },
  Jayce: { ...make("assault", ["1054","3152","3020","4629","3157","4645","3089"], qwe, maxQ, "Commence Bouclier de Doran si le poke est lourd; avance après son knockback.", "Laisse Jayce pousser plutôt que de perdre la moitié de tes PV; ping ses bascules vers la rivière.", "Flanque après qu’il a dépensé son recul; la valeur de Galio vient du contre-engage et du roam."), confidenceNote: "Flex mid; plan anti-poke, aucun duel direct confirmé." },
  Lucian: { ...make("electroResolve", ["1054","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Prends W/E pour ne pas offrir un échange gratuit à ses dashs; punit son dash dépensé.", "Laisse-le pousser les premières vagues; évite les trades ouverts où il peut enchaîner les autos.", "Protège-bras et Zhonya si nécessaire; engage plutôt après qu’il a utilisé E."), confidenceNote: "Flex mid; Bouclier de Doran et composants défensifs sont conditionnels." },
  Mordekaiser: { ...make("assaultSafe", ["1056","3152","3020","6653","3157","3135","3089"], qew, maxQ, "Trade court puis décroche; garde E pour son avancée et ne reste pas dans son cercle.", "Laisse-le pousser si son E est disponible; n’entre pas en mêlée lorsqu’il peut lancer son ultime.", "Liandry/Void contre PV et résistance magique; garde un sort de sortie pour son ultime."), confidenceNote: "Flex mid; AP orienté kite, aucune timeline Mordekaiser mid vérifiée." },
  Renekton: { ...make("electroResolve", ["1054","3152","3020","2420","3157","4645","3089"], wqe, maxQ, "Garde W quand sa jauge est chargée et ne le laisse pas enchaîner deux dashs.", "Laisse la vague près de ta tour jusqu’à ses ressources dépensées; protège-toi du dive niveau 6.", "Protège-bras/Zhonya si son all-in décide le combat; reste AP et vise ses carries."), confidenceNote: "Flex mid; plan défensif conditionnel, build tank non imposé." },
  Varus: { ...make("assault", ["1054","3152","3020","3102","4645","3089","3135"], qwe, maxQ, "Bouclier de Doran si le poke Q est trop lourd; engage après son ultime ou E manqué.", "Ne reste pas aligné avec les sbires; garde E pour éviter l’enracinement.", "Banshee si son ultime engage les combats; Galio R peut contre-initier lorsqu’il est immobile."), confidenceNote: "Flex mid; conseil tactique, aucun matchup détaillé dans les profils." },
};

export const matchupPlans = plans;
export const QUICK_PICK_IDS = ["Akali", "Annie", "Ekko", "Fizz", "Swain", "Veigar"];
export const SPELL_ICONS: Record<SkillKey, { name: string; icon: string }> = {
  Q: { name: "Vents de guerre", icon: `${SPELL}GalioQ.png` },
  W: { name: "Bouclier de Durand", icon: `${SPELL}GalioW.png` },
  E: { name: "Horion de la justice", icon: `${SPELL}GalioE.png` },
};
export const ULTIMATE_SPELL = { name: "Entrée héroïque", icon: `${SPELL}GalioR.png` };
export const RUNE_GLOBAL_STATS = [
  { name: "Assaut du maraudeur", games: 327, wins: 205, winRate: "62,7 %" },
  { name: "Moisson noire", games: 74, wins: 51, winRate: "68,9 %" },
  { name: "Électrocution", games: 44, wins: 26, winRate: "59,1 %" },
];
export const DATA_NOTE = "553 parties classées de six profils; 480 builds AP probables par heuristique d’objets, rôle non vérifié dans chaque résumé. Les 10 fiches détaillées sont des observations ponctuelles sélectionnées, pas un échantillon aléatoire ni un WR causal.";
export function iconForItem(id: string) { return `${ITEM}${id}.png`; }
export function iconForChampion(id: string) { return `https://ddragon.leagueoflegends.com/cdn/${PATCH}/img/champion/${id}.png`; }

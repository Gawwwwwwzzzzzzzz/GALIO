# Direction visuelle — Galio AP Matchup

## Trois pistes

- **Forge Index** — Interface claire de préparation compétitive, comme un carnet tactique gravé dans la pierre : sobre, précise et orientée décision. **Probabilité : 0,037**
- **Night Rift Console** — Tableau d’opérations sombre et dense, avec contrastes nets et ambiance de poste de commandement. **Probabilité : 0,064**
- **Field Manual** — Guide de terrain chaleureux, papier ivoire, annotations de marge et codes couleur d’atelier. **Probabilité : 0,023**

## Approche retenue : Forge Index

### Design movement

Influence du **design éditorial suisse** réinterprété comme un manuel d’armurerie fantastique : grilles asymétriques, hiérarchie typographique claire, légendes compactes et matière minérale discrète. Le site doit ressembler à un outil de draft prêt à consulter en file, pas à une page promotionnelle.

### Principes directeurs

1. La prochaine décision (runes et premier achat) doit être visible en quelques secondes.
2. Les repères statistiques restent modestes et honnêtes; un cas observé n’est jamais présenté comme un taux de victoire fiable.
3. Les icônes d’objets sont de vraies icônes du jeu et restent distinctes des ornements visuels du site.
4. L’interface reste légère, lisible et accessible sur petit écran.

### Philosophie couleur

Fond ivoire minéral et gris coquille pour une surface lumineuse; encre bleu ardoise pour l’autorité; cuivre chaud comme signature pour le choix conseillé; vert sauge uniquement pour la validation et les observations gagnantes. Aucun violet dégradé ni néon. Les surfaces texturées restent très subtiles afin de ne pas concurrencer les icônes de jeu.

### Paradigme de mise en page

Composition asymétrique en deux zones : bandeau de navigation étroit, panneau latéral de sélection/recherche du champion, puis grand panneau de recommandation. Sur la carte de droite, les runes et compétences précèdent un chemin horizontal d’achats numéroté, défilant par accrochage sur mobile. Un volet de preuves documente la source sans détourner l’attention de la recommandation.

### Éléments signature

- Un **sceau de matchup** circulaire avec le portrait de l’adversaire et le nom Galio AP au verso.
- Un **fil de forge** cuivre reliant les icônes d’objets dans leur ordre d’achat.
- Des **étiquettes de preuve** discrètes : « vu chez Aviz », « 1 partie vérifiée », « conseil matchup ».

### Philosophie d’interaction

La recherche accepte la saisie du nom en français ou anglais, offre une liste de champions filtrable au clavier et garde le dernier matchup choisi dans l’URL/hash local. Cliquer sur une icône affiche nom, rôle d’achat et identifiant de séquence (départ, cœur, situationnel). Pas de navigation ou de modal superflue : la recommandation se met à jour immédiatement.

### Animation

Transitions courtes de 160–220 ms en opacité et translation légère pour le résultat, le sélecteur et les info-bulles; micro-retour tactile sur les boutons. La ligne cuivre du chemin d’objets se révèle d’un seul mouvement sobre. Respect obligatoire de `prefers-reduced-motion`; aucune animation en boucle ni particule décorative.

### Système typographique

Titres en **Space Grotesk** avec poids 600–700; texte et données en **Source Sans 3**. Chiffres et timings en Source Sans 3 semi-bold avec tabular numerals. Le titre d’écran est bref, libellé de section en petites capitales espacées, corps suffisamment grand pour être consulté pendant une file.

### Essence de marque

**Positionnement :** aide-mémoire indépendant pour les joueurs Galio AP mid qui veulent transformer un matchup en plan d’action clair, sans maquiller les limites des données. Personnalité : **tactique, fiable, affûtée**.

### Voix de marque

Les titres vont droit au pick; les CTA sont des verbes précis; les microcopies distinguent données et conseil sans jargon inutile. Exemples : « Prépare ton matchup. » et « Build conseillé, preuve visible. » Aucun remplissage générique.

### Wordmark et logo

Wordmark **FORGE / GALIO** en capitales espacées, construit avec une barre d’index cuivre et une encoche angulaire; symbole séparé : une aile de pierre géométrique autour d’un noyau circulaire, sans texte, lisible en 32 px et utilisé en favicon.

### Couleur de marque

**Cuivre de forge — #B8623B**, réservé au conseil principal, aux connecteurs du chemin d’achat et aux états actifs, jamais utilisé en grand aplat derrière du petit texte.

## Rappels de fichiers

- `client/src/pages/Home.tsx` : mise en page éditoriale asymétrique; selector clavier; résultat centré sur la tâche, pas sur une hero marketing.
- `client/src/index.css` : ivoire minéral, encre ardoise, cuivre; typographies Space Grotesk + Source Sans 3; mouvements subtils et focus visibles.
- `client/src/data/matchups.ts` : aucune logique visuelle, données traçables et notes d’échantillon explicites.

## Style Decisions

- Garder le bandeau d’introduction compact : l’interface de décision doit dominer la page.
- Relier les icônes d’objets par un chemin cuivre continu qui matérialise l’ordre d’achat, au lieu de les traiter comme des cartes indépendantes.
- Faire du sceau de matchup un repère d’identité dans l’entête du résultat : portrait adverse, Galio AP et statut de preuve réunis.
- Renforcer les indices de manuel tactique (codes de marge, filets gravés, étiquettes de preuve) sans alourdir la palette ni inventer des statistiques.
- En mobile, réduire l’introduction au profit du sélecteur et des décisions essentielles, tout en gardant les plans de vague accessibles juste après le build.
- Afficher sous les runes la frontière entre pierre angulaire observée dans une partie et secondaires/éclats proposés.

// Données du portfolio. Pour ajouter une carte ou une appli : copie un bloc { ... }, change les textes, garde les virgules.
// Les images vont dans cartes/ (grande), vignettes/ (petite, .jpg) et images/apps/ (captures).

const COMPETENCES = [
  ["SIG", "QGIS, ArcGIS Pro, ArcGIS 10.3"],
  ["Télédétection", "Google Earth Engine, ERDAS Imagine, ENVI, Pix4D ; Sentinel-2, Sentinel-5P, Landsat, MODIS"],
  ["Bases de données", "PostgreSQL / PostGIS, SQL, Supabase, GeoPackage, Merise"],
  ["Programmation", "Python (GeoPandas, PyQGIS), R, JavaScript (Earth Engine)"],
  ["WebSIG", "HTML / CSS / JS, FastAPI, GeoServer, Mapbender, GitHub Pages"],
  ["Collecte terrain", "QField / QFieldCloud, KoboToolbox"]
];

// Cartes de localisation (onglet = nom court affiché sur le bouton)
const LOCALISATION = [
 {
  "theme": "Localisation",
  "titre": "Commune d'Abobo",
  "fichier": "L1_localisation_commune_abobo",
  "mission": "Carte de zone d'étude en entonnoir : Côte d'Ivoire, puis département d'Abidjan, puis la commune avec ses quartiers nommés, ses routes classées et la forêt du Banco.",
  "chiffres": [
   [
    "3",
    "niveaux, du pays à la commune"
   ],
   [
    "A4",
    "format portrait, prêt pour un mémoire"
   ],
   [
    "2026",
    "année de réalisation"
   ]
  ],
  "outils": [
   "OpenStreetMap",
   "ANStat 2021",
   "Quartiers (Aka et al., 2026)"
  ],
  "onglet": "Abobo"
 },
 {
  "theme": "Localisation",
  "titre": "Ville d'Adzopé",
  "fichier": "L2_localisation_ville_adzope",
  "mission": "Même méthode pour une ville de l'intérieur : département d'Adzopé, puis la ville découpée en quartiers, avec routes bitumées, îlots, bâti et plan d'eau.",
  "chiffres": [
   [
    "3",
    "niveaux, du pays à la ville"
   ],
   [
    "A4",
    "format portrait"
   ],
   [
    "2026",
    "année de réalisation"
   ]
  ],
  "outils": [
   "OpenStreetMap",
   "Limites de quartiers"
  ],
  "onglet": "Adzopé"
 },
 {
  "theme": "Localisation",
  "titre": "Forêt classée de Yapo-Abbé",
  "fichier": "L3_localisation_foret_classee_yapo_abbe",
  "mission": "Localiser une forêt classée pour une étude : département d'Agboville, puis la forêt avec villages, chefs-lieux, routes, voie ferrée et cours d'eau autour.",
  "chiffres": [
   [
    "3",
    "niveaux, du pays à la forêt"
   ],
   [
    "A4",
    "format portrait"
   ],
   [
    "2026",
    "année de réalisation"
   ]
  ],
  "outils": [
   "OpenStreetMap",
   "Limites administratives"
  ],
  "onglet": "Yapo-Abbé"
 },
 {
  "theme": "Localisation",
  "titre": "Le sous-bassin versant de la Davo",
  "fichier": "L5_sous_bassin_davo",
  "mission": "Localisation d'un sous-bassin en entonnoir : médaillons de la Côte d'Ivoire et des départements traversés, réseau de la Davo hiérarchisé depuis l'exutoire, part du bassin par région en diagramme.",
  "chiffres": [
   [
    "6 888 km²",
    "superficie du sous-bassin"
   ],
   [
    "6",
    "régions traversées"
   ],
   [
    "60,8 %",
    "dans la région du Gôh"
   ],
   [
    "1/1 650 000",
    "échelle"
   ]
  ],
  "outils": [
   "HydroSHEDS",
   "Bassin versant",
   "UTM 30N"
  ],
  "onglet": "Davo"
 },
 {
  "theme": "Localisation",
  "titre": "Ville d'Agboville",
  "fichier": "L6_localisation_ville_agboville",
  "mission": "Situer une ville en trois étapes : les départements de Côte d'Ivoire, le département d'Agboville, puis la ville avec ses quartiers nommés, ses routes bitumées ou non et le chemin de fer.",
  "chiffres": [
   [
    "3",
    "niveaux, du pays à la ville"
   ],
   [
    "A4",
    "format portrait"
   ],
   [
    "2024",
    "année de réalisation"
   ]
  ],
  "outils": [
   "CNTIG 2014",
   "Limites de quartiers"
  ],
  "onglet": "Agboville"
 },
 {
  "theme": "Localisation",
  "titre": "Ville de Dabou",
  "fichier": "L7_localisation_ville_dabou",
  "mission": "Situer la ville de Dabou : les départements de Côte d'Ivoire, le département et ses sous-préfectures, puis la ville avec ses quartiers nommés et ses routes bitumées ou non.",
  "chiffres": [
   [
    "3",
    "niveaux, du pays à la ville"
   ],
   [
    "A4",
    "format portrait"
   ]
  ],
  "outils": [
   "Limites de quartiers",
   "Réseau routier"
  ],
  "onglet": "Dabou"
 }
];

// Applis et sites (etat = petite étiquette verte ; image = capture dans images/apps/<image>.jpg ; lien = adresse de l'appli, facultatif)
const APPS = [
 {
  "titre": "Lampadaires en panne du campus UFHB",
  "image": "app_lampadaires",
  "texte": "Appli web ouverte à tous : on signale un lampadaire en panne avec une photo, l'administrateur valide, le point apparaît sur la carte, coloré selon son état. Export CSV pour l'admin.",
  "chiffres": [
   [
    "4",
    "états : éteint, clignote, allumé, réparé"
   ],
   [
    "En ligne",
    "testée de bout en bout"
   ]
  ],
  "outils": [
   "QGIS",
   "QField",
   "Supabase",
   "GitHub Pages"
  ],
  "etat": "En ligne",
  "lien": "https://monlouabah-blip.github.io/Lampadaire-UFHB/"
 },
 {
  "titre": "Suivi de la qualité de l'eau",
  "image": "app_suivi_eau",
  "texte": "Chaîne complète de collecte terrain : relevés dans QField, synchronisation vers une base Supabase, et une appli où le chef de projet contrôle les points avant que les collecteurs quittent le terrain. Démo avec données fictives.",
  "chiffres": [
   [
    "Démo",
    "en ligne"
   ]
  ],
  "outils": [
   "QGIS",
   "QFieldCloud",
   "Supabase",
   "GitHub Pages"
  ],
  "etat": "Démo"
 },
 {
  "titre": "Îlots de chaleur et priorité de reboisement",
  "image": "app_ilots_chaleur",
  "texte": "Appli qui repère les points chauds dans les villes et indique où planter des arbres en priorité.",
  "chiffres": [
   [
    "5",
    "villes étudiées"
   ],
   [
    "Nov. 2026",
    "version Earth Engine finie"
   ]
  ],
  "outils": [
   "Google Earth Engine",
   "Landsat",
   "Sentinel-2",
   "FastAPI"
  ],
  "etat": "Accès sur demande",
  "ecrire": "Îlots de chaleur : en savoir plus"
 },
 {
  "titre": "Atlas de la géomatique de la santé",
  "image": "app_atlas_sante",
  "texte": "Atlas interactif du paludisme par district sanitaire en Côte d'Ivoire, pour 2020 et 2024 : incidence, évolution des cas, nombre de cas et prévention chez la femme enceinte. Données et cartes téléchargeables.",
  "chiffres": [
   [
    "113",
    "districts sanitaires"
   ],
   [
    "4",
    "cartes à explorer"
   ]
  ],
  "outils": [
   "RASS 2024",
   "Limites ONUSIDA 2023",
   "HTML / CSS / JS"
  ],
  "etat": "En ligne",
  "lien": "https://monlouabah-blip.github.io/atlas-sante/"
 },
 {
  "titre": "AÉROSCOPE CI",
  "image": "app_aeroscope",
  "texte": "Observatoire des aérosols : suivre la poussière de l'harmattan au-dessus de la Côte d'Ivoire et expliquer ses effets. Appli Earth Engine publiée.",
  "chiffres": [
   [
    "Publiée",
    "appli Earth Engine"
   ]
  ],
  "outils": [
   "Google Earth Engine",
   "MODIS MAIAC",
   "Sentinel-5P"
  ],
  "etat": "Publiée",
  "lien": "https://premier-traitement-via-gee.projects.earthengine.app/view/aeroscopci"
 }
];

// Cartes thématiques
const THEMATIQUES = [
 {
  "theme": "Socio-économie",
  "titre": "La pauvreté, région par région",
  "fichier": "T1_pauvrete_regions_2021",
  "mission": "Montrer où vit la population pauvre en Côte d'Ivoire, à partir de l'enquête sur les conditions de vie des ménages (ANStat, 2021). Carte tirée de l'atlas ANStat.",
  "chiffres": [
   [
    "71,6 %",
    "Bounkani, région la plus touchée"
   ],
   [
    "5",
    "classes (quantiles)"
   ],
   [
    "10",
    "régions classées dans le diagramme"
   ],
   [
    "2021",
    "année des données"
   ]
  ],
  "outils": [
   "ANStat · EHCVM 2021",
   "Natural Earth",
   "Quantiles",
   "UTM 30N"
  ]
 },
 {
  "theme": "Éducation",
  "titre": "Les écoles primaires en 2024",
  "fichier": "T3_ecoles_primaires_regions_2024",
  "mission": "Compter les écoles primaires de chaque région, en cercles proportionnels, avec les 10 régions les plus équipées.",
  "chiffres": [
   [
    "2 651",
    "écoles dans le district d'Abidjan"
   ],
   [
    "1 289",
    "Haut-Sassandra, 2ᵉ région"
   ]
  ],
  "outils": [
   "Géoportail ANStat",
   "Cercles proportionnels",
   "Natural Earth"
  ]
 },
 {
  "theme": "Géologie",
  "titre": "Linéaments extraits du relief",
  "fichier": "T5_lineaments_zone_test",
  "mission": "Automatiser le tracé des linéaments avant la prospection minière : ombrages sous 5 angles, contours (Canny), vectorisation (Hough). Résultat pas encore validé sur le terrain.",
  "chiffres": [
   [
    "201",
    "linéaments retenus"
   ],
   [
    "≥ 500 m",
    "longueur minimale"
   ],
   [
    "65",
    "orientés N–S à NNE"
   ],
   [
    "5",
    "angles d'ombrage"
   ]
  ],
  "outils": [
   "Copernicus DEM GLO-30",
   "OpenStreetMap",
   "Python"
  ]
 },
 {
  "theme": "Télédétection",
  "titre": "Occupation du sol du département de Dabou",
  "fichier": "T6_occupation_sol_dabou",
  "mission": "Classification d'une image Landsat 8 (2020) en 4 classes : eau, végétation, sol nu et zone bâtie.",
  "chiffres": [
   [
    "4",
    "classes d'occupation du sol"
   ],
   [
    "2020",
    "date de l'image"
   ]
  ],
  "outils": [
   "Landsat 8",
   "Classification"
  ]
 },
 {
  "theme": "Agro-industrie",
  "titre": "Accessibilité des parcelles aux centres de collecte",
  "fichier": "T8_sucreivoire_accessibilite_collecte",
  "mission": "Projet Sucreivoire SA, sous-préfecture de Badikaha, juin 2026. Croiser la distance aux 5 centres de collecte (zone tampon de 2 km) et la présence d'une route, puis comparer la capacité des centres au volume récolté.",
  "chiffres": [
   [
    "42,9 %",
    "parcelles totalement enclavées"
   ],
   [
    "53,4 %",
    "proches mais sans route"
   ],
   [
    "122,5 t/jour",
    "manquent aux centres pour suivre la récolte"
   ]
  ],
  "outils": [
   "ArcGIS Pro",
   "Zones tampons",
   "WGS84 UTM 30N"
  ]
 },
 {
  "theme": "Agro-industrie",
  "titre": "Zones favorables à l'extension de la canne à sucre",
  "fichier": "T9_sucreivoire_zones_extension_canne",
  "mission": "Projet Sucreivoire SA, sous-préfecture de Badikaha, juin 2026. Sur 576 zones potentielles, écarter une bande de 250 m autour des cours d'eau, puis les zones de moins de 3 ha. Les zones retenues sont surtout au sud, près de Sékékro, Tanokro, Gbékro et Adjoukro.",
  "chiffres": [
   [
    "175",
    "zones favorables retenues"
   ],
   [
    "1 157,65 ha",
    "50,9 % de la surface de départ"
   ],
   [
    "250 m · 3 ha",
    "bande autour des cours d'eau, surface minimale"
   ]
  ],
  "outils": [
   "ArcGIS Pro",
   "Zones tampons",
   "Requêtes spatiales"
  ]
 },
 {
  "theme": "Relief",
  "titre": "Hypsométrie du bassin versant de Sakassou",
  "fichier": "T10_hypsometrie_sakassou",
  "mission": "Classer les altitudes du bassin versant à partir d'un modèle de terrain, avec le réseau hydrographique et l'exutoire.",
  "chiffres": [
   [
    "174 – 420 m",
    "altitudes du bassin"
   ],
   [
    "4",
    "classes d'altitude"
   ],
   [
    "5",
    "ordres de cours d'eau"
   ]
  ],
  "outils": [
   "SRTM",
   "Bassin versant"
  ]
 },
 {
  "theme": "Hydrologie",
  "titre": "Réseau hydrographique du bassin de Sakassou",
  "fichier": "T11_hydrographie_sakassou",
  "mission": "Extraire les cours d'eau du relief, les classer par ordre et délimiter le bassin versant jusqu'à son exutoire.",
  "chiffres": [
   [
    "5",
    "ordres de cours d'eau"
   ],
   [
    "2024",
    "année de réalisation"
   ]
  ],
  "outils": [
   "SRTM",
   "Ordre des cours d'eau",
   "Bassin versant"
  ]
 },
 {
  "theme": "Relief",
  "titre": "Pentes du département de Botro",
  "fichier": "T12_pente_botro",
  "mission": "Calculer la pente à partir d'un modèle de terrain et la ranger en 4 classes, du plat au plus raide.",
  "chiffres": [
   [
    "0 – 47 %",
    "pentes du département"
   ],
   [
    "4",
    "classes de pente"
   ],
   [
    "2024",
    "année de réalisation"
   ]
  ],
  "outils": [
   "SRTM",
   "Calcul de pente"
  ]
 },
 {
  "theme": "Hydrologie",
  "titre": "Densité de drainage du département de Botro",
  "fichier": "T13_densite_drainage_botro",
  "mission": "Mesurer la longueur de cours d'eau par kilomètre carré, pour voir où l'eau se concentre.",
  "chiffres": [
   [
    "538 m/km²",
    "densité la plus forte"
   ],
   [
    "4",
    "classes de densité"
   ],
   [
    "2024",
    "année de réalisation"
   ]
  ],
  "outils": [
   "SRTM",
   "Densité de lignes"
  ]
 },
 {
  "theme": "Relief",
  "titre": "Courbes de niveau du nord de Bouaké",
  "fichier": "T14_courbes_niveau_bouake",
  "mission": "Représenter le relief par des courbes de niveau, avec les courbes maîtresses plus épaisses et leur altitude écrite.",
  "chiffres": [
   [
    "10 m",
    "entre deux courbes"
   ],
   [
    "50 m",
    "entre deux courbes maîtresses"
   ]
  ],
  "outils": [
   "Courbes de niveau",
   "Relief"
  ]
 },
 {
  "theme": "Atlas régional",
  "titre": "La région de la Bagoué",
  "fichier": "T15_region_bagoue",
  "mission": "Rassembler sur une seule carte les villages, les centres de santé, les routes, les cours d'eau et les limites de la région. Travail de groupe (Groupe 3).",
  "chiffres": [
   [
    "3",
    "départements : Boundiali, Kouto, Tengréla"
   ],
   [
    "14",
    "sous-préfectures"
   ],
   [
    "2026",
    "année de réalisation"
   ]
  ],
  "outils": [
   "Travail de groupe",
   "Atlas de la Bagoué"
  ]
 },
 {
  "theme": "Population",
  "titre": "Densité de population de la Bagoué",
  "fichier": "T16_densite_population_bagoue",
  "mission": "Comparer le peuplement des sous-préfectures en 5 classes, du clair au foncé. Travail de groupe (Groupe 3).",
  "chiffres": [
   [
    "15 – 70",
    "habitants par km²"
   ],
   [
    "14",
    "sous-préfectures comparées"
   ]
  ],
  "outils": [
   "Travail de groupe",
   "Carte choroplèthe"
  ]
 },
 {
  "theme": "Santé",
  "titre": "Équipements sanitaires du département de Boundiali",
  "fichier": "T17_sante_boundiali",
  "mission": "Situer chaque équipement de santé selon son type, avec les villages et les routes qui y mènent. Travail de groupe (Groupe 3).",
  "chiffres": [
   [
    "6",
    "types d'équipements en légende"
   ],
   [
    "5",
    "sous-préfectures"
   ],
   [
    "2026",
    "année de réalisation"
   ]
  ],
  "outils": [
   "Travail de groupe",
   "Atlas de la Bagoué"
  ]
 }
];

// E-books : titres, niveaux et prix repris du README de la collection GEOTIK (Drive, oct. 2026)
const EBOOKS = [
 ["Les fondamentaux de la géomatique", "Débutant", "5 000"],
 ["Systèmes de coordonnées et projections", "Débutant à intermédiaire", "6 000"],
 ["QGIS de A à Z", "Débutant", "7 500"],
 ["Sémiologie graphique et mise en page cartographique", "Tous niveaux", "6 500"],
 ["Télédétection et images satellites", "Intermédiaire", "9 000"],
 ["Google Earth Engine pour l'analyse environnementale", "Intermédiaire", "12 000"],
 ["Python pour la géomatique", "Intermédiaire", "14 000"],
 ["GNSS et collecte de données terrain", "Débutant à intermédiaire", "7 000"],
 ["Bases de données spatiales avec PostGIS", "Intermédiaire à avancé", "15 000"],
 ["Analyse spatiale et modélisation", "Intermédiaire à avancé", "10 000"]
];

// Les 5 notebooks Python : [titre, niveau, prix, pages d'aperçu]
const NOTEBOOKS = [
 ["Le pixel qui parle : trouver l'eau", "Débutant", "5 000", 4],
 ["La machine sans professeur", "Débutant +", "7 000", 3],
 ["Le modèle qui trichait", "Intermédiaire", "10 000", 2],
 ["Dix ans de ville, de 2015 à 2026", "Avancé", "13 000", 2],
 ["Le réseau de neurones au tribunal", "Expert", "15 000", 2]
];

// Fin de chaque aperçu, dans l'ordre 10 livres puis 5 notebooks : [question, accroche, ce qui attend le lecteur]
// Les questions viennent des livres eux-mêmes ; on ne donne jamais la réponse ici.
const FINS = [
 ["« J'ai installé QGIS, maintenant j'ai un SIG. » Vrai ou faux ?", "Beaucoup de débutants se trompent ici. La réponse ouvre le chapitre 2, juste derrière ce flou.",
  ["Pourquoi un fichier routes.shp envoyé seul est inutilisable", "Comment un point mesuré au centimètre peut être faux", "La mission : répondre à une mairie avec une feuille et un stylo"]],
 ["Un degré de longitude, combien de kilomètres à Abidjan ? Et à Paris ?", "Ce n'est pas le même chiffre. Tant que tu ne sais pas pourquoi, tes surfaces peuvent être fausses.",
  ["De combien ton point se déplace si tu te trompes de fuseau", "Le piège de « Définir la projection » dans QGIS", "La mission : quatre points perdus à Yamoussoukro, à toi de les retrouver"]],
 ["60 points d'eau sont chargés, la case est cochée, et la carte est vide. Où sont-ils ?", "Tout le monde vit ça un jour sur QGIS. Au chapitre 2, tu comprends en une image.",
  ["Pourquoi « 01 » et « 1 » font échouer une jointure", "De la grille toute unie à la vraie carte, clic par clic", "La mission : trouver les 19 carreaux très bâtis sans point d'eau qui marche"]],
 ["Le département 18 vaut-il dix-huit fois le département 01 ?", "Bien sûr que non. Pourtant, des cartes le font croire tous les jours. Le chapitre 2 t'apprend à ne plus tomber dedans.",
  ["Deux cartes, les mêmes chiffres, deux histoires opposées", "Le bon rayon pour un cercle quatre fois plus grand", "La mission : 55 carreaux ont « perdu » des maisons. La ville rétrécit-elle ?"]],
 ["Avec des pixels de 10 m, tu verras une voiture ? Une maison ? Une route ?", "Une des trois réponses surprend. Elle décide de ce que tu peux promettre à un client.",
  ["Quelle image choisir pour trouver l'eau, et laquelle pour les quartiers", "Comment classer une image, puis vérifier qu'elle ne ment pas", "La mission : de combien Yamoussoukro a-t-elle vraiment grandi ?"]],
 ["ee.Number(3) + 2 : tu réponds cinq ?", "Earth Engine, lui, ne répond pas cinq. Comprends pourquoi et tu éviteras une erreur classique des débuts.",
  ["Effacer les nuages avec une simple médiane", "L'oubli d'un seul mot qui change tes statistiques : scale", "La mission : une ville qui grandit peut-elle verdir ?"]],
 ["0.1 + 0.2 == 0.3. Que répond Python ?", "Pas ce que tu crois. Et cette petite surprise peut fausser une comparaison dans tes données.",
  ["Le piège de Point(6.81, -5.30), qui envoie Yamoussoukro ailleurs", "Lire une image satellite sans bloquer ton ordinateur", "La mission : un script qui refait la carte tout seul, chaque semaine"]],
 ["60 mesures au même endroit, puis la moyenne : problème réglé ?", "C'est tentant. Le chapitre 2 te montre ce que la moyenne corrige, et ce qu'elle cache.",
  ["Combien de façons d'écrire « forage » tu vas recevoir, et comment l'empêcher", "Trois jours sans réseau sans perdre une seule donnée", "La mission : huit erreurs cachées dans un relevé, vingt minutes pour les trouver"]],
 ["PostGIS est installé, ta base est créée. Peut-elle déjà stocker une carte ?", "Il manque une seule ligne. Sans elle, un message d'erreur t'attend. Elle est au chapitre 2.",
  ["Pourquoi PostGIS te laisse te tromper de SRID sans rien dire", "Un forage posé sur la limite : compté dans combien de communes ?", "La mission : trois questions du directeur, une heure avant la réunion"]],
 ["Le centre de santé est à 400 m, derrière un lac sans pont. Es-tu dans sa zone de 500 m ?", "La carte dit une chose, tes pieds en disent une autre. Le chapitre 2 t'apprend à choisir.",
  ["Pourquoi ta rivière calculée s'arrête au milieu d'un champ", "La belle carte de pluie dont il faut se méfier", "La mission : un seul forage à placer dans toute la ville"]],
 ["119 hectares d'eau. Tu signes ?", "La formule est dans tous les manuels. Tu poses ce chiffre sur un lac que tu connais... et la cellule suivante fait mal.",
  ["Le lac entier que la formule célèbre a perdu", "Une machine à 99 % de bonnes réponses qui se trompe quand même", "La carte finale de l'eau, que tu peux défendre devant une mairie"]],
 ["Six tas, six courbes. Tu saurais donner un nom à chacun ?", "L'un d'eux est absurde : il mélange deux choses qui n'ont rien à voir. La machine ne te le dira pas.",
  ["Les empreintes des 6 tas, pour jouer au détective", "Le contrôle qui démasque le tas absurde", "Quand utiliser cette méthode, et quand la refuser"]],
 ["91 % de réussite. Où est la triche ?", "Le client veut signer. Toi, tu vas changer une seule règle de l'examen et regarder le score bouger.",
  ["Le vrai score, sur des zones jamais vues", "Comment réparer le modèle au lieu de se plaindre", "La carte du doute : les endroits où il ne faut pas le croire"]],
 ["+57 % en dix ans. Et si c'était faux ?", "Le test de l'absurde attend ce chiffre juste derrière ce flou. Après lui, tu ne regarderas plus une carte de changement pareil.",
  ["La technique des manuels qui aggrave tout", "100 points tirés au hasard pour juger ta propre carte", "Le chiffre corrigé, avec sa marge, à dire devant la salle"]],
 ["Forêt ou réseau de neurones : sur qui tu paries ?", "Cinq examens, les mêmes zones cachées aux deux. Note ton pari avant de tourner la page.",
  ["Le verdict, examen par examen, et le temps de calcul de chacun", "Le code complet du réseau, à relancer sur ta propre ville", "La carte des endroits où les deux se contredisent"]]
];

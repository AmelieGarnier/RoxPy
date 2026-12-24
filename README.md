# 🦊 RoxPy — Apprends Python en t'amusant

**RoxPy** est un jeu d'aventure gratuit pour apprendre **Python** directement dans ton navigateur, sans rien installer.

Tu incarnes un renardeau curieux qui part explorer un monde magique. À chaque zone terminée, tu gagnes des badges, de l'expérience… et ton renard grandit : **Renardeau → Renard → Renard argenté** ✨


## 🎬 Bande-annonce


https://github.com/user-attachments/assets/29a93aeb-def1-4973-837c-35c0e8b054c1


## ▶️ Jouer maintenant

👉 **[Lancer RoxPy](https://ameliegarnier.github.io/RoxPy/RoxPy.dc.html)**

## 🎮 Comment jouer

1. Ouvre le jeu dans ton navigateur.
2. Au premier lancement, choisis ton point de départ :
   - **🌱 Je débute** — tu commences à la zone 1 ;
   - **🎓 J'ai des bases** — un petit test de 12 questions estime ton niveau et débloque directement les bonnes zones.
3. Clique sur **Continuer** (ou sur un numéro de la carte) et suis les étapes : **leçon → exercices de code → boss → quiz**. Tout réussir donne le badge de la zone.
4. **Accès libre** : tu peux ouvrir n’importe quelle zone, même sans avoir terminé les précédentes — un message t’avertit simplement que les leçons d’avant t’aideraient.
5. **Coffres** : tous les badges d'une région ouvrent son coffre, à récupérer dans le **🎒 Sac**.

Le code Python s'exécute **réellement** dans le navigateur : tu écris, tu testes, tu vois le résultat.

## 🗺️ Le monde

**35 zones** réparties en 5 régions, du tout premier `print()` jusqu'au Grand Examen final :

- ✨ **Forêt enchantée** (1-7) — variables, chaînes, `input()` & f-strings, booléens, conditions
- 🏔️ **Montagne enneigée** (8-15) — listes, slicing, boucles, `enumerate` & `zip`, tuples
- 🌙 **Temple lunaire** (16-22) — dictionnaires, compréhensions, fonctions, portée, lambda, modules, erreurs
- 🏘️ **Village forestier** (23-28) — programmation orientée objet, fichiers, JSON, dates
- 🔮 **Sanctuaire RoxPy** (29-35) — regex, algorithmes, récursivité, générateurs, projet final

Trois façons d'explorer :
- 🗺️ **L'accueil du jeu** — la mini carte : clique sur un numéro pour ouvrir sa zone
- 🌍 **La carte du monde** — vue d'ensemble des 35 zones, et une vue rapprochée par région
- 🌄 **Le monde vivant** — balade panoramique dans les décors, région par région

## ⌨️ Dans l'éditeur de code

| Touche | Effet |
|---|---|
| `Ctrl` + `Entrée` | Exécuter |
| `Ctrl` + `Maj` + `Entrée` | Valider |
| `Tab` / `Maj` + `Tab` | Compléter un mot, décaler le code / revenir en arrière |
| `Ctrl` + `Z` | Annuler |

(`Cmd` à la place de `Ctrl` sur Mac.) Les erreurs Python sont expliquées en français, et une boucle infinie est arrêtée au bout de quelques secondes au lieu de bloquer la page.

## 💾 Ta progression

Ta progression (badges, zones débloquées, évolution du renard) est **sauvegardée automatiquement** dans ton navigateur. Tu peux fermer l'onglet ou éteindre l'ordinateur : tout est là au retour.

🎬 Chaque cinématique se lance une seule fois pendant l'aventure ; tu peux ensuite la revoir quand tu veux dans le **🎒 Sac**.

⚠️ La sauvegarde est liée à ton navigateur et ton appareil. Elle est effacée si tu supprimes les données de navigation.

## 🛡️ Anti-triche & sécurité

- **Sauvegarde signée** : la progression stockée dans le navigateur est accompagnée d'une signature d'intégrité. Toute modification manuelle (via la console ou les outils de développement) invalide la sauvegarde, qui repart de zéro.
- **Console verrouillée en production** : les points d'entrée du moteur d'édition sont désactivés quand le jeu tourne en ligne, et un avertissement anti self-XSS s'affiche dans la console.
- **Aucune donnée exécutée** : ce que tape un joueur (nom du renard, code Python des exercices) n'est jamais interprété comme du code de la page — pas de vecteur XSS entre joueurs.
- RoxPy est un jeu 100 % local, sans compte ni classement en ligne : tricher n'affecte que soi.

## 🔄 Recommencer à zéro

Tu peux réinitialiser ta progression **à tout moment** :

1. Ouvre le **🎒 Sac** (bouton en haut de l'écran de jeu).
2. Clique sur **« Recommencer à zéro »**.
3. Confirme : badges, niveaux et évolution sont effacés, et tu repars de la zone 1.

## 🚀 Jouer en local

Télécharge le projet (bouton **Code → Download ZIP**), décompresse-le et ouvre `index.html` dans ton navigateur. C'est tout ! (Une connexion internet reste nécessaire : Python est téléchargé au lancement.)

## 📚 Les 35 zones en détail

### ✨ Forêt enchantée — Les bases (zones 1-7)
| # | Zone | Thème |
|---|------|-------|
| 1 | 🌱 Premiers pas | `print()`, chaînes, commentaires |
| 2 | 📦 Variables | affectation, noms de variables, échange |
| 3 | 🔢 Nombres & opérateurs | `+ - * / // % **`, `round()`, `abs()` |
| 4 | 🔤 Chaînes de caractères | concaténation, `len()`, `.upper()`/`.lower()` |
| 5 | ⌨️ input() & f-strings | saisie clavier, conversion, formatage `{x:.2f}` |
| 6 | ⚖️ Booléens & comparaisons | `True/False`, `== != < >`, `and/or/not` |
| 7 | 🔀 Conditions | `if / elif / else`, indentation |

### 🏔️ Montagne enneigée — Défis & logique (zones 8-15)
| # | Zone | Thème |
|---|------|-------|
| 8 | 📋 Listes | créer, indexer, `.append()`, `len()` |
| 9 | 🔪 Slicing & indices | `liste[a:b]`, bornes, pas négatif |
| 10 | 🔁 Boucle for | `range()`, parcours de séquence |
| 11 | 🤝 enumerate & zip | index+valeur, parcours parallèle |
| 12 | ⏳ Boucle while | répéter tant que, éviter la boucle infinie |
| 13 | 🎯 Tuples & sets | tuples non modifiables, déballage, ensembles |
| 14 | 📖 Dictionnaires | clés/valeurs, ajout, parcours |
| 15 | ✨ Compréhensions | `[expr for x in seq if ...]` |

### 🌙 Temple lunaire — Réflexion & mémoire (zones 16-22)
| # | Zone | Thème |
|---|------|-------|
| 16 | 🧩 Fonctions | `def`, paramètres, `return` |
| 17 | 🔭 Portée des variables | local vs global |
| 18 | 🎒 Arguments avancés | valeurs par défaut, arguments nommés |
| 19 | ⚡ Lambda, map & filter | mini-fonctions, transformer/filtrer |
| 20 | 📚 Modules & imports | `import`, `from ... import` |
| 21 | 🛡️ Gestion des erreurs | `try / except`, exceptions |
| 22 | 🪄 Chaînes avancées | `.split()`, `.join()`, `.replace()`, `.strip()` |

### 🏘️ Village forestier — Créativité & expression (zones 23-28)
| # | Zone | Thème |
|---|------|-------|
| 23 | 🏗️ POO : classes | `class`, `__init__`, `self`, méthodes |
| 24 | 🧬 POO : héritage | classe parente/enfant, surcharge |
| 25 | 📄 Fichiers | `open()`, `with`, lire/écrire |
| 26 | 🗂️ JSON | `json.dumps()`, `json.loads()` |
| 27 | 🕐 Dates & heures | module `datetime` |
| 28 | 🎲 Math & random | modules `math` et `random` |

### 🔮 Sanctuaire RoxPy — Maîtrise ultime (zones 29-35)
| # | Zone | Thème |
|---|------|-------|
| 29 | 🔍 Expressions régulières | module `re`, `findall` |
| 30 | 📊 Manipulation de données | filtrer, trier, agréger |
| 31 | 🧠 Algorithmes classiques | recherche linéaire/binaire, tri |
| 32 | 🪞 Récursivité | cas de base + appel récursif |
| 33 | 🌀 Générateurs | `yield`, valeurs à la demande |
| 34 | 🎮 Projet : le pendu | assembler un vrai mini-jeu |
| 35 | 👑 Le Grand Examen | boss final : tout combiné |


## 🙏 Crédits

- **Histoire, niveaux & pédagogie** : Amélie
- **Illustrations & cinématiques** : ChatGPT2 - Higgsfield & Google Flow
- **Progression des 35 zones** : inspirée du parcours **[30 Days Of Python](https://github.com/Asabeneh/30-Days-Of-Python)** d'Asabeneh, réadapté en aventure ludique.
- **Vibe codé avec Claude Code & Design**

## 📄 Licence

© 2026 Amélie Garnier

- **Le code** est sous licence **MIT** : tu peux le réutiliser et le modifier, en gardant la mention de l'autrice.
- **L'univers du jeu** (illustrations, vidéos, histoire, leçons, exercices et nom RoxPy) : **tous droits réservés**. Tu peux y jouer, l'utiliser en classe et partager son lien, mais pas le republier sans accord.

Détails dans le fichier [LICENSE](LICENSE).

---

Fait avec 🧡 pour tous les renardeaux qui veulent apprendre Python.

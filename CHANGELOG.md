# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [0.2.2] - 2027-01-01

### Corrigé

- Page d'accueil : la coquille (menu, en-tête, pied de page) n'est plus dupliquée ; seule celle de l'application reste.

## [0.2.1] - 2027-01-01

### Corrigé

- Page /monitoring : le shell charge ses fichiers depuis la racine (`<base href="/">`), sinon ils étaient demandés sous /monitoring/.
- Le shell sert la page /monitoring avec ou sans barre finale (règles de la passerelle).

## [0.2.0] - 2027-01-01

### Ajouté

- Menu latéral (Accueil, Monitoring) sur la coquille commune, avec le design system.
- Route `/monitoring` : la page du dashboard est chargée à l'exécution depuis le front monitoring (Native Federation). Si le front est indisponible, un message s'affiche et le reste du shell continue de fonctionner.
- Thème sombre bleu, fourni par la lib (`lib-design-system` 0.2.1).

## [0.1.1] - 2027-01-01

### Corrigé

- Page blanche en production : le manifest de Native Federation (assets/) n'était pas copié dans le build, et l'import de @angular/core était tiré dans le bundle principal avant initFederation.

## [0.1.0] - 2027-01-01

### Ajouté

- Shell initialisé depuis le squelette tpl-front, avec Native Federation en mode hôte dynamique (ADR 0013).
- Lecture du registre des micro-frontends au démarrage, avec repli sur la dernière liste connue (ADR 0019).
- Page d'accueil qui liste les fronts inscrits et indique leur origine.
- Déploiement sur bonsai : image nginx servant le build, derrière la passerelle à la racine.

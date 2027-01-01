# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [0.1.1] - 2027-01-01

### Corrigé

- Page blanche en production : le manifest de Native Federation (assets/) n'était pas copié dans le build, et l'import de @angular/core était tiré dans le bundle principal avant initFederation.

## [0.1.0] - 2027-01-01

### Ajouté

- Shell initialisé depuis le squelette tpl-front, avec Native Federation en mode hôte dynamique (ADR 0013).
- Lecture du registre des micro-frontends au démarrage, avec repli sur la dernière liste connue (ADR 0019).
- Page d'accueil qui liste les fronts inscrits et indique leur origine.
- Déploiement sur bonsai : image nginx servant le build, derrière la passerelle à la racine.

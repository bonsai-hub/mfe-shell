# mfe-shell

Shell de l'écosystème bonsai : page d'entrée, qui lit le registre des micro-frontends et charge les fronts inscrits.

Décisions : [ADR 0013](https://github.com/bonsai-hub/docs/blob/main/decisions/0013-micro-frontends-native-federation.md) (Native Federation) et [ADR 0019](https://github.com/bonsai-hub/docs/blob/main/decisions/0019-decouverte-des-fronts-par-registre.md) (découverte par registre).

## Fonctionnement au démarrage

1. Le shell lit `GET /registre/fronts` (via la passerelle, qui réécrit `/registre/` en `/api/`). Le registre renvoie la liste des fronts : `nom`, `version`, `entree`.
2. Si le registre ne répond pas, le shell reprend la dernière liste connue (stockée dans le navigateur). Si aucune liste n'existe, il démarre sans fronts.
3. Native Federation est initialisé avec ces fronts (`nom` → `entree`), puis l'application démarre.

Si Native Federation échoue, le shell démarre quand même : l'erreur est écrite dans la console.

## Développement

```bash
npm install
npm start      # ng serve : le registre n'étant pas exposé en local, la liste sera vide
npm run build  # build de production avec Native Federation (dist/browser/remoteEntry.json)
npm test       # tests unitaires (Vitest)
npm run lint
npm run format:check
npm run deps:check
```

## Contenu

- `src/main.ts` : démarrage (registre, puis Native Federation, puis application).
- `src/bootstrap.ts` : démarrage d'Angular, avec la liste des fronts injectée.
- `src/app/core/registry/` : lecture du registre, validation des entrées, repli sur le cache.
- `src/app/features/home/` : page d'accueil, qui affiche les fronts inscrits et leur origine.
- `federation.config.mjs` : configuration Native Federation du shell.

## Points ouverts

- Authentification : le shell doit transmettre l'utilisateur aux fronts. Il n'y a pas encore d'authentification (Authentik à installer, ADR 0010).
- Versions Angular partagées entre le shell et les fronts : à trancher avant le premier front réel.
- Chargement effectif d'un front : la page ne charge pas encore de front (`loadRemoteModule`), ce sera fait avec le premier front de test.

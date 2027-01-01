import { initFederation } from '@angular-architects/native-federation';
import { chargerRegistre, versRemotes } from './app/core/registry/front-registry';

/**
 * Démarrage du shell : 1) lecture du registre des fronts (ADR 0019),
 * 2) initialisation de Native Federation avec ces fronts (ADR 0013),
 * 3) démarrage de l'application. Si Native Federation échoue, le shell démarre
 * quand même, sans fronts chargés.
 */
chargerRegistre()
  .then(async (registre) => {
    try {
      await initFederation(versRemotes(registre.fronts), {
        hostRemoteEntry: { url: './remoteEntry.json' },
      });
    } catch (err) {
      console.error(err);
    }
    return registre;
  })
  .then((registre) => import('./bootstrap').then((m) => m.demarrer(registre)))
  .catch((err) => console.error(err));

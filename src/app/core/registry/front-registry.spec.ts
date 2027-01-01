import { describe, expect, it } from 'vitest';
import {
  CLE_CACHE_REGISTRE,
  chargerRegistre,
  lireFronts,
  versRemotes,
  type FrontEntry,
} from './front-registry';

const unFront: FrontEntry = {
  nom: 'monitoring',
  version: '0.1.0',
  entree: 'https://exemple.test/monitoring/remoteEntry.json',
};

function stockageMemoire(initial: Record<string, string> = {}) {
  const valeurs = new Map(Object.entries(initial));
  return {
    getItem: (cle: string) => valeurs.get(cle) ?? null,
    setItem: (cle: string, valeur: string) => void valeurs.set(cle, valeur),
  };
}

function reponseJson(corps: unknown, status = 200): typeof fetch {
  return (async () =>
    new Response(JSON.stringify(corps), {
      status,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;
}

describe('lireFronts', () => {
  it('écarte les entrées mal formées sans faire échouer les autres', () => {
    const fronts = lireFronts([unFront, { nom: 'sans-version' }, null, 'texte']);

    expect(fronts).toEqual([unFront]);
  });

  it('refuse une réponse qui n’est pas un tableau', () => {
    expect(() => lireFronts({ fronts: [] })).toThrow();
  });
});

describe('chargerRegistre', () => {
  it('lit le registre et met la liste en cache', async () => {
    const stockage = stockageMemoire();

    const resultat = await chargerRegistre({
      fetchFn: reponseJson([unFront]),
      stockage,
    });

    expect(resultat).toEqual({ fronts: [unFront], source: 'registre' });
    expect(stockage.getItem(CLE_CACHE_REGISTRE)).toBe(JSON.stringify([unFront]));
  });

  it('reprend la dernière liste connue si le registre répond en erreur', async () => {
    const stockage = stockageMemoire({ [CLE_CACHE_REGISTRE]: JSON.stringify([unFront]) });

    const resultat = await chargerRegistre({
      fetchFn: reponseJson({ erreur: 'panne' }, 503),
      stockage,
    });

    expect(resultat).toEqual({ fronts: [unFront], source: 'cache' });
  });

  it('reprend le cache si le réseau est coupé', async () => {
    const stockage = stockageMemoire({ [CLE_CACHE_REGISTRE]: JSON.stringify([unFront]) });
    const fetchHorsLigne = (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch;

    const resultat = await chargerRegistre({ fetchFn: fetchHorsLigne, stockage });

    expect(resultat.source).toBe('cache');
    expect(resultat.fronts).toEqual([unFront]);
  });

  it('indique qu’aucune liste n’existe quand ni le registre ni le cache ne répondent', async () => {
    const fetchHorsLigne = (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch;

    const resultat = await chargerRegistre({
      fetchFn: fetchHorsLigne,
      stockage: stockageMemoire(),
    });

    expect(resultat).toEqual({ fronts: [], source: 'aucune' });
  });
});

describe('versRemotes', () => {
  it('associe chaque nom de front à son adresse d’entrée', () => {
    expect(versRemotes([unFront])).toEqual({ monitoring: unFront.entree });
  });
});

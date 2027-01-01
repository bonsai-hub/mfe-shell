import { InjectionToken } from '@angular/core';

/**
 * Registre des micro-frontends (ADR 0019) : le shell lit la liste au démarrage,
 * puis charge chaque front à son adresse d'entrée (ADR 0013).
 */

/** Un front inscrit, tel que renvoyé par `GET /registre/api/fronts`. */
export interface FrontEntry {
  readonly nom: string;
  readonly version: string;
  readonly entree: string;
}

/** D'où viennent les fronts affichés. */
export type SourceRegistre = 'registre' | 'cache' | 'aucune';

export interface RegistreFronts {
  readonly fronts: readonly FrontEntry[];
  readonly source: SourceRegistre;
}

/** Fronts injectés au démarrage, lisibles par les composants. */
export const REGISTRE_FRONTS = new InjectionToken<RegistreFronts>('REGISTRE_FRONTS');

/** Via la passerelle, `/registre/` est réécrit en `/api/` : `/registre/fronts` atteint `GET /api/fronts`. */
export const URL_REGISTRE = '/registre/fronts';
export const CLE_CACHE_REGISTRE = 'bs-registre-fronts';

export interface OptionsRegistre {
  readonly url?: string;
  readonly fetchFn?: typeof fetch;
  readonly stockage?: Pick<Storage, 'getItem' | 'setItem'>;
}

/**
 * Valide la réponse du registre. Les entrées mal formées sont écartées,
 * sans faire échouer les autres.
 */
export function lireFronts(corps: unknown): FrontEntry[] {
  if (!Array.isArray(corps)) {
    throw new Error('Réponse du registre inattendue : tableau attendu.');
  }
  return corps.filter(estUnFront);
}

function estUnFront(valeur: unknown): valeur is FrontEntry {
  if (typeof valeur !== 'object' || valeur === null) {
    return false;
  }
  const { nom, version, entree } = valeur as Record<string, unknown>;
  return typeof nom === 'string' && typeof version === 'string' && typeof entree === 'string';
}

/**
 * Lit le registre. En cas d'échec, reprend la dernière liste connue (cache local),
 * pour que le shell reste utilisable si le registre tombe (ADR 0019).
 */
export async function chargerRegistre(options: OptionsRegistre = {}): Promise<RegistreFronts> {
  const url = options.url ?? URL_REGISTRE;
  const fetchFn = options.fetchFn ?? fetch;
  const stockage = options.stockage ?? localStorage;

  try {
    const reponse = await fetchFn(url, { headers: { Accept: 'application/json' } });
    if (!reponse.ok) {
      throw new Error(`Registre indisponible : HTTP ${reponse.status}.`);
    }
    const fronts = lireFronts(await reponse.json());
    stockage.setItem(CLE_CACHE_REGISTRE, JSON.stringify(fronts));
    return { fronts, source: 'registre' };
  } catch {
    return lireCache(stockage);
  }
}

function lireCache(stockage: Pick<Storage, 'getItem'>): RegistreFronts {
  const brut = stockage.getItem(CLE_CACHE_REGISTRE);
  if (brut === null) {
    return { fronts: [], source: 'aucune' };
  }
  try {
    return { fronts: lireFronts(JSON.parse(brut)), source: 'cache' };
  } catch {
    return { fronts: [], source: 'aucune' };
  }
}

/** Table « nom du front → adresse de son remoteEntry », attendue par Native Federation. */
export function versRemotes(fronts: readonly FrontEntry[]): Record<string, string> {
  return Object.fromEntries(fronts.map((front) => [front.nom, front.entree]));
}
